import type { Metadata } from 'next'
import { Suspense } from 'react'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import type { Locale } from '@/i18n/routing'
import { HeroSection } from '@/components/sections/hero-section'
import { SectorTabs } from '@/components/realisations/sector-tabs'
import { RealisationCard } from '@/components/realisations/realisation-card'
import { CTASection } from '@/components/sections/cta-section'
import { getRealisations } from '@/lib/api'

type Props = {
  params: Promise<{ locale: string }>
  searchParams: Promise<{ sector?: string }>
}

export async function generateMetadata({ params }: Pick<Props, 'params'>): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale: locale as Locale, namespace: 'Realisations' })
  return { title: t('metaTitle'), description: t('metaDescription') }
}

export default async function RealisationsPage({ params, searchParams }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)
  const { sector } = await searchParams
  const realisations = await getRealisations(sector, locale)

  const t = await getTranslations('Realisations')
  const tCommon = await getTranslations('Common')

  return (
    <>
      <HeroSection
        priority
        size="sm"
        image="/images/cuisine-2.jpg"
        imageAlt={t('heroAlt')}
        eyebrow={t('eyebrow')}
        title={t('title')}
        subtitle={t('subtitle')}
        breadcrumbs={[{ label: tCommon('home'), href: '/' }, { label: t('metaTitle') }]}
      />

      <section className="bg-background py-12 md:py-16">
        <div className="container-ameg">
          <Suspense fallback={null}>
            <SectorTabs />
          </Suspense>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {realisations.map((realisation) => (
              <RealisationCard key={realisation.id} realisation={realisation} />
            ))}
          </div>

          {realisations.length === 0 && (
            <p className="py-20 text-center text-muted-foreground">{t('empty')}</p>
          )}
        </div>
      </section>

      <CTASection title={t('ctaTitle')} description={t('ctaDescription')} />
    </>
  )
}
