'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { doc, getDoc, collection, query, where, orderBy, addDoc, limit as firestoreLimit } from 'firebase/firestore'
import { motion } from 'framer-motion'
import { db } from '@/lib/firebase'
import { useRealtimeCollection } from '@/hooks/useRealtime'
import { useAuthStore } from '@/store/authStore'
import type { Thread, Post, VoteType } from '@/types'
import { THREAD_MODE_LABELS } from '@/types'
import { timeAgo } from '@/lib/utils'
import TagBadge from '@/components/ui/TagBadge'
import VoteButtons from '@/components/threads/VoteButtons'
import PostCard from '@/components/threads/PostCard'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import AuthModal from '@/components/auth/AuthModal'

export default function ThreadDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { user } = useAuthStore()
  const router = useRouter()
  const [thread, setThread] = useState<Thread | null>(null)
  const [loading, setLoading] = useState(true)
  const [replyContent, setReplyContent] = useState('')
  const [sending, setSending] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)

  const { data: posts } = useRealtimeCollection<Post>(
    'posts',
    [where('threadId', '==', id), orderBy('createdAt', 'asc')],
    [id]
  )

  useEffect(() => {
    const fetchThread = async () => {
      const snap = await getDoc(doc(db, 'threads', id))
      if (snap.exists()) {
        setThread({ id: snap.id, ...snap.data() } as Thread)
      }
      setLoading(false)
    }
    fetchThread()
  }, [id])

  const handleVote = async (type: VoteType) => {
    if (!user) {
      setAuthOpen(true)
      return
    }
    if (!thread) return
    const voteRef = collection(db, 'votes')
    await addDoc(voteRef, {
      userId: user.uid,
      targetId: thread.id,
      targetType: 'thread',
      voteType: type,
      createdAt: Date.now(),
    })
  }

  const handleReply = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user || !replyContent.trim() || !thread) return
    setSending(true)
    try {
      await addDoc(collection(db, 'posts'), {
        threadId: thread.id,
        content: replyContent.trim(),
        authorId: user.uid,
        authorName: user.displayName || `Anonyme_${user.uid.slice(0, 6)}`,
        authorPhotoURL: user.photoURL || null,
        parentId: null,
        createdAt: Date.now(),
        editedAt: null,
        voteCounts: { relevant: 0, humor: 0, creative: 0, insight: 0, constructive: 0 },
        isBestAnswer: false,
      })
      setReplyContent('')
    } catch (e) {
      console.error(e)
    } finally {
      setSending(false)
    }
  }

  if (loading) return <LoadingSpinner size="lg" />
  if (!thread) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <div className="text-5xl mb-4">🔍</div>
        <h2 className="text-xl font-bold mb-2">Thread introuvable</h2>
        <p className="text-zinc-400 mb-4">Ce fil n&apos;existe pas ou a été supprimé.</p>
        <button onClick={() => router.push('/')} className="text-violet-500 hover:text-violet-400 font-medium">
          Retour à l&apos;accueil
        </button>
      </div>
    )
  }

  const modeInfo = THREAD_MODE_LABELS[thread.mode]
  const totalVotes = Object.values(thread.voteCounts).reduce((a, b) => a + b, 0)

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6">
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-zinc-100 dark:bg-zinc-800">
              <span>{modeInfo.icon}</span>
              <span>{modeInfo.label}</span>
            </span>
            {thread.tags.map((tag) => (
              <TagBadge key={tag} tag={tag} />
            ))}
            {thread.isArchived && (
              <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-yellow-500/10 text-yellow-600 dark:text-yellow-400">
                Archivé
              </span>
            )}
          </div>

          <h1 className="text-2xl font-bold mb-2">{thread.title}</h1>

          <div className="flex items-center gap-3 text-sm text-zinc-400 mb-4">
            <span className="flex items-center gap-1.5">
              <div className="w-5 h-5 rounded-full bg-violet-500/20 flex items-center justify-center text-[10px] font-bold text-violet-500">
                {thread.authorName[0]?.toUpperCase() || '?'}
              </div>
              <span className="font-medium text-zinc-600 dark:text-zinc-300">{thread.authorName}</span>
            </span>
            <span>{timeAgo(thread.createdAt)}</span>
            <span>{totalVotes} pts</span>
            <span>{posts.length} réponses</span>
          </div>

          <div className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed whitespace-pre-wrap mb-4">
            {thread.content}
          </div>

          <VoteButtons
            voteCounts={thread.voteCounts}
            onVote={handleVote}
            size="md"
          />
        </div>

        <div className="space-y-3">
          <h2 className="text-lg font-semibold">
            Réponses ({posts.length})
          </h2>
          {posts.length === 0 ? (
            <div className="text-center py-8 text-zinc-400 text-sm">
              Aucune réponse pour le moment. Sois le premier à répondre !
            </div>
          ) : (
            posts.map((post, i) => (
              <PostCard key={post.id} post={post} index={i} />
            ))
          )}
        </div>

        {!thread.isArchived && (
          <form onSubmit={handleReply} className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4">
            <textarea
              value={replyContent}
              onChange={(e) => setReplyContent(e.target.value)}
              placeholder={user ? 'Écris ta réponse...' : 'Connecte-toi pour répondre'}
              rows={3}
              className="w-full px-3 py-2 text-sm bg-zinc-50 dark:bg-zinc-800 rounded-xl border border-zinc-300 dark:border-zinc-700 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 outline-none resize-none"
              disabled={!user}
            />
            <div className="flex justify-end mt-3">
              {user ? (
                <button
                  type="submit"
                  disabled={sending || !replyContent.trim()}
                  className="px-4 py-2 text-sm font-medium text-white bg-violet-600 hover:bg-violet-700 rounded-xl disabled:opacity-50 transition-colors"
                >
                  {sending ? 'Envoi...' : 'Répondre'}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setAuthOpen(true)}
                  className="px-4 py-2 text-sm font-medium text-white bg-violet-600 hover:bg-violet-700 rounded-xl"
                >
                  Connecte-toi pour répondre
                </button>
              )}
            </div>
          </form>
        )}
      </motion.div>

      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
    </div>
  )
}
