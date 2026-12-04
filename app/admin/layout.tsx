import type { ReactNode } from 'react'
import type { Metadata } from 'next'
import { inter, manrope } from '../fonts'
import { Toaster } from '@/components/ui/sonner'
import { AdminShell } from './admin-shell'

// L'administration reste en français et hors du système de langues du site public.
export const metadata: Metadata = {
  title: 'Administration | AMEG International',
  robots: { index: false, follow: false },
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className={`${inter.variable} ${manrope.variable} bg-background`}>
      <body>
        <AdminShell>{children}</AdminShell>
        <Toaster position="top-center" />
      </body>
    </html>
  )
}
