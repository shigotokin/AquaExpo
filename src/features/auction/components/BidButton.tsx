'use client'

import { useState, useTransition } from 'react'
import { placeBid } from '../services/auction-api'

interface Props {
  auctionId: string
  currentPrice: number
}

export function BidButton({ auctionId, currentPrice }: Props) {
  const [isPending, startTransition] = useTransition()
  const [amount, setAmount] = useState(currentPrice + 10000)

  function handleBid() {
    startTransition(async () => {
      await placeBid(auctionId, amount)
    })
  }

  return (
    <div className="flex items-center gap-2">
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
        className="w-36 rounded border px-2 py-1 text-sm"
        step={10000}
        min={currentPrice + 1}
      />
      <button
        onClick={handleBid}
        disabled={isPending}
        className="rounded bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {isPending ? 'Mengirim...' : 'Tawar'}
      </button>
    </div>
  )
}
