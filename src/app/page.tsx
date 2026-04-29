import Link from 'next/link'

const features = [
  {
    href: '/listings',
    emoji: '🐠',
    title: 'Marketplace',
    desc: 'Jual beli ikan hias premium dengan filter parameter air, sertifikasi breeder, dan jaminan kualitas.',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    href: '/auction',
    emoji: '🔨',
    title: 'Live Auction',
    desc: 'Lelang ikan langka secara real-time. AI memberikan estimasi harga pasar sebelum Anda menawar.',
    gradient: 'from-orange-500 to-amber-400',
  },
  {
    href: '/doa',
    emoji: '📦',
    title: 'Garansi D.O.A',
    desc: 'Klaim garansi ikan mati saat tiba. Video AI otomatis memproses klaim dalam hitungan menit.',
    gradient: 'from-rose-500 to-pink-400',
  },
  {
    href: '/admin',
    emoji: '🛡️',
    title: 'Admin Dashboard',
    desc: 'Dashboard moderasi listing, manajemen klaim D.O.A, dan monitoring kualitas penjual.',
    gradient: 'from-violet-500 to-purple-400',
  },
]

const stats = [
  { value: '2.400+', label: 'Jenis Ikan' },
  { value: '98%', label: 'Ikan Tiba Selamat' },
  { value: '< 2 Jam', label: 'Resolusi Klaim' },
  { value: '4.9 ★', label: 'Rating Platform' },
]

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-linear-to-br from-slate-900 via-blue-950 to-cyan-900 px-6 py-24 text-white">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl" />
          <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-4xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium backdrop-blur-sm">
            🌊 Marketplace Ikan Hias Eksklusif #1 Indonesia
          </span>
          <h1 className="mt-4 text-5xl font-extrabold tracking-tight sm:text-6xl">
            Temukan Ikan Impian{' '}
            <span className="bg-linear-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Anda Sekarang
            </span>
          </h1>
          <p className="mt-6 text-lg text-slate-300">
            Platform jual beli ikan hias premium dengan jaminan D.O.A, lelang real-time, dan
            asisten AI untuk kesehatan ikan Anda.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/listings"
              className="rounded-xl bg-linear-to-r from-cyan-500 to-blue-600 px-8 py-3.5 text-sm font-semibold shadow-lg shadow-blue-900/30 transition hover:opacity-90"
            >
              Jelajahi Listing →
            </Link>
            <Link
              href="/auction"
              className="rounded-xl border border-white/30 bg-white/10 px-8 py-3.5 text-sm font-semibold backdrop-blur-sm transition hover:bg-white/20"
            >
              🔴 Live Auction
            </Link>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="border-b bg-white">
        <div className="mx-auto grid max-w-4xl grid-cols-2 divide-x divide-y sm:grid-cols-4 sm:divide-y-0">
          {stats.map((s) => (
            <div key={s.label} className="px-8 py-6 text-center">
              <p className="text-2xl font-extrabold text-blue-700">{s.value}</p>
              <p className="mt-1 text-sm text-slate-500">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-slate-800">Semua yang Anda Butuhkan</h2>
          <p className="mt-2 text-slate-500">Ekosistem lengkap untuk penghobi dan pebisnis ikan hias</p>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {features.map((f) => (
            <Link
              key={f.href}
              href={f.href}
              className="group flex items-start gap-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br ${f.gradient} text-2xl shadow-sm`}
              >
                {f.emoji}
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 group-hover:text-blue-700 transition-colors">
                  {f.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-500">{f.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

