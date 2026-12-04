import type { ReactNode } from 'react'
import './globals.css'

/**
 * Layout racine « transparent ».
 * Les balises <html>/<body> sont posées par :
 *  - app/[locale]/layout.tsx  → site public (FR / EN)
 *  - app/admin/layout.tsx     → back-office (FR uniquement)
 * Ce fichier est requis par Next.js à cause de app/not-found.tsx.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return children
}
