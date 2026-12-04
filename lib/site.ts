import type { Availability, Category, Settings } from './types'

/** Couleurs des badges de disponibilité. Les libellés sont dans messages/*.json (clé « Availability »). */
export const AVAILABILITY_CLASSES: Record<Availability, string> = {
  en_stock: 'bg-turquoise/15 text-turquoise',
  sur_commande: 'bg-orange/15 text-orange',
  rupture: 'bg-destructive/10 text-destructive',
}

/** Sensible defaults used only when the backend `/settings` endpoint is unreachable. */
export const DEFAULT_SETTINGS: Required<
  Pick<Settings, 'whatsapp_number' | 'contact_email' | 'contact_phone' | 'address'>
> &
  Settings = {
  whatsapp_number: '221711023889',
  contact_email: 'contact@ameginternational.com',
  contact_phone: '33 824 77 63 / 77 646 43 41',
  address: 'Dakar, POINT E Rue P-170, Sénégal',
  facebook_url: 'https://facebook.com',
  instagram_url: 'https://instagram.com',
  linkedin_url: 'https://linkedin.com',
}

export function resolveSettings(settings: Settings | null): Settings {
  return { ...DEFAULT_SETTINGS, ...(settings ?? {}) }
}

/** Format an FCFA price that may arrive as a raw number or a spaced string. */
export function formatPrice(price?: string | number | null): string | null {
  if (price === null || price === undefined || price === '') return null
  const numeric = Number(String(price).replace(/[^0-9.]/g, ''))
  if (!Number.isFinite(numeric) || numeric <= 0) return null
  return `${numeric.toLocaleString('fr-FR')} FCFA`
}

export function whatsappLink(number: string | undefined, text: string): string {
  const clean = (number ?? DEFAULT_SETTINGS.whatsapp_number).replace(/[^0-9]/g, '')
  return `https://wa.me/${clean}?text=${encodeURIComponent(text)}`
}

/**
 * The 16 official catalogue categories. Used as a navigation taxonomy fallback
 * for the mega-menu / category grid when the live `/categories` endpoint has
 * not yet responded. Live data from the API always takes precedence.
 */
