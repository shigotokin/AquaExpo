import { FishListing } from '../types/listing.types'

const difficultyConfig: Record<string, { label: string; badge: string }> = {
  BEGINNER: { label: 'Pemula', badge: 'bg-green-100 text-green-700' },
  INTERMEDIATE: { label: 'Menengah', badge: 'bg-amber-100 text-amber-700' },
  EXPERT: { label: 'Expert', badge: 'bg-red-100 text-red-700' },
}

const gradientByDifficulty: Record<string, string> = {
  BEGINNER: 'from-emerald-400 to-cyan-500',
  INTERMEDIATE: 'from-amber-400 to-orange-500',
  EXPERT: 'from-violet-500 to-pink-500',
}

const fishEmoji: Record<string, string> = {
  BEGINNER: '🐠',
  INTERMEDIATE: '🐟',
  EXPERT: '🐉',
}

interface Props {
  listing: FishListing
}

export function FishListingCard({ listing }: Props) {
  const diff = difficultyConfig[listing.difficulty] ?? { label: listing.difficulty, badge: 'bg-slate-100 text-slate-600' }
  const gradient = gradientByDifficulty[listing.difficulty] ?? 'from-slate-400 to-slate-600'
  const emoji = fishEmoji[listing.difficulty] ?? '🐟'

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
      {/* Image placeholder */}
      <div className={`relative h-36 bg-linear-to-br ${gradient} flex items-center justify-center`}>
        <span className="text-5xl drop-shadow">{emoji}</span>
        <span className={`absolute right-3 top-3 rounded-full px-2.5 py-0.5 text-xs font-semibold ${diff.badge}`}>
          {diff.label}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] italic text-slate-400">{listing.species}</p>
        <h3 className="mt-0.5 font-semibold leading-tight text-slate-800 group-hover:text-blue-700">
          {listing.title}
        </h3>

        <p className="mt-3 text-xl font-extrabold text-blue-700">
          Rp {listing.price.toLocaleString('id-ID')}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
            pH {listing.phMin}–{listing.phMax}
          </span>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
            {listing.tempMin}–{listing.tempMax}°C
          </span>
        </div>

        {(listing.hasCertificate || listing.lineage) && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {listing.hasCertificate && (
              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700">
                ✓ Bersertifikat
              </span>
            )}
            {listing.lineage && (
              <span className="rounded-full bg-purple-100 px-2 py-0.5 text-xs text-purple-700">
                🧬 {listing.lineage}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

