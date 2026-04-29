export interface Auction {
  id: string
  fishListingId: string
  /** Human-readable title for display */
  title?: string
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
  bidderName: string
  amount: number
  createdAt: string
}
