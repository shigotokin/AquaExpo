'use client'

import { useQuery } from '@tanstack/react-query'
import { getSellerScore } from '../services/seller-management'

export function useSellerMetrics(sellerId: string) {
  return useQuery({
    queryKey: ['admin', 'seller', sellerId],
    queryFn: () => getSellerScore(sellerId),
    enabled: !!sellerId,
  })
}
