import { SellerQualityScore } from '../types/admin.types'

interface Props {
  data: SellerQualityScore
}

export function SellerQualityScoreCard({ data }: Props) {
  const claimRatio = data.totalOrders > 0 ? (data.totalClaims / data.totalOrders) * 100 : 0
  const isAtRisk = claimRatio >= 10

  return (
    <div className={`rounded-lg border p-4 ${isAtRisk ? 'border-red-400 bg-red-50' : ''}`}>
      <p className="text-sm text-gray-500">Quality Score</p>
      <p className="text-3xl font-bold">{data.score}</p>
      <p className="text-sm text-gray-600">
        Klaim: {data.totalClaims} / {data.totalOrders} order ({claimRatio.toFixed(1)}%)
      </p>
      {data.isSuspended && (
        <span className="mt-2 inline-block rounded bg-red-600 px-2 py-0.5 text-xs text-white">
          SUSPENDED
        </span>
      )}
      {isAtRisk && !data.isSuspended && (
        <span className="mt-2 inline-block rounded bg-yellow-500 px-2 py-0.5 text-xs text-white">
          AT RISK
        </span>
      )}
    </div>
  )
}
