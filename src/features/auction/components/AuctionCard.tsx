import { Auction } from '../types/auction.types'

interface Props {
  auction: Auction
}

export function AuctionCard({ auction }: Props) {
  const timeLeft = new Date(auction.endTime).getTime() - Date.now()
  const hoursLeft = Math.max(0, Math.floor(timeLeft / 3600000))

  return (
    <div className="rounded-lg border p-4 shadow-sm">
      <p className="text-xs text-gray-500">Listing #{auction.fishListingId}</p>
      <p className="text-2xl font-bold">Rp {auction.currentPrice.toLocaleString('id-ID')}</p>
      <p className="mt-1 text-sm text-gray-500">{auction.totalBids} penawaran</p>
      <p className="mt-1 text-sm text-orange-500 font-medium">Berakhir dalam {hoursLeft} jam</p>
    </div>
  )
}
