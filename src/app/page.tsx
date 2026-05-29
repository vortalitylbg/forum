'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { HiSparkles, HiFire, HiClock } from 'react-icons/hi2'
import { useSearchParams, useRouter } from 'next/navigation'
import { useState } from 'react'
import ThreadList from '@/components/threads/ThreadList'
import { POPULAR_TAGS } from '@/types'

const SORTS = [
  { key: 'recent', label: 'Récents', icon: HiClock },
  { key: 'hot', label: 'Populaires', icon: HiFire },
  { key: 'best', label: 'Meilleurs', icon: HiSparkles },
]

export default function HomePage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const activeTag = searchParams.get('tag')
  const [sort, setSort] = useState('recent')

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold">
                {activeTag ? (
                  <span>
                    <span className="text-violet-500">#{activeTag}</span>
                  </span>
                ) : (
                  'Fil d\'actualité'
                )}
              </h1>
              <p className="text-sm text-zinc-400 mt-0.5">
                {activeTag
                  ? `Tous les threads tagués #${activeTag}`
                  : 'Les discussions vivantes du moment'}
              </p>
            </div>
            <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800 rounded-xl p-1">
              {SORTS.map((s) => {
                const Icon = s.icon
                return (
                  <button
                    key={s.key}
                    onClick={() => setSort(s.key)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                      sort === s.key
                        ? 'bg-white dark:bg-zinc-700 shadow-sm text-zinc-900 dark:text-zinc-100'
                        : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {s.label}
                  </button>
                )
              })}
            </div>
          </div>

          <ThreadList />
        </div>

        <aside className="lg:w-72 shrink-0">
          <div className="sticky top-20 space-y-4">
            <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4">
              <h3 className="text-sm font-semibold mb-3">Tags populaires</h3>
              <div className="flex flex-wrap gap-1.5">
                {POPULAR_TAGS.map((tag, i) => (
                  <motion.span
                    key={tag}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.03 }}
                  >
                    <Link
                      href={activeTag === tag ? '/' : `/?tag=${encodeURIComponent(tag)}`}
                      className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium transition-all ${
                        activeTag === tag
                          ? 'bg-violet-500/20 text-violet-600 dark:text-violet-400 ring-1 ring-violet-500/30'
                          : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                      }`}
                    >
                      #{tag}
                    </Link>
                  </motion.span>
                ))}
              </div>
            </div>

            <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4">
              <h3 className="text-sm font-semibold mb-2">Qu&rsquo;est-ce que Kryvox ?</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Un forum nouvelle génération où les fils sont vivants. Vote multidimensionnel,
                tags maillés, modes de conversation adaptatifs.
              </p>
            </div>

            <Link
              href="/threads/create"
              className="flex items-center justify-center gap-2 w-full px-4 py-3 text-sm font-medium text-white bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-xl hover:from-violet-700 hover:to-fuchsia-700 transition-all"
            >
              <HiSparkles className="w-4 h-4" />
              Créer un thread
            </Link>
          </div>
        </aside>
      </div>
    </div>
  )
}
