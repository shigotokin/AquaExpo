export interface Auction {
  id: string
  fishListingId: string
  currentPrice: number
  startPrice: number
  endTime: string
  totalBids: number
  highestBidderId: string | null
  status: 'ACTIVE' | 'ENDED' | 'CANCELLED'
}

export interface Bid {
  id: string
  auctionId: string
  bidderId: string
  amount: number
  createdAt: string
}
