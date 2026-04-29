export interface CompatibilityResult {
  safetyScore: number // 0-100
  reason: string
  isSafe: boolean
}

export interface HealthAnalysisResult {
  status: 'HEALTHY' | 'WARNING' | 'FLAGGED'
  issues: string[]
  confidence: number
}

export interface AIDOAResult {
  label: 'Valid' | 'Ambiguous' | 'Rejected'
  isFraud: boolean
  confidence: number
}

export interface AuctionPriceEstimate {
  marketPrice: number
  priceRange: { min: number; max: number }
}