export const CATEGORY_TAXONOMY: Category[] = [
  {
    id: 1,
    name: 'Cuisson professionnelle',
    slug: 'cuisson-professionnelle',
    subcategories: [
      { id: 101, name: 'Fourneaux & pianos', slug: 'fourneaux-pianos' },
      { id: 102, name: 'Fours mixtes', slug: 'fours-mixtes' },
      { id: 103, name: 'Friteuses', slug: 'friteuses' },
      { id: 104, name: 'Grills & plaques', slug: 'grills-plaques' },
    ],
  },
  {
    id: 2,
    name: 'Froid professionnel',
    slug: 'froid-professionnel',
    subcategories: [
      { id: 201, name: 'Armoires réfrigérées', slug: 'armoires-refrigerees' },
      { id: 202, name: 'Tables réfrigérées', slug: 'tables-refrigerees' },
      { id: 203, name: 'Vitrines réfrigérées', slug: 'vitrines-refrigerees' },
      { id: 204, name: 'Congélateurs', slug: 'congelateurs' },
    ],
  },
  {
    id: 3,
    name: 'Chambres froides',
    slug: 'chambres-froides',
    subcategories: [
      { id: 301, name: 'Chambres froides positives', slug: 'chambres-positives' },
      { id: 302, name: 'Chambres froides négatives', slug: 'chambres-negatives' },
      { id: 303, name: 'Groupes frigorifiques', slug: 'groupes-frigorifiques' },
    ],
  },
  {
    id: 4,
    name: 'Préparation dynamique',
    slug: 'preparation-dynamique',
    subcategories: [
      { id: 401, name: 'Batteurs & mélangeurs', slug: 'batteurs-melangeurs' },
      { id: 402, name: 'Trancheurs', slug: 'trancheurs' },
      { id: 403, name: 'Robots coupe', slug: 'robots-coupe' },
    ],
  },
  {
    id: 5,
    name: 'Boulangerie & Pâtisserie',
    slug: 'boulangerie-patisserie',
    subcategories: [
      { id: 501, name: 'Fours à sole', slug: 'fours-a-sole' },
      { id: 502, name: 'Pétrins', slug: 'petrins' },
      { id: 503, name: 'Chambres de pousse', slug: 'chambres-de-pousse' },
      { id: 504, name: 'Diviseuses', slug: 'diviseuses' },
    ],
  },
  {
    id: 6,
    name: 'Laverie & Hygiène',
    slug: 'laverie-hygiene',
    subcategories: [
      { id: 601, name: 'Lave-vaisselle', slug: 'lave-vaisselle' },
      { id: 602, name: 'Lave-verres', slug: 'lave-verres' },
      { id: 603, name: 'Plonges & éviers', slug: 'plonges-eviers' },
    ],
  },
  {
    id: 7,
    name: 'Mobilier inox',
    slug: 'mobilier-inox',
    subcategories: [
      { id: 701, name: 'Tables de travail', slug: 'tables-de-travail' },
      { id: 702, name: 'Étagères', slug: 'etageres' },
      { id: 703, name: 'Armoires inox', slug: 'armoires-inox' },
    ],
  },
  {
    id: 8,
    name: 'Ventilation & Extraction',
    slug: 'ventilation-extraction',
    subcategories: [
      { id: 801, name: 'Hottes', slug: 'hottes' },
      { id: 802, name: 'Filtres & moteurs', slug: 'filtres-moteurs' },
    ],
  },
  {
    id: 9,
    name: 'Snacking & Fast-food',
    slug: 'snacking-fast-food',
    subcategories: [
      { id: 901, name: 'Paninis & toasters', slug: 'paninis-toasters' },
      { id: 902, name: 'Grills à viande', slug: 'grills-viande' },
      { id: 903, name: 'Réchauds', slug: 'rechauds' },
    ],
  },
  {
    id: 10,
    name: 'Bar & Café',
    slug: 'bar-cafe',
    subcategories: [
      { id: 1001, name: 'Machines à café', slug: 'machines-a-cafe' },
      { id: 1002, name: 'Réfrigération de bar', slug: 'refrigeration-bar' },
      { id: 1003, name: 'Blenders', slug: 'blenders' },
    ],
  },
  {
    id: 11,
    name: 'Buffet & Distribution',
    slug: 'buffet-distribution',
    subcategories: [
      { id: 1101, name: 'Bains-marie', slug: 'bains-marie' },
      { id: 1102, name: 'Vitrines chaudes', slug: 'vitrines-chaudes' },
      { id: 1103, name: 'Chariots', slug: 'chariots' },
    ],
  },
  {
    id: 12,
    name: 'Machines à glace',
    slug: 'machines-a-glace',
    subcategories: [
      { id: 1201, name: 'Machines à glaçons', slug: 'machines-a-glacons' },
      { id: 1202, name: 'Turbines à glace', slug: 'turbines-a-glace' },
    ],
  },
  {
    id: 13,
    name: 'Blanchisserie',
    slug: 'blanchisserie',
    subcategories: [
      { id: 1301, name: 'Lave-linge', slug: 'lave-linge' },
      { id: 1302, name: 'Sèche-linge', slug: 'seche-linge' },
      { id: 1303, name: 'Repassage', slug: 'repassage' },
    ],
  },
  {
    id: 14,
    name: 'Petit équipement',
    slug: 'petit-equipement',
    subcategories: [
      { id: 1401, name: 'Batterie de cuisine', slug: 'batterie-de-cuisine' },
      { id: 1402, name: 'Coutellerie', slug: 'coutellerie' },
    ],
  },
  {
    id: 15,
    name: 'Vaisselle & Arts de la table',
    slug: 'vaisselle-arts-de-la-table',
    subcategories: [
      { id: 1501, name: 'Assiettes & plats', slug: 'assiettes-plats' },
      { id: 1502, name: 'Verrerie', slug: 'verrerie' },
    ],
  },
  {
    id: 16,
    name: "Équipement d'hôtel",
    slug: 'equipement-hotel',
    subcategories: [
      { id: 1601, name: 'Minibars', slug: 'minibars' },
      { id: 1602, name: 'Chariots de service', slug: 'chariots-de-service' },
    ],
  },
]

