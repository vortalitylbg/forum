import type { ThreadMode } from '@/types'
import { THREAD_MODE_LABELS } from '@/types'

export default function ThreadModeBadge({ mode }: { mode: ThreadMode }) {
  const m = THREAD_MODE_LABELS[mode]
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">
      <span>{m.icon}</span>
      <span>{m.label}</span>
    </span>
  )
}
