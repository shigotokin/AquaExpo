import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CountdownTimer } from '@/features/auction'
import { BidButton } from '@/features/auction'
import type { Auction, Bid } from '@/features/auction'
import { INCREMENT_TIERS } from '@/features/auction/lib/bid-increment'

// ── Static demo data ──────────────────────────────────────────────────────────
const demoAuctions: (Auction & { title: string; description: string; species: string; sellerName: string })[] = [
  {
    id: 'auction-01',
    fishListingId: '1',
    title: 'Arwana Silver Grade A',
    description:
      'Arwana silver berkualitas kontes dari breeder Pak Hendra – Bogor. Ukuran 35 cm, sehat, aktif, dan sudah dikarantina. Bersertifikat resmi. Cocok untuk kolektor serius.',
    species: 'Scleropages formosus',
    sellerName: 'Pak Hendra',
    currentPrice: 5_500_000,
    startPrice: 5_000_000,
    endTime: '2026-02-01T18:00:00.000Z',
    totalBids: 12,
    highestBidderId: 'buyer-07',
    status: 'ACTIVE',
  },
  {
    id: 'auction-02',
    fishListingId: '4',
    title: 'Discus Red Marlboro Pair',
    description:
      'Sepasang Discus Red Marlboro premium dari breeder Bu Sari – Surabaya. Warna merah solid merata, kondisi prime. Harga mulai rendah, rebutan collector item!',
    species: 'Symphysodon discus',
    sellerName: 'Bu Sari',
    currentPrice: 3_200_000,
    startPrice: 2_500_000,
    endTime: '2026-02-02T12:00:00.000Z',
    totalBids: 8,
    highestBidderId: 'buyer-03',
    status: 'ACTIVE',
  },
  {
    id: 'auction-03',
    fishListingId: '3',
    title: 'Koi Kohaku Champion Line 50cm',
    description:
      'Koi Kohaku 50 cm garis juara dari kolam induk terbaik Jawa Tengah. Diperlombakan dan meraih juara 2 tingkat regional. Sertifikat dan dokumentasi lengkap.',
    species: 'Cyprinus rubrofuscus',
    sellerName: 'CV Koi Nusantara',
    currentPrice: 8_750_000,
    startPrice: 6_000_000,
    endTime: '2026-02-03T09:00:00.000Z',
    totalBids: 21,
    highestBidderId: 'buyer-12',
    status: 'ACTIVE',
  },
]

// Bid history mock per auction
const demoBidHistory: Record<string, Bid[]> = {
  'auction-01': [
    { id: 'b1', auctionId: 'auction-01', bidderId: 'buyer-07', bidderName: 'Rizky A.', amount: 5_500_000, createdAt: '2026-01-30T16:45:00.000Z' },
    { id: 'b2', auctionId: 'auction-01', bidderId: 'buyer-02', bidderName: 'Siti M.', amount: 5_250_000, createdAt: '2026-01-30T14:20:00.000Z' },
    { id: 'b3', auctionId: 'auction-01', bidderId: 'buyer-05', bidderName: 'Budi K.', amount: 5_000_000, createdAt: '2026-01-30T10:00:00.000Z' },
  ],
  'auction-02': [
    { id: 'b4', auctionId: 'auction-02', bidderId: 'buyer-03', bidderName: 'Andi P.', amount: 3_200_000, createdAt: '2026-01-31T09:15:00.000Z' },
    { id: 'b5', auctionId: 'auction-02', bidderId: 'buyer-08', bidderName: 'Dewi S.', amount: 3_100_000, createdAt: '2026-01-31T08:30:00.000Z' },
    { id: 'b6', auctionId: 'auction-02', bidderId: 'buyer-11', bidderName: 'Farhan R.', amount: 3_000_000, createdAt: '2026-01-30T22:00:00.000Z' },
    { id: 'b7', auctionId: 'auction-02', bidderId: 'buyer-03', bidderName: 'Andi P.', amount: 2_800_000, createdAt: '2026-01-30T19:45:00.000Z' },
  ],
  'auction-03': [
    { id: 'b8',  auctionId: 'auction-03', bidderId: 'buyer-12', bidderName: 'Hana T.',   amount: 8_750_000, createdAt: '2026-01-31T17:00:00.000Z' },
    { id: 'b9',  auctionId: 'auction-03', bidderId: 'buyer-04', bidderName: 'Joko W.',   amount: 8_500_000, createdAt: '2026-01-31T15:30:00.000Z' },
    { id: 'b10', auctionId: 'auction-03', bidderId: 'buyer-09', bidderName: 'Lina S.',   amount: 8_250_000, createdAt: '2026-01-31T13:00:00.000Z' },
    { id: 'b11', auctionId: 'auction-03', bidderId: 'buyer-12', bidderName: 'Hana T.',   amount: 8_000_000, createdAt: '2026-01-31T11:00:00.000Z' },
    { id: 'b12', auctionId: 'auction-03', bidderId: 'buyer-06', bidderName: 'Maulana A.', amount: 7_750_000, createdAt: '2026-01-31T09:30:00.000Z' },
  ],
}

