'use client'

import { motion } from 'framer-motion'
import { HiCheckBadge } from 'react-icons/hi2'
import type { Post } from '@/types'
import { timeAgo } from '@/lib/utils'
import VoteButtons from './VoteButtons'

interface PostCardProps {
  post: Post
  index: number
}

export default function PostCard({ post, index }: PostCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03 }}
      className={`group relative bg-white dark:bg-zinc-900 rounded-2xl border p-5 transition-all ${
        post.isBestAnswer
          ? 'border-emerald-500/30 bg-emerald-500/5'
          : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="flex flex-col items-center gap-1">
          <div className="w-8 h-8 rounded-full bg-violet-500/20 flex items-center justify-center text-xs font-bold text-violet-500">
            {post.authorName[0]?.toUpperCase() || '?'}
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              {post.authorName}
            </span>
            {post.isBestAnswer && (
              <HiCheckBadge className="w-4 h-4 text-emerald-500" title="Meilleure réponse" />
            )}
            <span className="text-xs text-zinc-400">{timeAgo(post.createdAt)}</span>
          </div>

          <div className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed whitespace-pre-wrap">
            {post.content}
          </div>

          <div className="mt-3">
            <VoteButtons voteCounts={post.voteCounts} size="sm" />
          </div>
        </div>
      </div>
    </motion.div>
  )
}
