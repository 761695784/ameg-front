import type { MetadataRoute } from 'next'
import { getCategories, getProducts, getRealisations } from '@/lib/api'

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://ameginternational.com'

type Entry = MetadataRoute.Sitemap[number]

/**
 * Chaque page existe en français (sans préfixe) et en anglais (/en).
 * On déclare les deux URL et on les relie entre elles (hreflang) pour Google.
 */
function bilingual(path: string, changeFrequency: Entry['changeFrequency'], priority: number): Entry[] {
  const fr = `${BASE_URL}${path === '/' ? '/' : path}`
  const en = `${BASE_URL}/en${path === '/' ? '' : path}`
  const alternates = { languages: { fr, en } }
  return [
    { url: fr, changeFrequency, priority, alternates },
    { url: en, changeFrequency, priority: Math.max(0.1, priority - 0.1), alternates },
  ]
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages: Entry[] = [
    ...bilingual('/', 'weekly', 1),
    ...bilingual('/a-propos', 'monthly', 0.6),
    ...bilingual('/catalogue', 'daily', 0.9),
    ...bilingual('/services', 'monthly', 0.7),
    ...bilingual('/realisations', 'weekly', 0.7),
    ...bilingual('/devis', 'monthly', 0.5),
    ...bilingual('/etude-de-projet', 'monthly', 0.5),
    ...bilingual('/contact', 'monthly', 0.5),
  ]

  // (les services n'ont pas de page détail : ils ne sont pas listés individuellement)
  const [categories, productsPage, realisations] = await Promise.all([
    getCategories(),
    getProducts({ per_page: 300 }),
    getRealisations(),
  ])

  const categoryPages = categories.flatMap((c) => bilingual(`/catalogue?category_id=${c.id}`, 'weekly', 0.6))
  const productPages = (productsPage?.data ?? []).flatMap((p) => bilingual(`/catalogue/${p.slug}`, 'weekly', 0.7))
  const realisationPages = realisations.flatMap((r) => bilingual(`/realisations/${r.slug}`, 'monthly', 0.5))

  return [...staticPages, ...categoryPages, ...productPages, ...realisationPages]
}
