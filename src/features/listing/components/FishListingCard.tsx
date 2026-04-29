import { FishListing } from '../types/listing.types'

interface Props {
  listing: FishListing
}

export function FishListingCard({ listing }: Props) {
  return (
    <div className="rounded-lg border p-4 shadow-sm">
      <p className="text-xs text-gray-400">{listing.species}</p>
      <h3 className="mt-1 font-semibold">{listing.title}</h3>
      <p className="mt-1 text-lg font-bold">Rp {listing.price.toLocaleString('id-ID')}</p>
      <div className="mt-2 flex flex-wrap gap-1 text-xs text-gray-500">
        <span>pH {listing.phMin}–{listing.phMax}</span>
        <span>·</span>
        <span>{listing.tempMin}–{listing.tempMax}°C</span>
        <span>·</span>
        <span>{listing.difficulty}</span>
      </div>
      {listing.hasCertificate && (
        <span className="mt-2 inline-block rounded bg-yellow-100 px-2 py-0.5 text-xs text-yellow-700">
          Bersertifikat
        </span>
      )}
    </div>
  )
}
