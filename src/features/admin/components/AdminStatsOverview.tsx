interface Stats {
  totalTransactions: number
  activeListings: number
  pendingListings: number
  claimsApproved: number
  claimsRejected: number
  avgClaimResolutionHours: number
}

interface Props {
  stats: Stats
}

export function AdminStatsOverview({ stats }: Props) {
  return (
    <div className="grid grid-cols-3 gap-4">
      <StatCard label="Total Transaksi" value={stats.totalTransactions} />
      <StatCard label="Listing Aktif" value={stats.activeListings} />
      <StatCard label="Listing Pending" value={stats.pendingListings} />
      <StatCard label="Klaim Disetujui" value={stats.claimsApproved} />
      <StatCard label="Klaim Ditolak" value={stats.claimsRejected} />
      <StatCard label="Avg. Resolusi Klaim (jam)" value={stats.avgClaimResolutionHours} />
    </div>
  )
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg border p-4">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  )
}
