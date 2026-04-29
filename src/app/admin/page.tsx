import Link from 'next/link'
import { AdminStatsOverview } from '@/features/admin'
import { SellerQualityScoreCard } from '@/features/admin'
import { ListingModerationTable } from '@/features/admin'
import type { SellerQualityScore, ListingModerationItem } from '@/features/admin'

const demoStats = {
  totalTransactions: 142,
  activeListings: 58,
  pendingListings: 7,
  claimsApproved: 4,
  claimsRejected: 2,
  avgClaimResolutionHours: 1.8,
}

const demoSellers: SellerQualityScore[] = [
  { sellerId: 'seller-01', score: 94, totalOrders: 80, totalClaims: 1, isSuspended: false },
  { sellerId: 'seller-02', score: 71, totalOrders: 40, totalClaims: 4, isSuspended: false },
  { sellerId: 'seller-03', score: 38, totalOrders: 20, totalClaims: 5, isSuspended: true },
]

const demoListings: ListingModerationItem[] = [
  {
    id: 'l1',
    sellerId: 'seller-02',
    title: 'Cupang Crowntail Merah',
    videoUrl: '',
    price: 200_000,
    status: 'PENDING',
    aiHealthBadge: 'HEALTHY',
  },
  {
    id: 'l2',
    sellerId: 'seller-03',
    title: 'Louhan Kamfa Grade S',
    videoUrl: '',
    price: 3_500_000,
    status: 'FLAGGED',
    aiHealthBadge: 'WARNING',
  },
  {
    id: 'l3',
    sellerId: 'seller-04',
    title: 'Channa Andrao',
    videoUrl: '',
    price: 850_000,
    status: 'PENDING',
    aiHealthBadge: 'HEALTHY',
  },
]

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Page header */}
      <div className="border-b bg-white px-6 py-6">
        <div className="mx-auto max-w-6xl flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Admin Dashboard</h1>
            <p className="mt-1 text-sm text-slate-500">Monitor, moderasi, dan kelola platform Aqua Market</p>
          </div>
          <Link
            href="/admin/claims"
            className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            Antrian Klaim →
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-6xl space-y-8 px-6 py-8">
        {/* Stats overview */}
        <section>
          <h2 className="mb-4 text-lg font-semibold text-slate-700">Ringkasan Platform</h2>
          <AdminStatsOverview stats={demoStats} />
        </section>

        {/* Seller quality scores */}
        <section>
          <h2 className="mb-4 text-lg font-semibold text-slate-700">Quality Score Penjual</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {demoSellers.map((seller) => (
              <div key={seller.sellerId}>
                <p className="mb-2 text-xs font-medium text-slate-400 uppercase tracking-wide">
                  {seller.sellerId}
                </p>
                <SellerQualityScoreCard data={seller} />
              </div>
            ))}
          </div>
        </section>

        {/* Listing moderation */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-700">Moderasi Listing</h2>
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-700">
              {demoListings.filter((l) => l.status === 'PENDING' || l.status === 'FLAGGED').length} perlu review
            </span>
          </div>
          <ListingModerationTable listings={demoListings} />
        </section>

        {/* Claim queue callout */}
        <section className="flex items-center justify-between rounded-2xl border border-blue-100 bg-blue-50 px-6 py-5">
          <div>
            <h3 className="font-semibold text-slate-800">Antrian Klaim D.O.A</h3>
            <p className="mt-1 text-sm text-slate-500">3 klaim menunggu review manual</p>
          </div>
          <Link
            href="/admin/claims"
            className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            Lihat Klaim →
          </Link>
        </section>
      </div>
    </div>
  )
}

