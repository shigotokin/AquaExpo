import { SellerQualityScore } from '../types/admin.types'

interface Props {
  data: SellerQualityScore
}

export function SellerQualityScoreCard({ data }: Props) {
  const claimRatio = data.totalOrders > 0 ? (data.totalClaims / data.totalOrders) * 100 : 0
  const isAtRisk = claimRatio >= 10

  const scoreColor =
    data.score >= 80 ? 'text-green-600' : data.score >= 60 ? 'text-amber-600' : 'text-red-600'
  const barColor =
    data.score >= 80 ? 'bg-green-500' : data.score >= 60 ? 'bg-amber-500' : 'bg-red-500'

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm font-medium text-slate-600">Quality Score</p>
        <div className="flex gap-1.5">
          {data.isSuspended && (
            <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-600">
              SUSPENDED
            </span>
          )}
          {isAtRisk && !data.isSuspended && (
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-600">
              AT RISK
            </span>
          )}
        </div>
      </div>

      <p className={`text-5xl font-extrabold ${scoreColor}`}>{data.score}</p>

      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className={`h-2 rounded-full transition-all ${barColor}`}
          style={{ width: `${Math.min(data.score, 100)}%` }}
        />
      </div>

      <p className="mt-3 text-xs text-slate-500">
        D.O.A:{' '}
        <span className="font-semibold">{data.totalClaims}</span> dari{' '}
        <span className="font-semibold">{data.totalOrders}</span> order ({claimRatio.toFixed(1)}%)
      </p>
    </div>
  )
}
