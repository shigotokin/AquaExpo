import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { FishListing } from '@/features/listing'

// ── Static demo data (shared shape with /listings page) ──────────────────────
const demoListings: FishListing[] = [
  {
    id: '1',
    sellerId: 'seller-01',
    title: 'Arwana Silver Grade A',
    description:
      'Arwana silver berkualitas kontes dengan sertifikat resmi dari breeder ternama. Ikan sudah dikarantina selama 2 minggu, sehat, nafsu makan baik, dan aktif. Cocok untuk aquascape premium atau koleksi personal. Ukuran saat ini 35 cm dan masih dalam fase pertumbuhan aktif.',
    videoUrl: '',
    price: 5_000_000,
    species: 'Scleropages formosus',
    phMin: 6.5,
    phMax: 7.5,
    tempMin: 24,
    tempMax: 30,
    difficulty: 'EXPERT',
    hasCertificate: true,
    lineage: 'Breeder Pak Hendra – Bogor',
    status: 'ACTIVE',
    createdAt: '2026-01-15T08:00:00.000Z',
  },
  {
    id: '2',
    sellerId: 'seller-02',
    title: 'Cupang Halfmoon Blue Galaxy',
    description:
      'Cupang Halfmoon dengan corak Blue Galaxy yang unik dan langka. Sirip panjang dan kokoh, warna biru metalik berpadu aksen putih bintang. Cocok untuk pemula hingga kolektor. Dikirim dalam kantong beroksigen dengan garansi hidup sampai tujuan.',
    videoUrl: '',
    price: 350_000,
    species: 'Betta splendens',
    phMin: 6.0,
    phMax: 7.5,
    tempMin: 24,
    tempMax: 28,
    difficulty: 'BEGINNER',
    hasCertificate: false,
    lineage: null,
    status: 'ACTIVE',
    createdAt: '2026-01-14T10:30:00.000Z',
  },
  {
    id: '3',
    sellerId: 'seller-03',
    title: 'Koi Kohaku 40cm',
    description:
      'Koi Kohaku dengan corak merah tegas di atas dasar putih bersih. Ukuran 40 cm, proporsional, gerak aktif. Sehat dan telah divaksin. Ideal untuk kolam outdoor maupun indoor. Breeder berpengalaman 10+ tahun di bidang koi hias.',
    videoUrl: '',
    price: 1_200_000,
    species: 'Cyprinus rubrofuscus',
    phMin: 7.0,
    phMax: 8.0,
    tempMin: 15,
    tempMax: 25,
    difficulty: 'INTERMEDIATE',
    hasCertificate: true,
    lineage: null,
    status: 'ACTIVE',
    createdAt: '2026-01-13T12:00:00.000Z',
  },
  {
    id: '4',
    sellerId: 'seller-04',
    title: 'Discus Red Marlboro',
    description:
      'Discus Red Marlboro premium dari breeder terpercaya Bu Sari – Surabaya. Warna merah solid merata, cakram sempurna, mata jernih. Air dijaga pH 6.0 dan suhu 30°C. Cocok untuk aquarist berpengalaman yang menginginkan centerpiece akuarium.',
    videoUrl: '',
    price: 2_800_000,
    species: 'Symphysodon discus',
    phMin: 5.5,
    phMax: 6.5,
    tempMin: 28,
    tempMax: 32,
    difficulty: 'EXPERT',
    hasCertificate: true,
    lineage: 'Breeder Bu Sari – Surabaya',
    status: 'ACTIVE',
    createdAt: '2026-01-12T09:00:00.000Z',
  },
  {
    id: '5',
    sellerId: 'seller-05',
    title: 'Guppy Dumbo Ear Full Red',
    description:
      'Guppy Dumbo Ear Full Red dengan sirip panjang menjuntai dan warna merah penuh dari kepala hingga ekor. Mudah dipelihara, toleran terhadap variasi air. Cocok untuk komunitas tank. Dikirim dalam pasangan (1 jantan + 1 betina).',
    videoUrl: '',
    price: 75_000,
    species: 'Poecilia reticulata',
    phMin: 7.0,
    phMax: 8.0,
    tempMin: 22,
    tempMax: 28,
    difficulty: 'BEGINNER',
    hasCertificate: false,
    lineage: null,
    status: 'ACTIVE',
    createdAt: '2026-01-11T14:00:00.000Z',
  },
  {
    id: '6',
    sellerId: 'seller-06',
    title: 'Oscar Tiger Oscar 15cm',
    description:
      'Oscar dengan motif harimau khas, aktif bergerak dan nafsu makan tinggi. Ukuran 15 cm, masih muda dan dalam masa pertumbuhan cepat. Temperamen semi-agresif, lebih baik dipelihara sendiri atau dengan ikan besar sejenis.',
    videoUrl: '',
    price: 450_000,
    species: 'Astronotus ocellatus',
    phMin: 6.5,
    phMax: 7.5,
    tempMin: 25,
    tempMax: 30,
    difficulty: 'INTERMEDIATE',
    hasCertificate: false,
    lineage: null,
    status: 'ACTIVE',
    createdAt: '2026-01-10T11:00:00.000Z',
  },
]

