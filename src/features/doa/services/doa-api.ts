'use server'

import { revalidatePath } from 'next/cache'

export async function submitDOAClaim(orderId: string, videoFile: FormData): Promise<{ claimId: string }> {
  const res = await fetch('/api/doa/claims', {
    method: 'POST',
    body: videoFile,
  })
  if (!res.ok) throw new Error('Gagal mengajukan klaim')
  revalidatePath(`/orders/${orderId}`)
  return res.json()
}
