'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { doc, getDoc } from 'firebase/firestore'
import { motion } from 'framer-motion'
import { db } from '@/lib/firebase'
import type { KryvoxUser } from '@/types'
import { formatCount, timeAgo } from '@/lib/utils'
import LoadingSpinner from '@/components/ui/LoadingSpinner'

export default function ProfilePage() {
  const { id } = useParams<{ id: string }>()
  const [profile, setProfile] = useState<KryvoxUser | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProfile = async () => {
      const snap = await getDoc(doc(db, 'users', id))
      if (snap.exists()) {
        setProfile(snap.data() as KryvoxUser)
      }
      setLoading(false)
    }
    fetchProfile()
  }, [id])

  if (loading) return <LoadingSpinner size="lg" />
  if (!profile) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <div className="text-5xl mb-4">👤</div>
        <h2 className="text-xl font-bold mb-2">Utilisateur introuvable</h2>
      </div>
    )
  }

  const reputationEntries = Object.entries(profile.reputation)
  const totalRep = reputationEntries.reduce((a, [, b]) => a + b, 0)

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6"
      >
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-2xl font-bold text-white">
            {profile.displayName[0]?.toUpperCase() || '?'}
          </div>
          <div>
            <h1 className="text-xl font-bold">{profile.displayName}</h1>
            <p className="text-sm text-zinc-400">
              Membre depuis {timeAgo(profile.createdAt)}
            </p>
          </div>
        </div>

        {profile.bio && (
          <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-300">{profile.bio}</p>
        )}

        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="text-center p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800">
            <div className="text-lg font-bold">{formatCount(totalRep)}</div>
            <div className="text-xs text-zinc-400">Points de réputation</div>
          </div>
          <div className="text-center p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800">
            <div className="text-lg font-bold">{profile.badgeCount}</div>
            <div className="text-xs text-zinc-400">Badges</div>
          </div>
          <div className="text-center p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800">
            <div className="text-lg font-bold">{reputationEntries.length}</div>
            <div className="text-xs text-zinc-400">Domaines actifs</div>
          </div>
          <div className="text-center p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800">
            <div className="text-lg font-bold">{profile.isAnonymous ? 'Oui' : 'Non'}</div>
            <div className="text-xs text-zinc-400">Anonyme</div>
          </div>
        </div>

        {reputationEntries.length > 0 && (
          <div className="mt-6">
            <h3 className="text-sm font-semibold mb-3">Réputation par domaine</h3>
            <div className="space-y-2">
              {reputationEntries.map(([tag, score]) => (
                <div key={tag} className="flex items-center gap-3">
                  <span className="text-sm font-medium w-24">#{tag}</span>
                  <div className="flex-1 h-2 rounded-full bg-zinc-200 dark:bg-zinc-700 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(100, (score / 100) * 100)}%` }}
                      className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500"
                    />
                  </div>
                  <span className="text-xs text-zinc-400 w-8 text-right">{score}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  )
}
