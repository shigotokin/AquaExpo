export type ClaimStatus = 'PENDING_AI' | 'AMBIGUOUS' | 'APPROVED' | 'REJECTED' | 'SUSPENDED'

export interface DOAClaim {
  id: string
  orderId: string
  buyerId: string
  sellerId: string
  videoUrl: string
  status: ClaimStatus
  aiConfidence: number | null
  createdAt: string
  updatedAt: string
}

export interface SellerQualityScore {
  sellerId: string
  score: number
  totalOrders: number
  totalClaims: number
  isSuspended: boolean
}

export interface ListingModerationItem {
  id: string
  sellerId: string
  title: string
  videoUrl: string
  price: number
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'FLAGGED' | 'REVISION_REQUESTED'
  aiHealthBadge: 'HEALTHY' | 'WARNING' | 'FLAGGED' | null
}
