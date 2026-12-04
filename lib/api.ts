import type {
  Brand,
  Category,
  Paginated,
  ProductDetailResponse,
  ProductListItem,
  Realisation,
  Service,
  Settings,
} from './types'
import {
  DEMO_BRANDS,
  DEMO_PRODUCTS,
  DEMO_REALISATIONS,
  DEMO_SERVICES,
} from './demo-data'
import { CATEGORY_TAXONOMY } from './site'
import { routing } from '@/i18n/routing'

export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? ''
export const API_ROOT = API_URL.replace(/\/api\/?$/, '')

/**
 * Build a public storage URL for an image `path` returned by the API.
 * The API returns relative paths (e.g. "products/AR612FX/photo.jpg").
 */
export function storageUrl(path?: string | null): string | null {
  if (!path) return null
  if (/^https?:\/\//.test(path)) return path
  // Local public assets (e.g. demo data "/images/...") are served as-is.
  if (path.startsWith('/')) return path
  if (!API_ROOT) return `/${path.replace(/^\/+/, '')}`
  return `${API_ROOT}/storage/${path.replace(/^\/+/, '')}`
}

/**
 * Ajoute ?lang=en aux appels API quand le visiteur est en anglais.
 * Le français (langue source) n'ajoute rien : mêmes URL et même cache qu'avant.
 * Le backend renvoie alors les textes traduits (repli sur le français si une
 * traduction n'existe pas encore).
 */
export function withLang(path: string, locale?: string): string {
  if (!locale || locale === routing.defaultLocale) return path
  return `${path}${path.includes('?') ? '&' : '?'}lang=${encodeURIComponent(locale)}`
}

type FetchOptions = {
  revalidate?: number
  tags?: string[]
}

async function apiGet<T>(path: string, options: FetchOptions = {}): Promise<T | null> {
  if (!API_URL) return null
  try {
    const res = await fetch(`${API_URL}${path}`, {
      headers: { Accept: 'application/json' },
      credentials: 'include',
      next: { revalidate: options.revalidate ?? 300, tags: options.tags },
    })
    if (!res.ok) return null
    return (await res.json()) as T
  } catch {
    return null
  }
}

export async function getSettings(): Promise<Settings | null> {
  return apiGet<Settings>('/settings', { revalidate: 3600, tags: ['settings'] })
}

export async function getCategories(locale?: string): Promise<Category[]> {
  const data = await apiGet<Category[]>(withLang('/categories', locale), { tags: ['categories'] })
  return data && data.length > 0 ? data : CATEGORY_TAXONOMY
}

export async function getCategory(slug: string, locale?: string): Promise<Category | null> {
  return apiGet<Category>(withLang(`/categories/${slug}`, locale), { tags: ['categories'] })
}

export async function getBrands(): Promise<Brand[]> {
  const data = await apiGet<Brand[]>('/brands', { tags: ['brands'] })
  return data && data.length > 0 ? data : DEMO_BRANDS
}

export interface ProductQuery {
  q?: string
  category_id?: string | number
  subcategory_id?: string | number
  brand_id?: string | number
  availability?: string
  sort?: string
  per_page?: number
  page?: number
  is_featured?: boolean
}

function buildQuery(params: ProductQuery): string {
  const search = new URLSearchParams()
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      search.set(key, String(value))
    }
  })
  const str = search.toString()
  return str ? `?${str}` : ''
}

export async function getProducts(
  params: ProductQuery = {},
  locale?: string,
): Promise<Paginated<ProductListItem> | null> {
  const live = await apiGet<Paginated<ProductListItem>>(withLang(`/products${buildQuery(params)}`, locale), {
    revalidate: 120,
  })
  if (live) return live
  return demoProducts(params)
}

export async function getProduct(slug: string, locale?: string): Promise<ProductDetailResponse | null> {
  const live = await apiGet<ProductDetailResponse>(withLang(`/products/${slug}`, locale), { revalidate: 120 })
  if (live) return live
  const product = DEMO_PRODUCTS.find((p) => p.slug === slug)
  if (!product) return null
  const similar = DEMO_PRODUCTS.filter(
    (p) => p.category?.id === product.category?.id && p.id !== product.id,
  ).slice(0, 4)
  const grouped: Record<string, NonNullable<typeof product.characteristics>> = {}
  for (const c of product.characteristics ?? []) {
    ;(grouped[c.groupe] ??= []).push(c)
  }
  return { product, grouped_characteristics: grouped, similar_products: similar }
}

/** In-memory filtering/sorting/pagination of demo products (no backend mode). */
function demoProducts(params: ProductQuery): Paginated<ProductListItem> {
  let items = [...DEMO_PRODUCTS]
  if (params.is_featured) items = items.filter((p) => p.is_featured)
  if (params.q) {
    const q = params.q.toLowerCase()
    items = items.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.reference.toLowerCase().includes(q) ||
        (p.brand?.name.toLowerCase().includes(q) ?? false),
    )
  }
  if (params.category_id) items = items.filter((p) => String(p.category?.id) === String(params.category_id))
  if (params.subcategory_id)
    items = items.filter((p) => String(p.subcategory?.id) === String(params.subcategory_id))
  if (params.brand_id) items = items.filter((p) => String(p.brand?.id) === String(params.brand_id))
  if (params.availability) items = items.filter((p) => p.availability === params.availability)

  switch (params.sort) {
    case 'name_asc':
      items.sort((a, b) => a.name.localeCompare(b.name))
      break
    case 'name_desc':
      items.sort((a, b) => b.name.localeCompare(a.name))
      break
    case 'newest':
      items.sort((a, b) => b.id - a.id)
      break
    default:
      break
  }

  const perPage = params.per_page ?? 12
  const total = items.length
  const lastPage = Math.max(1, Math.ceil(total / perPage))
  const page = Math.min(Math.max(1, params.page ?? 1), lastPage)
  const data = items.slice((page - 1) * perPage, page * perPage)
  return {
    data,
    meta: { current_page: page, last_page: lastPage, per_page: perPage, total },
  }
}

