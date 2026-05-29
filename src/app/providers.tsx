'use client'

import { useEffect } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { useThemeStore } from '@/store/themeStore'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export default function Providers({ children }: { children: React.ReactNode }) {
  const { loading } = useAuth()
  const { setTheme } = useThemeStore()

  useEffect(() => {
    const saved = localStorage.getItem('kryvox-theme') as 'light' | 'dark' | null
    if (saved) {
      setTheme(saved)
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      setTheme(prefersDark ? 'dark' : 'light')
    }
  }, [setTheme])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 border-2 border-zinc-700 border-t-violet-500 rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  )
}