const difficultyConfig = {
  BEGINNER: {
    label: 'Pemula',
    gradient: 'bg-linear-to-br from-emerald-400 to-cyan-500',
    badge: 'bg-emerald-100 text-emerald-700',
    emoji: '🐟',
  },
  INTERMEDIATE: {
    label: 'Menengah',
    gradient: 'bg-linear-to-br from-amber-400 to-orange-500',
    badge: 'bg-amber-100 text-amber-700',
    emoji: '🐠',
  },
  EXPERT: {
    label: 'Expert',
    gradient: 'bg-linear-to-br from-violet-500 to-pink-500',
    badge: 'bg-violet-100 text-violet-700',
    emoji: '🐉',
  },
}

const sellerNames: Record<string, string> = {
  'seller-01': 'Pak Hendra',
  'seller-02': 'Budi Santoso',
  'seller-03': 'CV Koi Nusantara',
  'seller-04': 'Bu Sari',
  'seller-05': 'Rizky Guppy Farm',
  'seller-06': 'Oscar House Jakarta',
}

// ── Page ─────────────────────────────────────────────────────────────────────
export default async function ListingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const listing = demoListings.find((l) => l.id === id)
  if (!listing) notFound()

  const cfg = difficultyConfig[listing.difficulty]
  const sellerName = sellerNames[listing.sellerId] ?? 'Penjual Anonim'

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Breadcrumb */}
      <div className="border-b bg-white px-6 py-3">
        <div className="mx-auto max w-5xl flex items-center gap-2 text-sm text-slate-500">
          <Link href="/" className="hover:text-blue-600">Beranda</Link>
          <span>/</span>
          <Link href="/listings" className="hover:text-blue-600">Marketplace</Link>
          <span>/</span>
          <span className="text-slate-800 font-medium">{listing.title}</span>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">

          {/* ── Left column ── */}
          <div className="space-y-6">

            {/* Hero card */}
            <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
              {/* Gradient banner */}
              <div className={`${cfg.gradient} flex h-52 items-center justify-center`}>
                <span className="text-8xl drop-shadow-md">{cfg.emoji}</span>
              </div>

              {/* Title + badges */}
              <div className="px-6 py-5">
                <div className="flex flex-wrap items-start gap-3">
                  <h1 className="flex-1 text-2xl font-bold text-slate-800">{listing.title}</h1>
                  <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${cfg.badge}`}>
                    {cfg.label}
                  </span>
                </div>
                <p className="mt-1 text-sm italic text-slate-400">{listing.species}</p>

                {/* Badges row */}
                <div className="mt-3 flex flex-wrap gap-2">
                  {listing.hasCertificate && (
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                      ✓ Bersertifikat
                    </span>
                  )}
                  {listing.lineage && (
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                      🧬 {listing.lineage}
                    </span>
                  )}
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-500">
                    ID: {listing.id}
                  </span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="rounded-2xl bg-white px-6 py-5 shadow-sm">
              <h2 className="mb-3 text-base font-semibold text-slate-800">Deskripsi</h2>
              <p className="leading-relaxed text-sm text-slate-600">{listing.description}</p>
            </div>

            {/* Water parameters */}
            <div className="rounded-2xl bg-white px-6 py-5 shadow-sm">
              <h2 className="mb-4 text-base font-semibold text-slate-800">Parameter Air</h2>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <ParamCard label="pH Min" value={String(listing.phMin)} unit="" icon="💧" />
                <ParamCard label="pH Max" value={String(listing.phMax)} unit="" icon="💧" />
                <ParamCard label="Suhu Min" value={String(listing.tempMin)} unit="°C" icon="🌡️" />
                <ParamCard label="Suhu Max" value={String(listing.tempMax)} unit="°C" icon="🌡️" />
              </div>
            </div>

            {/* Care guide */}
            <div className="rounded-2xl bg-white px-6 py-5 shadow-sm">
              <h2 className="mb-3 text-base font-semibold text-slate-800">Panduan Pemeliharaan</h2>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex gap-2">
                  <span className="shrink-0 text-blue-500">•</span>
                  pH optimal: <span className="font-medium">{listing.phMin}–{listing.phMax}</span>
                </li>
                <li className="flex gap-2">
                  <span className="shrink-0 text-blue-500">•</span>
                  Suhu air: <span className="font-medium">{listing.tempMin}–{listing.tempMax}°C</span>
                </li>
                <li className="flex gap-2">
                  <span className="shrink-0 text-blue-500">•</span>
                  Tingkat kesulitan: <span className="font-medium">{cfg.label}</span>
                </li>
                {listing.hasCertificate && (
                  <li className="flex gap-2">
                    <span className="shrink-0 text-blue-500">•</span>
                    Dilengkapi sertifikat keaslian ikan
                  </li>
                )}
              </ul>
            </div>
          </div>

          {/* ── Right column — Sticky purchase card ── */}
          <div className="lg:sticky lg:top-24 self-start space-y-4">

            {/* Price card */}
            <div className="rounded-2xl bg-white px-6 py-5 shadow-sm">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Harga</p>
              <p className="mt-1 text-3xl font-bold text-blue-700">
                Rp {listing.price.toLocaleString('id-ID')}
              </p>
              <p className="mt-1 text-xs text-slate-400">Belum termasuk ongkos kirim</p>

              <button className="mt-4 w-full rounded-xl bg-linear-to-r from-blue-600 to-cyan-600 py-3 text-sm font-bold text-white shadow-sm transition hover:opacity-90">
                Hubungi Penjual
              </button>
              <button className="mt-2 w-full rounded-xl border border-slate-200 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50">
                Tambah ke Favorit
              </button>
            </div>

            {/* Seller card */}
            <div className="rounded-2xl bg-white px-6 py-5 shadow-sm">
              <h2 className="mb-3 text-sm font-semibold text-slate-700">Informasi Penjual</h2>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-blue-500 to-cyan-500 text-white font-bold">
                  {sellerName.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">{sellerName}</p>
                  <p className="text-xs text-slate-400">ID: {listing.sellerId}</p>
                </div>
              </div>
              <div className="mt-3 flex gap-2">
                <span className="rounded-full bg-green-50 px-2 py-0.5 text-xs text-green-600">✓ Terverifikasi</span>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-500">⭐ 4.8</span>
              </div>
            </div>

            {/* Safety tips */}
            <div className="rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4">
              <p className="text-xs font-semibold text-amber-700 mb-1">⚠️ Tips Aman Bertransaksi</p>
              <ul className="space-y-1 text-xs text-amber-700">
                <li>• Gunakan rekening bersama (escrow)</li>
                <li>• Minta video kondisi ikan sebelum kirim</li>
                <li>• Catat bukti pengiriman / resi</li>
                <li>• Manfaatkan fitur klaim D.O.A jika ikan mati</li>
              </ul>
            </div>

            <Link
              href="/listings"
              className="flex items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white py-2.5 text-sm font-medium text-slate-500 transition hover:bg-slate-50"
            >
              ← Kembali ke Marketplace
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Helper component ──────────────────────────────────────────────────────────
function ParamCard({
  label,
  value,
  unit,
  icon,
}: {
  label: string
  value: string
  unit: string
  icon: string
}) {
  return (
    <div className="rounded-xl bg-slate-50 px-4 py-3 text-center">
      <p className="text-lg">{icon}</p>
      <p className="mt-1 text-lg font-bold text-slate-800">
        {value}
        {unit}
      </p>
      <p className="text-xs text-slate-400">{label}</p>
    </div>
  )
}
