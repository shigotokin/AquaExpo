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

function StatCard({
  label,
  value,
  icon,
  iconBg,
}: {
  label: string
  value: number
  icon: string
  iconBg: string
}) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500">{label}</p>
          <p className="mt-1 text-3xl font-extrabold text-slate-800">{value}</p>
        </div>
        <span className={`rounded-xl p-2.5 text-lg ${iconBg}`}>{icon}</span>
      </div>
    </div>
  )
}

export function AdminStatsOverview({ stats }: Props) {
  const cards = [
    { label: 'Total Transaksi', value: stats.totalTransactions, icon: '💰', iconBg: 'bg-blue-50' },
    { label: 'Listing Aktif', value: stats.activeListings, icon: '🐠', iconBg: 'bg-cyan-50' },
    { label: 'Pending Review', value: stats.pendingListings, icon: '⏳', iconBg: 'bg-amber-50' },
    { label: 'Klaim Disetujui', value: stats.claimsApproved, icon: '✅', iconBg: 'bg-green-50' },
    { label: 'Klaim Ditolak', value: stats.claimsRejected, icon: '❌', iconBg: 'bg-red-50' },
    { label: 'Avg Resolusi (jam)', value: stats.avgClaimResolutionHours, icon: '⏱️', iconBg: 'bg-violet-50' },
  ]

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
      {cards.map((c) => (
        <StatCard key={c.label} {...c} />
      ))}
    </div>
  )
}
