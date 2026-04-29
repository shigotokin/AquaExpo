'use client'

import { useState, useTransition } from 'react'
import { placeBid } from '../services/auction-api'
import {
  getBidOptions,
  getMinNextBid,
  getBidStep,
  validateBid,
  INCREMENT_TIERS,
} from '../lib/bid-increment'

interface Props {
  auctionId: string
  currentPrice: number
}

export function BidButton({ auctionId, currentPrice }: Props) {
  const [isPending, startTransition] = useTransition()
  const minBid = getMinNextBid(currentPrice)
  const step = getBidStep(currentPrice)
  const presets = getBidOptions(currentPrice).slice(0, 5)

  const [amount, setAmount] = useState(minBid)
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null)

  function selectPreset(value: number) {
    setAmount(value)
    setFeedback(null)
  }

  function handleManualInput(raw: string) {
    const num = Number(raw.replace(/\D/g, ''))
    setAmount(num)
    setFeedback(null)
  }

  function handleBid() {
    const result = validateBid(amount, currentPrice)
    if (!result.valid) {
      setFeedback({ ok: false, msg: result.reason })
      return
    }
    setFeedback(null)
    startTransition(async () => {
      const res = await placeBid(auctionId, amount)
      setFeedback({ ok: res.success, msg: res.message })
      if (res.success) setAmount(getMinNextBid(amount))
    })
  }

  const activeTier = [...INCREMENT_TIERS].reverse().find((t) => currentPrice >= t.minPrice)

  return (
    <div className="space-y-3">
      {/* Increment info */}
      <div className="flex items-center gap-2 rounded-xl bg-blue-50 px-3 py-2 text-xs text-blue-700">
        <span className="font-semibold">📋 Kelipatan tawaran:</span>
        <span className="font-bold">{activeTier?.label ?? 'Rp 25.000'} per kenaikan</span>
      </div>

      {/* Preset buttons */}
      <div className="flex flex-wrap gap-2">
        {presets.map((p) => (
          <button
            key={p}
            onClick={() => selectPreset(p)}
            className={`rounded-xl border px-3 py-1.5 text-sm font-medium transition-colors ${
              amount === p
                ? 'border-blue-500 bg-blue-600 text-white shadow-sm'
                : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-700'
            }`}
          >
            Rp {p.toLocaleString('id-ID')}
          </button>
        ))}
      </div>

      {/* Custom input + step controls */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setAmount((a) => Math.max(minBid, a - step))}
          disabled={amount <= minBid}
          className="rounded-xl border border-slate-200 px-3 py-2.5 text-lg text-slate-600 hover:bg-slate-50 disabled:opacity-30"
        >
          −
        </button>
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-medium text-slate-400">
            Rp
          </span>
          <input
            type="text"
            inputMode="numeric"
            value={amount.toLocaleString('id-ID')}
            onChange={(e) => handleManualInput(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm font-semibold focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
          />
        </div>
        <button
          onClick={() => setAmount((a) => a + step)}
          className="rounded-xl border border-slate-200 px-3 py-2.5 text-lg text-slate-600 hover:bg-slate-50"
        >
          +
        </button>
      </div>

      {/* Min bid hint */}
      <p className="text-xs text-slate-400">
        Min:{' '}
        <span className="font-semibold text-slate-600">Rp {minBid.toLocaleString('id-ID')}</span>
        {' '}· Kelipatan:{' '}
        <span className="font-semibold text-slate-600">Rp {step.toLocaleString('id-ID')}</span>
      </p>

      {/* Submit */}
      <button
        onClick={handleBid}
        disabled={isPending}
        className="w-full rounded-xl bg-linear-to-r from-blue-600 to-cyan-600 py-3 text-sm font-bold text-white shadow-sm transition hover:opacity-90 disabled:opacity-50"
      >
        {isPending ? '⏳ Mengirim...' : `Tawar Rp ${amount.toLocaleString('id-ID')}`}
      </button>

      {/* Feedback */}
      {feedback && (
        <div
          className={`rounded-xl px-4 py-2.5 text-sm font-medium ${
            feedback.ok ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'
          }`}
        >
          {feedback.ok ? '✓' : '✕'} {feedback.msg}
        </div>
      )}
    </div>
  )
}
