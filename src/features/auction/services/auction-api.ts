'use server'

import { revalidatePath } from 'next/cache'

export async function placeBid(auctionId: string, amount: number): Promise<{ success: boolean; message: string }> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auctions/${auctionId}/bids`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ amount }),
  })
  if (!res.ok) return { success: false, message: 'Bid gagal ditempatkan' }
  revalidatePath(`/auction/${auctionId}`)
  return { success: true, message: 'Bid berhasil!' }
}
