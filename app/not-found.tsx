import Link from 'next/link'
import { inter, manrope } from './fonts'

// 404 de secours, pour les rares URL qui ne passent ni par le site public ni par l'admin.
export default function GlobalNotFound() {
  return (
    <html lang="fr" className={`${inter.variable} ${manrope.variable} bg-background`}>
      <body>
        <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
          <p className="font-heading text-6xl font-extrabold text-navy">404</p>
          <p className="text-muted-foreground">Page introuvable — Page not found</p>
          <Link href="/" className="font-semibold text-orange hover:underline">
            ameginternational.com
          </Link>
        </main>
      </body>
    </html>
  )
}
