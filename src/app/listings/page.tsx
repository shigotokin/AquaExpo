import Link from 'next/link'
import { FishListingCard } from '@/features/listing'
import type { FishListing } from '@/features/listing'

// Static demo data — avoids new Date() hydration issues
const demoListings: FishListing[] = [
  {
    id: '1',
    sellerId: 'seller-01',
    title: 'Arwana Silver Grade A',
    description: 'Arwana silver berkualitas kontes dengan sertifikat resmi.',
    videoUrl: '',
    price: 5_000_000,
    species: 'Scleropages formosus',
    phMin: 6.5,
    phMax: 7.5,
    tempMin: 24,
    tempMax: 30,
    difficulty: 'EXPERT',
    hasCertificate: true,
    lineage: 'Breeder Pak Hendra – Bogor',
    status: 'ACTIVE',
    createdAt: '2026-01-15T08:00:00.000Z',
  },
  {
    id: '2',
    sellerId: 'seller-02',
    title: 'Cupang Halfmoon Blue Galaxy',
    description: 'Cupang HM dengan corak unik cocok untuk pemula.',
    videoUrl: '',
    price: 350_000,
    species: 'Betta splendens',
    phMin: 6.0,
    phMax: 7.5,
    tempMin: 24,
    tempMax: 28,
    difficulty: 'BEGINNER',
    hasCertificate: false,
    lineage: null,
    status: 'ACTIVE',
    createdAt: '2026-01-14T10:30:00.000Z',
  },
  {
    id: '3',
    sellerId: 'seller-03',
    title: 'Koi Kohaku 40cm',
    description: 'Koi Kohaku corak tegas, sehat dan aktif.',
    videoUrl: '',
    price: 1_200_000,
    species: 'Cyprinus rubrofuscus',
    phMin: 7.0,
    phMax: 8.0,
    tempMin: 15,
    tempMax: 25,
    difficulty: 'INTERMEDIATE',
    hasCertificate: true,
    lineage: null,
    status: 'ACTIVE',
    createdAt: '2026-01-13T12:00:00.000Z',
  },
  {
    id: '4',
    sellerId: 'seller-04',
    title: 'Discus Red Marlboro',
    description: 'Discus merah premium dari breeder terpercaya.',
    videoUrl: '',
    price: 2_800_000,
    species: 'Symphysodon discus',
    phMin: 5.5,
    phMax: 6.5,
    tempMin: 28,
    tempMax: 32,
    difficulty: 'EXPERT',
    hasCertificate: true,
    lineage: 'Breeder Bu Sari – Surabaya',
    status: 'ACTIVE',
    createdAt: '2026-01-12T09:00:00.000Z',
  },
  {
    id: '5',
    sellerId: 'seller-05',
    title: 'Guppy Dumbo Ear Full Red',
    description: 'Guppy dumbo ear dengan sirip panjang dan warna cerah.',
    videoUrl: '',
    price: 75_000,
    species: 'Poecilia reticulata',
    phMin: 7.0,
    phMax: 8.0,
    tempMin: 22,
    tempMax: 28,
    difficulty: 'BEGINNER',
    hasCertificate: false,
    lineage: null,
    status: 'ACTIVE',
    createdAt: '2026-01-11T14:00:00.000Z',
  },
  {
    id: '6',
    sellerId: 'seller-06',
    title: 'Oscar Tiger Oscar 15cm',
    description: 'Oscar dengan motif harimau, aktif dan rakus.',
    videoUrl: '',
    price: 450_000,
    species: 'Astronotus ocellatus',
    phMin: 6.5,
    phMax: 7.5,
    tempMin: 25,
    tempMax: 30,
    difficulty: 'INTERMEDIATE',
    hasCertificate: false,
    lineage: null,
    status: 'ACTIVE',
    createdAt: '2026-01-10T11:00:00.000Z',
  },
]

const filters = ['Semua', 'Pemula', 'Menengah', 'Expert', 'Bersertifikat']

export default function ListingsPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Page header */}
      <div className="border-b bg-white px-6 py-6">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-2xl font-bold text-slate-800">Marketplace Ikan Hias</h1>
          <p className="mt-1 text-sm text-slate-500">
            {demoListings.length} ikan tersedia · Ditemukan dari seluruh Indonesia
          </p>

          {/* Filter chips */}
          <div className="mt-4 flex flex-wrap gap-2">
            {filters.map((f, i) => (
              <button
                key={f}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  i === 0
                    ? 'bg-blue-600 text-white'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-600'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {demoListings.map((listing) => (
            <Link key={listing.id} href={`/listings/${listing.id}`} className="block">
              <FishListingCard listing={listing} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

