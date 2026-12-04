import type { Metadata } from 'next'
import { ClipboardCheck, PencilRuler, Truck, Wrench } from 'lucide-react'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import type { Locale } from '@/i18n/routing'
import { HeroSection } from '@/components/sections/hero-section'
import { LeadForm } from '@/components/forms/lead-form'
import { SectionHeading } from '@/components/sections/section-heading'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale: locale as Locale, namespace: 'Study' })
  return { title: t('metaTitle'), description: t('metaDescription') }
}

// Textes : messages → Study.steps
const STEPS = [
  { key: 'analysis', icon: ClipboardCheck },
  { key: 'design', icon: PencilRuler },
  { key: 'quote', icon: Truck },
  { key: 'followup', icon: Wrench },
] as const

export default async function EtudeProjetPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)

  const t = await getTranslations('Study')
  const tCommon = await getTranslations('Common')

  return (
    <>
      <HeroSection
        priority
        size="sm"
        image="/images/installation.jpg"
        imageAlt={t('heroAlt')}
        eyebrow={t('eyebrow')}
        title={t('title')}
        subtitle={t('subtitle')}
        breadcrumbs={[{ label: tCommon('home'), href: '/' }, { label: t('breadcrumb') }]}
      />

      <section className="bg-muted/40 py-14 md:py-20">
        <div className="container-ameg">
          <SectionHeading eyebrow={t('methodEyebrow')} title={t('methodTitle')} align="center" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, i) => (
              <div key={step.key} className="relative rounded-2xl border border-border bg-card p-6">
                <span className="font-heading text-4xl font-bold text-navy/10">0{i + 1}</span>
                <span className="mt-2 flex size-11 items-center justify-center rounded-xl bg-turquoise/10 text-turquoise">
                  <step.icon className="size-5" />
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold text-navy">{t(`steps.${step.key}.title`)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(`steps.${step.key}.text`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-14 md:py-20">
        <div className="container-ameg max-w-3xl">
          <SectionHeading
            eyebrow={t('startEyebrow')}
            title={t('startTitle')}
            description={t('startDescription')}
            align="center"
          />
          <div className="mt-10">
            <LeadForm variant="etude" successTitle={t('successTitle')} successMessage={t('successMessage')} />
          </div>
        </div>
      </section>
    </>
  )
}
