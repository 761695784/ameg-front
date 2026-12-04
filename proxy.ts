import createMiddleware from 'next-intl/middleware'
import { routing } from './i18n/routing'

// Next.js 16 : l'ancien `middleware.ts` s'appelle désormais `proxy.ts`.
// Il ajoute/retire le préfixe /en et indique la langue aux pages.
export default createMiddleware(routing)

export const config = {
  // Tout sauf : l'API, l'admin (reste en français), les fichiers internes de Next
  // et les fichiers statiques (images, sitemap.xml, robots.txt...).
  matcher: ['/((?!api|admin|_next|_vercel|.*\\..*).*)'],
}
