import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <span className="text-lg font-bold bg-gradient-to-r from-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
              Kryvox
            </span>
            <p className="mt-2 text-xs text-zinc-400">
              Le forum nouvelle génération. Les fils sont vivants.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold mb-3">Naviguer</h3>
            <div className="space-y-2 text-sm text-zinc-400">
              <Link href="/" className="block hover:text-zinc-600 dark:hover:text-zinc-300">Accueil</Link>
              <Link href="/tags" className="block hover:text-zinc-600 dark:hover:text-zinc-300">Tags</Link>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold mb-3">Communauté</h3>
            <div className="space-y-2 text-sm text-zinc-400">
              <Link href="/threads/create" className="block hover:text-zinc-600 dark:hover:text-zinc-300">Créer un thread</Link>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold mb-3">Légal</h3>
            <div className="space-y-2 text-sm text-zinc-400">
              <span className="block">CGU</span>
              <span className="block">Confidentialité</span>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-zinc-200 dark:border-zinc-800 text-center text-xs text-zinc-400">
          &copy; {new Date().getFullYear()} Kryvox. Tous droits réservés.
        </div>
      </div>
    </footer>
  )
}
