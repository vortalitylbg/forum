'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { collection, query, where, orderBy, limit } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { useRealtimeCollection } from '@/hooks/useRealtime'
import type { Thread } from '@/types'
import ThreadCard from '@/components/threads/ThreadCard'
import LoadingSpinner from '@/components/ui/LoadingSpinner'

export default function TagPage() {
  const { tag } = useParams<{ tag: string }>()
  const decodedTag = decodeURIComponent(tag)

  const { data: threads, loading } = useRealtimeCollection<Thread>(
    'threads',
    [where('tags', 'array-contains', decodedTag), orderBy('createdAt', 'desc'), limit(50)],
    [decodedTag]
  )

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center gap-3 mb-1">
          <Link href="/" className="text-sm text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300">
            Accueil
          </Link>
          <span className="text-zinc-400">/</span>
          <span className="text-sm text-zinc-400">Tags</span>
          <span className="text-zinc-400">/</span>
          <h1 className="text-2xl font-bold text-violet-500">#{decodedTag}</h1>
        </div>
        <p className="text-sm text-zinc-400">
          {threads.length} thread{threads.length !== 1 ? 's' : ''} tagué{threads.length !== 1 ? 's' : ''}
        </p>
      </motion.div>

      {loading ? (
        <LoadingSpinner size="lg" />
      ) : threads.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-4xl mb-3">🏷️</div>
          <p className="text-zinc-400">Aucun thread avec ce tag</p>
          <Link
            href="/threads/create"
            className="inline-block mt-4 text-sm text-violet-500 hover:text-violet-400 font-medium"
          >
            Créer le premier thread #{decodedTag}
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {threads.map((thread, i) => (
            <ThreadCard key={thread.id} thread={thread} index={i} />
          ))}
        </div>
      )}
    </div>
  )
}
