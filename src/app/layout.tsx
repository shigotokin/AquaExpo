import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import { QueryProvider } from '@/components/providers/QueryProvider'
import { Navbar } from '@/components/shared/Navbar'
import './globals.css'

const geist = Geist({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Aqua Market',
  description: 'Marketplace Ikan Hias Eksklusif',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body className={`${geist.className} bg-slate-50 antialiased`}>
        <QueryProvider>
          <Navbar />
          {children}
        </QueryProvider>
      </body>
    </html>
  )
}

