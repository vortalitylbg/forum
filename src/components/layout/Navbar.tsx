'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { HiPlus, HiBars3, HiXMark } from 'react-icons/hi2'
import { useAuthStore } from '@/store/authStore'
import ThemeToggle from '@/components/ui/ThemeToggle'
import SearchBar from '@/components/ui/SearchBar'
import AuthModal from '@/components/auth/AuthModal'
import UserMenu from '@/components/auth/UserMenu'

export default function Navbar() {
  const { user } = useAuthStore()
  const [authOpen, setAuthOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <nav className="sticky top-0 z-40 border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-black/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <Link href="/" className="flex items-center gap-2">
                <span className="text-xl font-bold bg-gradient-to-r from-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
                  Kryvox
                </span>
              </Link>
              <div className="hidden md:flex items-center gap-1">
                <Link href="/" className="px-3 py-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
                  Accueil
                </Link>
                <Link href="/tags" className="px-3 py-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
                  Tags
                </Link>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-3">
              <SearchBar />
              <ThemeToggle />
              {user ? (
                <>
                  <Link
                    href="/threads/create"
                    className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-white bg-violet-600 hover:bg-violet-700 rounded-xl transition-colors"
                  >
                    <HiPlus className="w-4 h-4" />
                    <span>Nouveau</span>
                  </Link>
                  <UserMenu />
                </>
              ) : (
                <button
                  onClick={() => setAuthOpen(true)}
                  className="px-4 py-2 text-sm font-medium text-white bg-violet-600 hover:bg-violet-700 rounded-xl transition-colors"
                >
                  Connexion
                </button>
              )}
            </div>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="sm:hidden p-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800"
            >
              {mobileOpen ? <HiXMark className="w-5 h-5" /> : <HiBars3 className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-zinc-200 dark:border-zinc-800 sm:hidden"
          >
            <div className="px-4 py-3 space-y-3">
              <SearchBar />
              <div className="flex flex-col gap-1">
                <Link href="/" className="px-3 py-2 text-sm rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800" onClick={() => setMobileOpen(false)}>Accueil</Link>
                <Link href="/tags" className="px-3 py-2 text-sm rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800" onClick={() => setMobileOpen(false)}>Tags</Link>
              </div>
              <div className="flex items-center gap-2 pt-2 border-t border-zinc-200 dark:border-zinc-800">
                <ThemeToggle />
                {user ? (
                  <>
                    <Link
                      href="/threads/create"
                      className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 text-sm font-medium text-white bg-violet-600 hover:bg-violet-700 rounded-xl"
                      onClick={() => setMobileOpen(false)}
                    >
                      <HiPlus className="w-4 h-4" />
                      Nouveau thread
                    </Link>
                    <UserMenu />
                  </>
                ) : (
                  <button
                    onClick={() => { setAuthOpen(true); setMobileOpen(false) }}
                    className="flex-1 px-4 py-2 text-sm font-medium text-white bg-violet-600 hover:bg-violet-700 rounded-xl"
                  >
                    Connexion
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </nav>

      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
    </>
  )
}
