import { Inter, Manrope } from 'next/font/google'

// Polices partagées entre le site public (app/[locale]) et l'admin (app/admin)
export const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const manrope = Manrope({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
})
