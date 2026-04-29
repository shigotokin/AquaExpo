'use client'

import { useQuery } from '@tanstack/react-query'
import { checkFishCompatibility } from '../services/fish-compatibility'

export function useCompatibilityCheck(existingFish: string[], newFish: string) {
  return useQuery({
    queryKey: ['ai', 'compatibility', existingFish, newFish],
    queryFn: () => checkFishCompatibility(existingFish, newFish),
    enabled: !!newFish && existingFish.length > 0,
    staleTime: 1000 * 60 * 60, // cache 1 jam — hemat AI kredit
  })
}
