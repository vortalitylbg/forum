import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
      <div className="text-6xl mb-4">🌌</div>
      <h1 className="text-2xl font-bold mb-2">Page introuvable</h1>
      <p className="text-zinc-400 mb-6">Cette page n&apos;existe pas ou a été déplacée.</p>
      <Link
        href="/"
        className="px-6 py-3 text-sm font-medium text-white bg-violet-600 hover:bg-violet-700 rounded-xl transition-colors"
      >
        Retour à l&apos;accueil
      </Link>
    </div>
  )
}
