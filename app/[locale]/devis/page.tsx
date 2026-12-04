import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import type { Locale } from '@/i18n/routing'
import { HeroSection } from '@/components/sections/hero-section'
import { DevisForm } from '@/components/quote/devis-form'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale: locale as Locale, namespace: 'QuotePage' })
  return { title: t('metaTitle'), description: t('metaDescription') }
}

export default async function DevisPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)

  const t = await getTranslations('QuotePage')
  const tCommon = await getTranslations('Common')

  return (
    <>
      <HeroSection
        priority
        size="sm"
        image="/images/showroom.jpg"
        imageAlt={t('heroAlt')}
        eyebrow={t('eyebrow')}
        title={t('title')}
        subtitle={t('subtitle')}
        breadcrumbs={[{ label: tCommon('home'), href: '/' }, { label: t('breadcrumb') }]}
      />
      <section className="bg-background py-12 md:py-16">
        <div className="container-ameg">
          <DevisForm />
        </div>
      </section>
    </>
  )
}
