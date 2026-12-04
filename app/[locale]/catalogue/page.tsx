import type { Metadata } from 'next'
import { Suspense } from 'react'
import { PackageSearch } from 'lucide-react'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import type { Locale } from '@/i18n/routing'
import { HeroSection } from '@/components/sections/hero-section'
import { CatalogueFilters } from '@/components/catalogue/catalogue-filters'
import { CataloguePagination } from '@/components/catalogue/catalogue-pagination'
import { ProductCard } from '@/components/catalogue/product-card'
import { getBrands, getCategories, getProducts, paginationMeta } from '@/lib/api'
import { CATEGORY_TAXONOMY } from '@/lib/site'

type Props = {
  params: Promise<{ locale: string }>
  searchParams: Promise<Record<string, string | undefined>>
}

export async function generateMetadata({ params }: Pick<Props, 'params'>): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale: locale as Locale, namespace: 'Catalogue' })
  return { title: t('metaTitle'), description: t('metaDescription') }
}

const PER_PAGE = 12

export default async function CataloguePage({ params, searchParams }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)
  const query = await searchParams
  const page = Number(query.page ?? 1)

  const t = await getTranslations('Catalogue')
  const tCommon = await getTranslations('Common')

  const [liveCategories, brands, result] = await Promise.all([
    getCategories(locale),
    getBrands(),
    getProducts(
      {
        q: query.q,
        category_id: query.category_id,
        subcategory_id: query.subcategory_id,
        brand_id: query.brand_id,
        availability: query.availability,
        sort: query.sort,
        page,
        per_page: PER_PAGE,
      },
      locale,
    ),
  ])

  const categories = liveCategories.length > 0 ? liveCategories : CATEGORY_TAXONOMY
  const products = result?.data ?? []
  const meta = result ? paginationMeta(result) : null

  const activeCategory = query.category_id
    ? categories.find((c) => String(c.id) === query.category_id)
    : undefined

  return (
    <>
      <HeroSection
        priority
        size="sm"
        image="/images/hero-catalogue.jpg"
        imageAlt={t('heroAlt')}
        eyebrow={tCommon('catalogue')}
        title={activeCategory ? activeCategory.name : t('allTitle')}
        subtitle={query.q ? t('resultsFor', { query: query.q }) : t('subtitle')}
        breadcrumbs={[
          { label: tCommon('home'), href: '/' },
          { label: tCommon('catalogue'), href: activeCategory ? '/catalogue' : undefined },
          ...(activeCategory ? [{ label: activeCategory.name }] : []),
        ]}
      />

      <section className="bg-background py-12 md:py-16">
        <div className="container-ameg grid gap-8 lg:grid-cols-[280px_1fr]">
          <Suspense fallback={null}>
            <CatalogueFilters categories={categories} brands={brands} />
          </Suspense>

          <div>
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                {meta ? (
                  <>
                    <span className="font-semibold text-navy">{meta.total}</span>{' '}
                    {t('productUnit', { count: meta.total })}
                  </>
                ) : (
                  t('loading')
                )}
              </p>
            </div>

            {products.length > 0 ? (
              <>
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
                {meta && (
                  <Suspense fallback={null}>
                    <CataloguePagination currentPage={meta.current_page} lastPage={meta.last_page} />
                  </Suspense>
                )}
              </>
            ) : (
              <EmptyState
                title={result !== null ? t('emptyTitle') : t('offlineTitle')}
                text={result !== null ? t('emptyText') : t('offlineText')}
              />
            )}
          </div>
        </div>
      </section>
    </>
  )
}

function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card py-20 text-center">
      <div className="flex size-14 items-center justify-center rounded-full bg-muted text-muted-foreground">
        <PackageSearch className="size-7" />
      </div>
      <h2 className="mt-5 font-heading text-lg font-bold text-navy">{title}</h2>
      <p className="mt-2 max-w-sm text-sm text-muted-foreground">{text}</p>
    </div>
  )
}
