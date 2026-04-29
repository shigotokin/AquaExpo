import { CompatibilityResult } from '../types/ai.types'

/**
 * Medium Cost: 1-2 AI Credits
 * Checks if a new fish is compatible with existing fish in the user's aquarium.
 */
export async function checkFishCompatibility(
  existingFish: string[],
  newFish: string
): Promise<CompatibilityResult> {
  const res = await fetch('/api/ai/compatibility', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ existingFish, newFish }),
  })
  if (!res.ok) throw new Error('Compatibility check failed')
  return res.json()
}
