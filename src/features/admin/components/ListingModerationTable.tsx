'use client'

import { useState } from 'react'
import { ListingModerationItem } from '../types/admin.types'

interface Props {
  listings: ListingModerationItem[]
}

const statusBadge: Record<string, string> = {
  PENDING: 'bg-amber-100 text-amber-700',
  APPROVED: 'bg-green-100 text-green-700',
  REJECTED: 'bg-red-100 text-red-700',
  FLAGGED: 'bg-rose-100 text-rose-700',
  REVISION_REQUESTED: 'bg-blue-100 text-blue-700',
}

const aiBadge: Record<string, string> = {
  HEALTHY: 'bg-green-100 text-green-700',
  WARNING: 'bg-amber-100 text-amber-700',
  FLAGGED: 'bg-red-100 text-red-700',
}

export function ListingModerationTable({ listings }: Props) {
  const [items, setItems] = useState(listings)

  function handleAction(id: string, action: 'APPROVED' | 'REJECTED' | 'REVISION_REQUESTED') {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: action === 'REVISION_REQUESTED' ? 'REVISION_REQUESTED' : action }
          : item
      )
    )
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-100">
      <table className="w-full text-sm">
        <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-400">
          <tr>
            <th className="px-4 py-3 text-left">Listing</th>
            <th className="px-4 py-3 text-left">Penjual</th>
            <th className="px-4 py-3 text-left">AI Health</th>
            <th className="px-4 py-3 text-left">Status</th>
            <th className="px-4 py-3 text-right">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {items.map((listing) => (
            <tr key={listing.id} className="hover:bg-slate-50/50 transition-colors">
              <td className="px-4 py-3 font-medium text-slate-800">
                <div>
                  <p>{listing.title}</p>
                  <p className="text-xs text-slate-400 mt-0.5">Rp {listing.price.toLocaleString('id-ID')}</p>
                </div>
              </td>
              <td className="px-4 py-3 text-slate-500 text-xs">{listing.sellerId}</td>
              <td className="px-4 py-3">
                {listing.aiHealthBadge ? (
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${aiBadge[listing.aiHealthBadge] ?? 'bg-slate-100 text-slate-600'}`}>
                    {listing.aiHealthBadge}
                  </span>
                ) : <span className="text-slate-300">—</span>}
              </td>
              <td className="px-4 py-3">
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${statusBadge[listing.status] ?? 'bg-slate-100 text-slate-600'}`}>
                  {listing.status}
                </span>
              </td>
              <td className="px-4 py-3">
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => handleAction(listing.id, 'APPROVED')}
                    className="rounded-lg bg-green-50 px-3 py-1.5 text-xs font-medium text-green-700 hover:bg-green-100 transition-colors"
                  >
                    Setujui
                  </button>
                  <button
                    onClick={() => handleAction(listing.id, 'REJECTED')}
                    className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-100 transition-colors"
                  >
                    Tolak
                  </button>
                  <button
                    onClick={() => handleAction(listing.id, 'REVISION_REQUESTED')}
                    className="rounded-lg bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-700 hover:bg-amber-100 transition-colors"
                  >
                    Revisi
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
