'use client'

import Link from 'next/link'

export default function TagBadge({ tag, size = 'sm' }: { tag: string; size?: 'sm' | 'md' }) {
  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
  }
  return (
    <Link
      href={`/tags/${encodeURIComponent(tag)}`}
      className={`${sizes[size]} inline-flex items-center rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-400 font-medium hover:bg-violet-500/20 transition-colors`}
    >
      #{tag}
    </Link>
  )
}
