'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { collection, query, orderBy, limit, where, type QueryConstraint } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { useRealtimeCollection } from '@/hooks/useRealtime'
import type { Thread } from '@/types'
import ThreadCard from './ThreadCard'
import LoadingSpinner from '@/components/ui/LoadingSpinner'

export default function ThreadList() {
  const searchParams = useSearchParams()
  const search = searchParams.get('search')
  const tag = searchParams.get('tag')

  const constraints: QueryConstraint[] = [orderBy('createdAt', 'desc'), limit(50)]

  if (tag) {
    constraints.unshift(where('tags', 'array-contains', tag))
  }

  const { data: threads, loading } = useRealtimeCollection<Thread>(
    'threads',
    constraints,
    [search, tag]
  )

  if (loading) {
    return <LoadingSpinner size="lg" />
  }

  if (threads.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-4xl mb-3">📭</div>
        <p className="text-zinc-400">Aucun thread pour le moment</p>
        <p className="text-sm text-zinc-500 mt-1">Sois le premier à créer un sujet !</p>
      </div>
    )
  }

  let filtered = threads
  if (search) {
    const q = search.toLowerCase()
    filtered = threads.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.content.toLowerCase().includes(q) ||
        t.tags.some((tag) => tag.toLowerCase().includes(q))
    )
  }

  return (
    <div className="space-y-3">
      {filtered.map((thread, i) => (
        <ThreadCard key={thread.id} thread={thread} index={i} />
      ))}
    </div>
  )
}
