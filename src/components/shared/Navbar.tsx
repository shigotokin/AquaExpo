import Link from 'next/link'

const navLinks = [
  { href: '/listings', label: 'Marketplace' },
  { href: '/auction', label: 'Live Auction' },
  { href: '/doa', label: 'Klaim D.O.A' },
  { href: '/admin', label: 'Admin' },
]

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="text-2xl leading-none">🌊</span>
          <span className="bg-linear-to-r from-blue-700 to-cyan-600 bg-clip-text text-xl font-bold text-transparent">
            Aqua Market
          </span>
        </Link>

        <div className="flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-blue-700"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}
