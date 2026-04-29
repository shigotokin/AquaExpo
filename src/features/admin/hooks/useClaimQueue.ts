'use client'

import { useQuery } from '@tanstack/react-query'
import { getClaimData } from '../services/claim-process'

export function useClaimQueue(claimId: string) {
  return useQuery({
    queryKey: ['admin', 'claim', claimId],
    queryFn: () => getClaimData(claimId),
    enabled: !!claimId,
  })
}