// ---------------------------------------------------------------------------
// Les textes affichés (libellés, descriptions, témoignages...) sont dans
// messages/fr.json et messages/en.json. Ici on ne garde que la structure.
// ---------------------------------------------------------------------------

/** Secteurs des réalisations (valeurs de l'API). Libellés : messages → « Sectors ». */
export const SECTOR_VALUES = [
  'all',
  'hotels',
  'restaurants',
  'fast_foods',
  'boulangeries',
  'patisseries',
  'collectivites',
] as const

export type SectorValue = (typeof SECTOR_VALUES)[number]

export function isSectorValue(value: unknown): value is SectorValue {
  return typeof value === 'string' && (SECTOR_VALUES as readonly string[]).includes(value)
}

/** Liens du menu principal. Libellés : messages → « Nav ». */
export const NAV_LINKS = [
  { href: '/catalogue', key: 'catalogue' },
  { href: '/services', key: 'services' },
  { href: '/realisations', key: 'realisations' },
  { href: '/a-propos', key: 'about' },
  { href: '/contact', key: 'contact' },
] as const

/** Chiffres clés. Libellés : messages → « Stats ». */
export const HOME_STATS = [
  { value: 10, suffix: '+', key: 'years' },
  { value: 100, suffix: '+', key: 'projects' },
  { value: 50, suffix: '+', key: 'brands' },
  { value: 6, suffix: '', key: 'countries' },
] as const

export const PARTNERS = [
  'Rational',
  'Unox',
  'Electrolux',
  'Hobart',
  'Bongard',
  'Fagor',
  'Robot Coupe',
  'Winterhalter',
]

/** Témoignages. Contenu : messages → « Testimonials.items ». */
export const TESTIMONIAL_KEYS = ['t1', 't2', 't3'] as const

/** Cartes « Secteurs d'activité » de l'accueil. Textes : messages → « SectorCards ». */
export const SECTOR_CARDS = [
  { key: 'hotels', image: '/images/cuisine-2.jpg' },
  { key: 'restaurants', image: '/images/cuisine-1.jpg' },
  { key: 'fast_foods', image: '/images/fours.jpg' },
  { key: 'boulangeries', image: '/images/hero-accueil-1.jpg' },
  { key: 'collectivites', image: '/images/labo.jpg' },
  { key: 'bars', image: '/images/bar-1.jpg' },
] as const

export const CATEGORY_IMAGES: Record<string, string> = {
  'equipements-de-cuisson': '/images/categories/equipements-de-cuisson.jpg',
  'equipements-frigorifiques': '/images/categories/equipements-frigorifiques.jpg',
  'preparation-alimentaire': '/images/categories/preparation-alimentaire.jpg',
  'boulangerie': '/images/categories/boulangerie.jpg',
  'patisserie': '/images/categories/patisserie.jpg',
  'bar': '/images/categories/bar.jpg',
  'vaisselle-art-de-la-table': '/images/categories/vaisselle-art-de-la-table.jpg',
  'mobilier-inox': '/images/categories/mobilier-inox.jpeg',
  'laverie': '/images/categories/laverie.jpg',
  'hygiene-entretien': '/images/categories/hygiene-entretien.jpg',
  'equipements-hoteliers': '/images/categories/equipements-hoteliers.jpg',
  'chambres-froides': '/images/categories/chambres-froides.jpg',
  'petit-materiel': '/images/categories/petit-materiel.jpg',
  'accessoires': '/images/categories/accessoires.jpg',
  'consommables': '/images/categories/consommables.jpg',
  'blanchisserie': '/images/categories/blanchisserie.jpg',
}
