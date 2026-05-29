'use client'

import { useState, useEffect } from 'react'
import { useAuthStore } from '@/store/authStore'
import { useRouter } from 'next/navigation'
import CreateThreadForm from '@/components/threads/CreateThreadForm'
import AuthModal from '@/components/auth/AuthModal'

export default function CreateThreadPage() {
  const { user, loading } = useAuthStore()
  const router = useRouter()
  const [authOpen, setAuthOpen] = useState(false)

  useEffect(() => {
    if (!loading && !user) {
      setAuthOpen(true)
    }
  }, [user, loading])

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Créer un thread</h1>
        <p className="text-sm text-zinc-400 mt-1">
          Donne vie à une nouvelle discussion
        </p>
      </div>

      <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6">
        {user ? (
          <CreateThreadForm />
        ) : (
          <div className="text-center py-8">
            <p className="text-zinc-400 mb-4">Connecte-toi pour créer un thread</p>
          </div>
        )}
      </div>

      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
    </div>
  )
}
