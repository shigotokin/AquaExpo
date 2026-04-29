import Link from 'next/link'
import { AuctionCard } from '@/features/auction'
import { BidButton } from '@/features/auction'
import type { Auction } from '@/features/auction'

// Static future timestamps — no Date.now() in render to avoid hydration mismatch
const AUCTION_END_1 = '2026-06-01T12:00:00.000Z'
const AUCTION_END_2 = '2026-06-01T15:00:00.000Z'

const demoAuctions: Auction[] = [
  {
    id: 'auction-01',
    fishListingId: 'Arwana Super Red 45cm',
    currentPrice: 7_500_000,
    startPrice: 5_000_000,
    endTime: AUCTION_END_1,
    totalBids: 8,
    highestBidderId: 'buyer-99',
    status: 'ACTIVE',
  },
  {
    id: 'auction-02',
    fishListingId: 'Koi Kohaku Champion Grade',
    currentPrice: 1_800_000,
    startPrice: 1_000_000,
    endTime: AUCTION_END_2,
    totalBids: 3,
    highestBidderId: 'buyer-12',
    status: 'ACTIVE',
  },
  {
    id: 'auction-03',
    fishListingId: 'Discus Pigeon Blood 12cm',
    currentPrice: 3_200_000,
    startPrice: 2_000_000,
    endTime: '2026-06-01T18:00:00.000Z',
    totalBids: 12,
    highestBidderId: 'buyer-55',
    status: 'ACTIVE',
  },
]

export default function AuctionPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="border-b bg-white px-6 py-6">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-slate-800">Live Auction</h1>
            <span className="flex items-center gap-1.5 rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-600">
              <span className="h-2 w-2 animate-ping rounded-full bg-red-500" />
              LIVE
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-500">
            {demoAuctions.length} lelang aktif saat ini · Tawaran tertinggi menang!
          </p>
        </div>
      </div>

      {/* Auction cards */}
      <div className="mx-auto max-w-4xl space-y-4 px-6 py-8">
        {demoAuctions.map((auction) => (
          <div
            key={auction.id}
            className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm"
          >
            <div className="border-b border-slate-100 bg-linear-to-r from-slate-50 to-blue-50/60 px-6 py-5">
              <AuctionCard auction={auction} />
            </div>
            <div className="px-6 py-4">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Masukkan Penawaran
                </p>
                <Link
                  href={`/auction/${auction.id}`}
                  className="text-xs font-medium text-blue-600 hover:text-blue-800"
                >
                  Lihat Detail →
                </Link>
              </div>
              <BidButton auctionId={auction.id} currentPrice={auction.currentPrice} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

