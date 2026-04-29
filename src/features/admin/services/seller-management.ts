import { SellerQualityScore } from '../types/admin.types'

export async function getSellerScore(sellerId: string): Promise<SellerQualityScore> {
  const res = await fetch(`/api/admin/sellers/${sellerId}/score`)
  if (!res.ok) throw new Error('Failed to fetch seller score')
  return res.json()
}

export async function suspendSeller(sellerId: string, reason: string): Promise<void> {
  await fetch(`/api/admin/sellers/${sellerId}/suspend`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ reason }),
  })
}

export async function verifyBreeder(sellerId: string): Promise<void> {
  await fetch(`/api/admin/sellers/${sellerId}/verify-breeder`, { method: 'POST' })
}
