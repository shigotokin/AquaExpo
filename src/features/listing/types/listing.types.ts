export type WaterDifficulty = 'BEGINNER' | 'INTERMEDIATE' | 'EXPERT'

export interface FishListing {
  id: string
  sellerId: string
  title: string
  description: string
  videoUrl: string
  price: number
  species: string
  phMin: number
  phMax: number
  tempMin: number
  tempMax: number
  difficulty: WaterDifficulty
  hasCertificate: boolean
  lineage: string | null
  status: 'PENDING' | 'ACTIVE' | 'SOLD' | 'REJECTED'
  createdAt: string
}

export interface ListingFilter {
  species?: string
  phMin?: number
  phMax?: number
  tempMin?: number
  tempMax?: number
  difficulty?: WaterDifficulty
  priceMin?: number
  priceMax?: number
}
