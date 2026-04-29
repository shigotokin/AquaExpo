import { AuctionPriceEstimate } from '../types/ai.types'

/**
 * Low Cost: 0 AI Credits (cached results preferred)
 * Returns estimated market price for a given fish species.
 */
export async function getMarketPriceEstimate(fishSpecies: string): Promise<AuctionPriceEstimate> {
  const res = await fetch(`/api/ai/price-estimate?species=${encodeURIComponent(fishSpecies)}`)
  if (!res.ok) throw new Error('Price estimate failed')
  return res.json()
}
