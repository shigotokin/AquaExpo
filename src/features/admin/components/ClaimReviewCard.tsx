'use client'

import { DOAClaim } from '../types/admin.types'

interface Props {
  claim: DOAClaim
  onApprove: (id: string) => void
  onReject: (id: string) => void
}

export function ClaimReviewCard({ claim, onApprove, onReject }: Props) {
  return (
    <div className="grid grid-cols-2 gap-4 rounded-lg border p-4">
      <div>
        <p className="mb-2 text-sm font-semibold text-gray-500">Video Unboxing Pembeli</p>
        <video src={claim.videoUrl} controls className="w-full rounded" />
      </div>
      <div>
        <p className="mb-2 text-sm font-semibold text-gray-500">Video Pengemasan Penjual</p>
        <div className="flex h-full items-center justify-center rounded bg-gray-100 text-sm text-gray-400">
          Video penjual belum tersedia
        </div>
      </div>
      <div className="col-span-2 flex gap-2">
        <button
          onClick={() => onApprove(claim.id)}
          className="rounded bg-green-600 px-4 py-2 text-sm text-white hover:bg-green-700"
        >
          Setujui Refund
        </button>
        <button
          onClick={() => onReject(claim.id)}
          className="rounded bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
        >
          Tolak Klaim
        </button>
      </div>
    </div>
  )
}
