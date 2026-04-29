import { FishListing, ListingFilter } from '../types/listing.types'

export async function getListings(filter?: ListingFilter): Promise<FishListing[]> {
  const params = new URLSearchParams(filter as Record<string, string>)
  const res = await fetch(`/api/listings?${params.toString()}`, { next: { revalidate: 60 } })
  if (!res.ok) throw new Error('Failed to fetch listings')
  return res.json()
}

export async function getListingById(id: string): Promise<FishListing> {
  const res = await fetch(`/api/listings/${id}`, { next: { revalidate: 30 } })
  if (!res.ok) throw new Error('Listing not found')
  return res.json()
}

export async function createListing(data: FormData): Promise<FishListing> {
  const res = await fetch('/api/listings', { method: 'POST', body: data })
  if (!res.ok) throw new Error('Failed to create listing')
  return res.json()
}
