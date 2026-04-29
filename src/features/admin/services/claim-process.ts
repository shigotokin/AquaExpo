import { DOAClaim } from '../types/admin.types'

export async function getClaimData(claimId: string): Promise<DOAClaim> {
  const res = await fetch(`/api/admin/claims/${claimId}`)
  if (!res.ok) throw new Error('Failed to fetch claim')
  return res.json()
}

export async function updateClaimStatus(
  claimId: string,
  status: 'APPROVED' | 'REJECTED' | 'SUSPENDED'
): Promise<void> {
  await fetch(`/api/admin/claims/${claimId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  })
}

export async function triggerRefund(claimId: string): Promise<void> {
  await fetch(`/api/admin/claims/${claimId}/refund`, { method: 'POST' })
}

export async function notifyAdminForManualReview(claimId: string): Promise<void> {
  await fetch(`/api/admin/claims/${claimId}/notify`, { method: 'POST' })
}
