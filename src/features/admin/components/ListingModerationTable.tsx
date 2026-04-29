import { ListingModerationItem } from '../types/admin.types'

interface Props {
  listings: ListingModerationItem[]
  onAction: (id: string, action: 'APPROVED' | 'REJECTED' | 'REVISION_REQUESTED') => void
}

export function ListingModerationTable({ listings, onAction }: Props) {
  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="border-b text-left text-gray-500">
          <th className="py-2 pr-4">Judul</th>
          <th className="py-2 pr-4">Penjual</th>
          <th className="py-2 pr-4">Status AI</th>
          <th className="py-2">Aksi</th>
        </tr>
      </thead>
      <tbody>
        {listings.map((listing) => (
          <tr key={listing.id} className="border-b">
            <td className="py-2 pr-4">{listing.title}</td>
            <td className="py-2 pr-4">{listing.sellerId}</td>
            <td className="py-2 pr-4">{listing.aiHealthBadge ?? '-'}</td>
            <td className="flex gap-2 py-2">
              <button onClick={() => onAction(listing.id, 'APPROVED')} className="text-green-600 hover:underline">
                Setujui
              </button>
              <button onClick={() => onAction(listing.id, 'REJECTED')} className="text-red-600 hover:underline">
                Tolak
              </button>
              <button onClick={() => onAction(listing.id, 'REVISION_REQUESTED')} className="text-yellow-600 hover:underline">
                Revisi
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
