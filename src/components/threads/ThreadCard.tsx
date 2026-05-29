'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { HiChatBubbleLeftRight } from 'react-icons/hi2'
import type { Thread } from '@/types'
import { timeAgo, formatCount } from '@/lib/utils'
import TagBadge from '@/components/ui/TagBadge'
import ThreadModeBadge from './ThreadModeBadge'
import VoteButtons from './VoteButtons'

export default function ThreadCard({ thread, index = 0 }: { thread: Thread; index?: number }) {
  const totalVotes = Object.values(thread.voteCounts).reduce((a, b) => a + b, 0)

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className="group relative bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 hover:border-violet-500/30 hover:shadow-lg hover:shadow-violet-500/5 transition-all duration-300"
    >
      <div className="flex items-start gap-4">
        <div className="hidden sm:flex flex-col items-center gap-1 min-w-[48px] pt-0.5">
          <div className="text-center">
            <div className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
              {formatCount(totalVotes)}
            </div>
            <div className="text-[10px] text-zinc-400 uppercase tracking-wider">pts</div>
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <ThreadModeBadge mode={thread.mode} />
            {thread.tags.slice(0, 3).map((tag) => (
              <TagBadge key={tag} tag={tag} />
            ))}
            {thread.tags.length > 3 && (
              <span className="text-xs text-zinc-400">+{thread.tags.length - 3}</span>
            )}
          </div>

          <Link href={`/threads/${thread.id}`}>
            <h2 className="text-base sm:text-lg font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors line-clamp-1">
              {thread.title}
            </h2>
          </Link>

          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400 line-clamp-2">
            {thread.content}
          </p>

          <div className="flex items-center gap-3 mt-3 text-xs text-zinc-400">
            <span className="flex items-center gap-1">
              <div className="w-4 h-4 rounded-full bg-violet-500/20 flex items-center justify-center text-[9px] font-bold text-violet-500">
                {thread.authorName[0]?.toUpperCase() || '?'}
              </div>
              <span className="font-medium text-zinc-600 dark:text-zinc-300">{thread.authorName}</span>
            </span>
            <span>{timeAgo(thread.createdAt)}</span>
            <span className="flex items-center gap-1">
              <HiChatBubbleLeftRight className="w-3.5 h-3.5" />
              {formatCount(thread.postCount)}
            </span>
          </div>

          <div className="mt-3 sm:hidden">
            <VoteButtons voteCounts={thread.voteCounts} size="sm" />
          </div>
        </div>

        <div className="hidden sm:block">
          <VoteButtons voteCounts={thread.voteCounts} size="sm" />
        </div>
      </div>
    </motion.article>
  )
}