// ── Page ─────────────────────────────────────────────────────────────────────
export default async function AuctionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const auction = demoAuctions.find((a) => a.id === id)
  if (!auction) notFound()

  const bids = demoBidHistory[id] ?? []

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Breadcrumb */}
      <div className="border-b bg-white px-6 py-3">
        <div className="mx-auto max-w-5xl flex items-center gap-2 text-sm text-slate-500">
          <Link href="/" className="hover:text-blue-600">Beranda</Link>
          <span>/</span>
          <Link href="/auction" className="hover:text-blue-600">Lelang</Link>
          <span>/</span>
          <span className="font-medium text-slate-800">{auction.title}</span>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">

          {/* ── Left column ── */}
          <div className="space-y-6">

            {/* Auction hero */}
            <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
              <div className="bg-linear-to-br from-slate-800 via-blue-900 to-cyan-800 px-6 pt-8 pb-6">
                {/* LIVE badge */}
                <div className="mb-4 flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-500" />
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-red-400">Live Auction</span>
                </div>

                <h1 className="text-2xl font-bold text-white">{auction.title}</h1>
                <p className="mt-1 text-sm italic text-slate-300">{auction.species}</p>

                {/* Price strip */}
                <div className="mt-5 flex flex-wrap gap-4">
                  <div>
                    <p className="text-xs text-slate-400">Harga Sekarang</p>
                    <p className="text-3xl font-bold text-cyan-300">
                      Rp {auction.currentPrice.toLocaleString('id-ID')}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Harga Awal</p>
                    <p className="text-lg font-semibold text-slate-300 line-through">
                      Rp {auction.startPrice.toLocaleString('id-ID')}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Total Bid</p>
                    <p className="text-lg font-bold text-white">{auction.totalBids}×</p>
                  </div>
                </div>

                {/* Countdown */}
                <div className="mt-4 flex items-center gap-2">
                  <span className="text-xs text-slate-400">Berakhir dalam:</span>
                  <CountdownTimer endTime={auction.endTime} />
                </div>
              </div>

              {/* Description */}
              <div className="px-6 py-5">
                <p className="text-sm leading-relaxed text-slate-600">{auction.description}</p>
              </div>
            </div>

            {/* Bid rules callout */}
            <div className="rounded-2xl border border-blue-200 bg-blue-50 px-5 py-4">
              <p className="mb-2 text-sm font-bold text-blue-800">📋 Aturan Lelang</p>
              <ul className="space-y-1.5 text-xs text-blue-700">
                <li>• Penawaran harus mengikuti tangga kenaikan yang telah ditentukan</li>
                <li>• Tidak bisa memasukkan angka bebas — hanya kelipatan step yang berlaku</li>
                <li>• Tawaran tidak dapat dibatalkan setelah terkirim</li>
                <li>• Pemenang wajib melunasi dalam 2×24 jam setelah lelang berakhir</li>
                <li>• Ikan dikirim setelah pembayaran terverifikasi</li>
              </ul>

              {/* Tier table */}
              <div className="mt-3 overflow-hidden rounded-xl border border-blue-200 bg-white">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="bg-blue-100 text-blue-800">
                      <th className="py-1.5 pl-3 text-left font-semibold">Harga Saat Ini</th>
                      <th className="py-1.5 pr-3 text-right font-semibold">Kenaikan Min.</th>
                    </tr>
                  </thead>
                  <tbody>
                    {INCREMENT_TIERS.map((tier, i) => {
                      const next = INCREMENT_TIERS[i + 1]
                      const rangeLabel = next
                        ? `Rp ${tier.minPrice.toLocaleString('id-ID')} – ${(next.minPrice - 1).toLocaleString('id-ID')}`
                        : `≥ Rp ${tier.minPrice.toLocaleString('id-ID')}`
                      return (
                        <tr key={tier.minPrice} className="border-t border-blue-100">
                          <td className="py-1.5 pl-3 text-slate-600">{rangeLabel}</td>
                          <td className="py-1.5 pr-3 text-right font-semibold text-blue-700">{tier.label}</td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Bid history */}
            <div className="rounded-2xl bg-white px-6 py-5 shadow-sm">
              <h2 className="mb-4 text-base font-semibold text-slate-800">
                Riwayat Penawaran
                <span className="ml-2 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-normal text-slate-500">
                  {bids.length} bid
                </span>
              </h2>

              {bids.length === 0 ? (
                <p className="text-sm text-slate-400 text-center py-4">Belum ada penawaran</p>
              ) : (
                <div className="divide-y divide-slate-100">
                  {bids.map((bid, index) => (
                    <div key={bid.id} className="flex items-center justify-between py-3">
                      <div className="flex items-center gap-3">
                        {/* Rank badge */}
                        <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                          index === 0
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-slate-100 text-slate-500'
                        }`}>
                          {index === 0 ? '🥇' : index + 1}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-800">{bid.bidderName}</p>
                          <p className="text-xs text-slate-400">
                            {new Date(bid.createdAt).toLocaleString('id-ID', {
                              day: 'numeric', month: 'short', year: 'numeric',
                              hour: '2-digit', minute: '2-digit',
                            })}
                          </p>
                        </div>
                      </div>
                      <p className={`text-sm font-bold ${index === 0 ? 'text-blue-700' : 'text-slate-600'}`}>
                        Rp {bid.amount.toLocaleString('id-ID')}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* ── Right column — Bid panel ── */}
          <div className="lg:sticky lg:top-24 self-start space-y-4">

            {/* Bid form */}
            <div className="rounded-2xl bg-white px-6 py-5 shadow-sm">
              <h2 className="mb-1 text-base font-semibold text-slate-800">Ajukan Penawaran</h2>
              <p className="mb-4 text-xs text-slate-400">
                Harga saat ini:{' '}
                <span className="font-bold text-blue-700">
                  Rp {auction.currentPrice.toLocaleString('id-ID')}
                </span>
              </p>
              <BidButton auctionId={auction.id} currentPrice={auction.currentPrice} />
            </div>

            {/* Seller info */}
            <div className="rounded-2xl bg-white px-6 py-5 shadow-sm">
              <h2 className="mb-3 text-sm font-semibold text-slate-700">Informasi Penjual</h2>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-blue-500 to-cyan-500 text-white font-bold">
                  {auction.sellerName.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">{auction.sellerName}</p>
                  <div className="flex gap-2 mt-1">
                    <span className="rounded-full bg-green-50 px-2 py-0.5 text-xs text-green-600">✓ Terverifikasi</span>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-500">⭐ 4.9</span>
                  </div>
                </div>
              </div>
            </div>

            {/* D.O.A reminder */}
            <div className="rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4">
              <p className="text-xs font-semibold text-amber-700 mb-1">🐟 Jaminan D.O.A</p>
              <p className="text-xs text-amber-700">
                Jika ikan tiba dalam kondisi mati, ajukan klaim D.O.A dalam 2 jam setelah penerimaan dengan foto/video bukti.
              </p>
              <Link href="/doa" className="mt-2 inline-block text-xs font-medium text-amber-800 underline">
                Pelajari klaim D.O.A →
              </Link>
            </div>

            <Link
              href="/auction"
              className="flex items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white py-2.5 text-sm font-medium text-slate-500 transition hover:bg-slate-50"
            >
              ← Kembali ke Daftar Lelang
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
