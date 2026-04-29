export async function getListings(status?: string): Promise<unknown[]> {
  const url = status ? `/api/admin/listings?status=${status}` : '/api/admin/listings'
  const res = await fetch(url)
  if (!res.ok) throw new Error('Failed to fetch listings')
  return res.json()
}

export async function moderateListing(
  listingId: string,
  action: 'APPROVED' | 'REJECTED' | 'REVISION_REQUESTED'
): Promise<void> {
  await fetch(`/api/admin/listings/${listingId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action }),
  })
}

export async function takedownListing(listingId: string): Promise<void> {
  await fetch(`/api/admin/listings/${listingId}/takedown`, { method: 'POST' })
}
