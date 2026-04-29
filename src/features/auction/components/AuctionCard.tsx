import { Auction } from '../types/auction.types'
import { CountdownTimer } from './CountdownTimer'

interface Props {
  auction: Auction
}

export function AuctionCard({ auction }: Props) {
  return (
    <div>
      <div className="flex items-start justify-between gap-2 mb-3">
        <p className="text-sm font-semibold text-slate-700 truncate">{auction.fishListingId}</p>
        <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-green-100 px-2.5 py-1 text-xs font-semibold text-green-700">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-500" />
          LIVE
        </span>
      </div>

      <p className="text-3xl font-extrabold text-slate-800">
        Rp {auction.currentPrice.toLocaleString('id-ID')}
      </p>
      <p className="mt-1 text-sm text-slate-500">
        {auction.totalBids} penawaran &bull; mulai Rp {auction.startPrice.toLocaleString('id-ID')}
      </p>

      <div className="mt-3 flex items-center gap-2 rounded-xl bg-orange-50 px-4 py-2.5">
        <span className="text-sm text-orange-700">⏱ Sisa:</span>
        <CountdownTimer endTime={auction.endTime} />
      </div>
    </div>
  )
}
