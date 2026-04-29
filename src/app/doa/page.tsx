'use client'

import { useState } from 'react'

const requirements = [
  'Klaim maksimal 2 jam setelah paket diterima',
  'Video menampilkan nomor resi yang jelas',
  'Plastik ikan belum dibuka saat rekaman dimulai',
  'Video tanpa jeda atau pengeditan',
]

export default function DOAPage() {
  const [step, setStep] = useState<'form' | 'submitted'>('form')
  const [orderId, setOrderId] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [error, setError] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!orderId.trim()) {
      setError('Nomor pesanan wajib diisi.')
      return
    }
    if (!file) {
      setError('Video unboxing wajib diunggah.')
      return
    }
    setError('')
    setStep('submitted')
  }

  if (step === 'submitted') {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-6">
        <div className="w-full max-w-md rounded-2xl border border-green-200 bg-green-50 p-10 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl">
            ✅
          </div>
          <h2 className="text-xl font-bold text-green-800">Klaim Berhasil Dikirim!</h2>
          <p className="mt-2 text-sm text-green-700">
            AI sedang menganalisis video Anda. Hasilnya akan tersedia dalam beberapa menit.
          </p>
          <div className="mt-6 rounded-xl bg-white px-4 py-3 text-left text-sm text-slate-600 shadow-sm">
            <p className="font-medium text-slate-700">Nomor Pesanan</p>
            <p className="mt-0.5 font-mono text-blue-600">{orderId}</p>
          </div>
          <button
            onClick={() => { setStep('form'); setOrderId(''); setFile(null) }}
            className="mt-6 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Ajukan Klaim Lain
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="border-b bg-white px-6 py-6">
        <div className="mx-auto max-w-2xl">
          <h1 className="text-2xl font-bold text-slate-800">Ajukan Klaim D.O.A</h1>
          <p className="mt-1 text-sm text-slate-500">
            Death on Arrival — jaminan pengembalian dana jika ikan mati saat tiba
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-2xl space-y-6 px-6 py-8">
        {/* Requirements */}
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <p className="mb-3 text-sm font-semibold text-amber-800">⚠️ Syarat Pengajuan Klaim</p>
          <ul className="space-y-2">
            {requirements.map((req) => (
              <li key={req} className="flex items-start gap-2 text-sm text-amber-700">
                <span className="mt-0.5 text-amber-500">•</span>
                {req}
              </li>
            ))}
          </ul>
        </div>

        {/* Form */}
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                Nomor Pesanan
              </label>
              <input
                type="text"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                placeholder="Contoh: ORD-20260429-001"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                Upload Video Unboxing
              </label>
              <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 px-4 py-8 text-center transition hover:border-blue-300 hover:bg-blue-50">
                <span className="text-3xl">{file ? '🎬' : '📹'}</span>
                {file ? (
                  <>
                    <p className="text-sm font-medium text-green-700">✓ {file.name}</p>
                    <p className="text-xs text-slate-400">
                      {(file.size / 1_048_576).toFixed(1)} MB
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-sm font-medium text-slate-600">Klik untuk upload video</p>
                    <p className="text-xs text-slate-400">MP4, MOV, AVI hingga 500MB</p>
                  </>
                )}
                <input
                  type="file"
                  accept="video/*"
                  onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                  className="sr-only"
                />
              </label>
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 px-4 py-2.5 text-sm font-medium text-red-600">
                ✕ {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-linear-to-r from-rose-500 to-pink-500 px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
            >
              Kirim Klaim Sekarang
            </button>
          </form>
        </div>

        {/* Info note */}
        <p className="text-center text-xs text-slate-400">
          Klaim akan diproses AI dalam &lt; 5 menit. Tim admin akan menghubungi Anda jika diperlukan verifikasi manual.
        </p>
      </div>
    </div>
  )
}

