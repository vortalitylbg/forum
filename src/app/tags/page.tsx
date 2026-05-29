import Link from 'next/link'
import { HiArrowRight } from 'react-icons/hi2'
import { POPULAR_TAGS } from '@/types'

const TAG_COLORS: Record<string, string> = {
  tech: 'from-blue-500 to-cyan-500',
  dev: 'from-indigo-500 to-purple-500',
  design: 'from-pink-500 to-rose-500',
  art: 'from-fuchsia-500 to-pink-500',
  music: 'from-violet-500 to-purple-500',
  gaming: 'from-emerald-500 to-teal-500',
  science: 'from-cyan-500 to-blue-500',
  philosophy: 'from-amber-500 to-orange-500',
  politics: 'from-red-500 to-rose-500',
  sport: 'from-lime-500 to-green-500',
  cuisine: 'from-orange-500 to-red-500',
  travel: 'from-sky-500 to-indigo-500',
  cinema: 'from-yellow-500 to-amber-500',
  literature: 'from-stone-500 to-zinc-500',
  history: 'from-amber-500 to-yellow-500',
  nature: 'from-green-500 to-emerald-500',
  ai: 'from-purple-500 to-violet-500',
  startup: 'from-rose-500 to-pink-500',
  photography: 'from-teal-500 to-cyan-500',
  diy: 'from-orange-500 to-amber-500',
}

function getGradient(tag: string): string {
  return TAG_COLORS[tag] || 'from-zinc-500 to-zinc-400'
}

export default function TagsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Explorer les tags</h1>
        <p className="text-sm text-zinc-400 mt-1">
          Parcours les discussions par centre d&apos;intérêt
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {POPULAR_TAGS.map((tag) => (
          <Link
            key={tag}
            href={`/tags/${encodeURIComponent(tag)}`}
            className="group relative overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 hover:shadow-lg transition-all duration-300"
          >
            <div
              className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 bg-gradient-to-br ${getGradient(tag)}`}
            />
            <div className="relative">
              <span className="text-sm font-semibold">#{tag}</span>
              <HiArrowRight className="w-3 h-3 text-zinc-400 group-hover:text-violet-500 group-hover:translate-x-1 transition-all mt-1" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