export async function getServices(locale?: string): Promise<Service[]> {
  const data = await apiGet<Service[]>(withLang('/services', locale), { tags: ['services'] })
  return data && data.length > 0 ? data : DEMO_SERVICES
}

export async function getService(slug: string, locale?: string): Promise<Service | null> {
  return apiGet<Service>(withLang(`/services/${slug}`, locale), { tags: ['services'] })
}

export async function getRealisations(sector?: string, locale?: string): Promise<Realisation[]> {
  const query = sector && sector !== 'all' ? `?sector=${sector}` : ''
  const data = await apiGet<Realisation[] | { data: Realisation[] }>(withLang(`/realisations${query}`, locale), {
    tags: ['realisations'],
  })
  const list = data ? (Array.isArray(data) ? data : (data.data ?? [])) : []
  const source = list.length > 0 ? list : DEMO_REALISATIONS
  if (sector && sector !== 'all') return source.filter((r) => r.sector === sector)
  return source
}

// ---------------------------------------------------------------------------
// CSRF (Sanctum SPA) — nécessaire avant TOUTE requête POST/PUT/DELETE,
// même vers des routes publiques (contact, devis, étude de projet), car
// `statefulApi()` fait passer toutes les requêtes par la protection CSRF
// de Laravel, indépendamment de l'authentification.
// ---------------------------------------------------------------------------

export function getCookie(name: string): string | null {
  if (typeof document === 'undefined') return null
  const match = document.cookie.match(new RegExp(`(^|; )${name}=([^;]*)`))
  return match ? decodeURIComponent(match[2]) : null
}

export async function ensureCsrfCookie(): Promise<void> {
  await fetch(`${API_ROOT}/sanctum/csrf-cookie`, { credentials: 'include' })
}

// ---------------------------------------------------------------------------
// Mutations (POST) — formulaires publics
// ---------------------------------------------------------------------------

export class ApiError extends Error {
  status: number
  errors?: Record<string, string[]>

  constructor(status: number, payload: any) {
    super(payload?.message ?? 'Une erreur est survenue.')
    this.status = status
    this.errors = payload?.errors
  }
}

async function apiPost<T>(path: string, body: unknown, locale?: string): Promise<T> {
  // Récupère (ou rafraîchit) le cookie CSRF avant chaque envoi.
  await ensureCsrfCookie()

  const isFormData = body instanceof FormData

  const res = await fetch(`${API_URL}${withLang(path, locale)}`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      Accept: 'application/json',
      ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
      'X-XSRF-TOKEN': getCookie('XSRF-TOKEN') ?? '',
    },
    body: isFormData ? body : JSON.stringify(body),
  })

  if (!res.ok) {
    const payload = await res.json().catch(() => null)
    throw new ApiError(res.status, payload)
  }

  return (await res.json()) as T
}

export interface QuoteRequestPayload {
  first_name: string
  last_name: string
  company?: string
  phone: string
  email: string
  city?: string
  comment?: string
  items: { product_id: number; quantity?: number }[]
}

export async function submitQuoteRequest(payload: QuoteRequestPayload, locale?: string) {
  return apiPost('/quote-requests', payload, locale)
}

export interface ProjectStudyRequestPayload {
  name: string
  company?: string
  phone: string
  email: string
  city?: string
  establishment_type?: string
  description: string
  estimated_budget?: string
  desired_deadline?: string
  documents?: File[]
}

export async function submitProjectStudyRequest(payload: ProjectStudyRequestPayload, locale?: string) {
  const formData = new FormData()
  Object.entries(payload).forEach(([key, value]) => {
    if (key === 'documents' || value === undefined || value === null) return
    formData.append(key, String(value))
  })
  payload.documents?.forEach((file) => formData.append('documents[]', file))

  return apiPost('/project-study-requests', formData, locale)
}

export interface ContactMessagePayload {
  name: string
  email: string
  phone?: string
  subject?: string
  message: string
}

export async function submitContactMessage(payload: ContactMessagePayload, locale?: string) {
  return apiPost('/contact-messages', payload, locale)
}

// Normalise la pagination : gère à la fois {data, meta:{...}} et le format
// par défaut de Laravel où les champs sont directement à la racine.
export function paginationMeta(p: any): { current_page: number; last_page: number; per_page: number; total: number } {
  if (p?.meta) return p.meta
  return {
    current_page: p?.current_page ?? 1,
    last_page: p?.last_page ?? 1,
    per_page: p?.per_page ?? (p?.data?.length ?? 0),
    total: p?.total ?? (p?.data?.length ?? 0),
  }
}