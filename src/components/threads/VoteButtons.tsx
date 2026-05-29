'use client'

import { motion } from 'framer-motion'
import type { VoteCounts, VoteType } from '@/types'
import { VOTE_LABELS } from '@/types'
import { formatCount } from '@/lib/utils'

interface VoteButtonsProps {
  voteCounts: VoteCounts
  onVote?: (type: VoteType) => void
  userVotes?: VoteType[]
  size?: 'sm' | 'md'
}

export default function VoteButtons({ voteCounts, onVote, userVotes = [], size = 'sm' }: VoteButtonsProps) {
  const types = Object.keys(VOTE_LABELS) as VoteType[]
  const isSmall = size === 'sm'

  return (
    <div className={`flex ${isSmall ? 'gap-1.5' : 'gap-2 flex-wrap'}`}>
      {types.map((type) => {
        const info = VOTE_LABELS[type]
        const count = voteCounts[type] || 0
        const isActive = userVotes.includes(type)

        return (
          <button
            key={type}
            onClick={() => onVote?.(type)}
            className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium transition-all ${
              isActive
                ? 'bg-violet-500/20 text-violet-600 dark:text-violet-400 ring-1 ring-violet-500/30'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700'
            }`}
          >
            <motion.span
              whileTap={{ scale: 1.3 }}
              transition={{ type: 'spring', stiffness: 400, damping: 10 }}
              className={info.color}
            >
              {info.icon}
            </motion.span>
            <span>{formatCount(count)}</span>
          </button>
        )
      })}
    </div>
  )
}
