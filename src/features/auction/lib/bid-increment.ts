/**
 * Bid Increment Schema
 * Penawaran harus mengikuti tangga kenaikan berdasarkan harga saat ini.
 * Bidder tidak bisa memasukkan angka sembarang — hanya kelipatan step yang valid.
 *
 * Skema:
 * Harga saat ini          → Increment minimum
 * < 500.000               →  25.000
 * 500.000 – 1.999.999     →  50.000
 * 2.000.000 – 4.999.999   → 100.000
 * 5.000.000 – 9.999.999   → 250.000
 * ≥ 10.000.000             → 500.000
 */

export interface IncrementTier {
  minPrice: number
  step: number
  label: string
}

export const INCREMENT_TIERS: IncrementTier[] = [
  { minPrice: 0,          step: 25_000,  label: 'Rp 25.000' },
  { minPrice: 500_000,    step: 50_000,  label: 'Rp 50.000' },
  { minPrice: 2_000_000,  step: 100_000, label: 'Rp 100.000' },
  { minPrice: 5_000_000,  step: 250_000, label: 'Rp 250.000' },
  { minPrice: 10_000_000, step: 500_000, label: 'Rp 500.000' },
]

/** Returns the minimum increment step for a given current price */
export function getBidStep(currentPrice: number): number {
  let step = INCREMENT_TIERS[0].step
  for (const tier of INCREMENT_TIERS) {
    if (currentPrice >= tier.minPrice) step = tier.step
    else break
  }
  return step
}

/** Returns the minimum valid next bid */
export function getMinNextBid(currentPrice: number): number {
  return currentPrice + getBidStep(currentPrice)
}

/**
 * Returns ordered array of valid bid options (current + 1 step, 2 steps, 3 steps, 5 steps, 10 steps).
 * Used to render preset bid buttons.
 */
export function getBidOptions(currentPrice: number): number[] {
  const step = getBidStep(currentPrice)
  return [1, 2, 3, 5, 10].map((multiplier) => currentPrice + step * multiplier)
}

/**
 * Validates that `amount` is a legal bid:
 * - Must be strictly greater than currentPrice
 * - Must be a multiple of the step (aligned to step grid)
 */
export function validateBid(
  amount: number,
  currentPrice: number
): { valid: true } | { valid: false; reason: string } {
  const step = getBidStep(currentPrice)
  const min = getMinNextBid(currentPrice)

  if (amount < min) {
    return {
      valid: false,
      reason: `Tawaran minimum adalah Rp ${min.toLocaleString('id-ID')} (naik ${step.toLocaleString('id-ID')})`,
    }
  }

  const remainder = (amount - currentPrice) % step
  if (remainder !== 0) {
    const lower = amount - remainder
    const upper = lower + step
    return {
      valid: false,
      reason: `Tawaran harus kelipatan Rp ${step.toLocaleString('id-ID')}. Terdekat: Rp ${lower.toLocaleString('id-ID')} atau Rp ${upper.toLocaleString('id-ID')}`,
    }
  }

  return { valid: true }
}
