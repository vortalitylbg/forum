'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { useAuthStore } from '@/store/authStore'
import type { ThreadMode } from '@/types'
import { THREAD_MODE_LABELS, POPULAR_TAGS } from '@/types'
import TagBadge from '@/components/ui/TagBadge'

export default function CreateThreadForm() {
  const { user } = useAuthStore()
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [mode, setMode] = useState<ThreadMode>('discussion')
  const [tags, setTags] = useState<string[]>([])
  const [tagInput, setTagInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const addTag = (tag: string) => {
    const t = tag.toLowerCase().trim()
    if (t && !tags.includes(t) && tags.length < 10) {
      setTags([...tags, t])
    }
    setTagInput('')
  }

  const removeTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return
    if (!title.trim() || !content.trim()) {
      setError('Le titre et le contenu sont requis')
      return
    }
    if (tags.length === 0) {
      setError('Ajoute au moins un tag')
      return
    }

    setLoading(true)
    setError('')

    try {
      const docRef = await addDoc(collection(db, 'threads'), {
        title: title.trim(),
        content: content.trim(),
        authorId: user.uid,
        authorName: user.displayName || `Anonyme_${user.uid.slice(0, 6)}`,
        authorPhotoURL: user.photoURL || null,
        mode,
        tags,
        createdAt: Date.now(),
        updatedAt: Date.now(),
        isArchived: false,
        summary: '',
        voteCounts: { relevant: 0, humor: 0, creative: 0, insight: 0, constructive: 0 },
        postCount: 0,
        isPinned: false,
      })
      router.push(`/threads/${docRef.id}`)
    } catch {
      setError('Erreur lors de la création du thread')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium mb-2">Mode du thread</label>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {(Object.entries(THREAD_MODE_LABELS) as [ThreadMode, typeof THREAD_MODE_LABELS[ThreadMode]][]).map(
            ([key, val]) => (
              <button
                key={key}
                type="button"
                onClick={() => setMode(key)}
                className={`p-3 rounded-xl border text-center transition-all ${
                  mode === key
                    ? 'border-violet-500 bg-violet-500/10 text-violet-600 dark:text-violet-400'
                    : 'border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-600'
                }`}
              >
                <div className="text-lg mb-1">{val.icon}</div>
                <div className="text-xs font-medium">{val.label}</div>
              </button>
            )
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Titre</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Un titre accrocheur..."
          maxLength={200}
          required
          className="w-full px-4 py-3 text-base bg-zinc-50 dark:bg-zinc-800 rounded-xl border border-zinc-300 dark:border-zinc-700 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 outline-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Contenu</label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Écris ton message... (Markdown supporté)"
          rows={8}
          required
          className="w-full px-4 py-3 text-sm bg-zinc-50 dark:bg-zinc-800 rounded-xl border border-zinc-300 dark:border-zinc-700 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 outline-none resize-y"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">
          Tags{' '}
          <span className="text-xs text-zinc-400">({tags.length}/10)</span>
        </label>
        <div className="flex flex-wrap gap-1.5 mb-2">
          {tags.map((tag) => (
            <span
              key={tag}
              onClick={() => removeTag(tag)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-violet-500/10 text-violet-600 dark:text-violet-400 cursor-pointer hover:bg-violet-500/20 transition-colors"
            >
              #{tag}
              <span className="text-violet-400 hover:text-violet-600">&times;</span>
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                addTag(tagInput)
              }
            }}
            placeholder="Ajouter un tag..."
            className="flex-1 px-4 py-2 text-sm bg-zinc-50 dark:bg-zinc-800 rounded-xl border border-zinc-300 dark:border-zinc-700 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 outline-none"
          />
          <button
            type="button"
            onClick={() => addTag(tagInput)}
            disabled={!tagInput.trim()}
            className="px-3 py-2 text-sm font-medium bg-zinc-200 dark:bg-zinc-700 rounded-xl hover:bg-zinc-300 dark:hover:bg-zinc-600 disabled:opacity-50 transition-colors"
          >
            +
          </button>
        </div>
        <div className="flex flex-wrap gap-1 mt-2">
          {POPULAR_TAGS.filter((t) => !tags.includes(t)).slice(0, 8).map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => addTag(tag)}
              className="text-xs text-zinc-400 hover:text-violet-500 transition-colors"
            >
              + #{tag}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm text-red-500"
        >
          {error}
        </motion.p>
      )}

      <button
        type="submit"
        disabled={loading || !user}
        className="w-full px-6 py-3 text-sm font-medium text-white bg-violet-600 hover:bg-violet-700 rounded-xl disabled:opacity-50 transition-colors"
      >
        {loading ? 'Publication...' : 'Publier le thread'}
      </button>
    </form>
  )
}
