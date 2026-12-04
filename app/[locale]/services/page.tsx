import type { Metadata } from 'next'
import {
  ClipboardList,
  Truck,
  Wrench,
  LifeBuoy,
  PencilRuler,
  GraduationCap,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import type { Locale } from '@/i18n/routing'
import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'
import { HeroSection } from '@/components/sections/hero-section'
import { TimelineSection } from '@/components/sections/timeline-section'
import { FAQSection } from '@/components/sections/faq-section'
import { CTASection } from '@/components/sections/cta-section'
import { Reveal } from '@/components/ui/reveal'
import { SectionHeading } from '@/components/sections/section-heading'
import { getServices } from '@/lib/api'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale: locale as Locale, namespace: 'Services' })
  return { title: t('metaTitle'), description: t('metaDescription') }
}

const ICONS: Record<string, LucideIcon> = {
  etude: PencilRuler,
  conception: ClipboardList,
  livraison: Truck,
  installation: Wrench,
  maintenance: LifeBuoy,
  formation: GraduationCap,
}

// Textes : messages → Services.*
const FALLBACK_KEYS = ['etude', 'conception', 'livraison', 'installation', 'maintenance', 'formation'] as const
const PROCESS_KEYS = ['contact', 'study', 'order', 'install', 'followup'] as const
const FAQ_KEYS = ['region', 'maintenance', 'financing', 'warranty'] as const

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)

  const t = await getTranslations('Services')
  const tCommon = await getTranslations('Common')

  // Services de l'API (déjà traduits côté backend avec ?lang=en), sinon liste par défaut.
  const live = await getServices(locale)
  const services =
    live.length > 0
      ? live.map((s) => ({ key: s.icon ?? '', title: s.title, description: s.short_description ?? s.description ?? '' }))
      : FALLBACK_KEYS.map((key) => ({
          key,
          title: t(`fallback.${key}.title`),
          description: t(`fallback.${key}.description`),
        }))

  return (
    <>
      <HeroSection
        priority
        image="/images/installation.jpg"
        imageAlt={t('heroAlt')}
        eyebrow={t('eyebrow')}
        title={t('title')}
        subtitle={t('subtitle')}
        breadcrumbs={[{ label: tCommon('home'), href: '/' }, { label: t('eyebrow') }]}
        actions={
          <Button variant="cta" size="xl" render={<Link href="/devis" />}>
            {tCommon('requestQuote')}
          </Button>
        }
      />

      <section className="bg-background py-16 md:py-24">
        <div className="container-ameg">
          <SectionHeading
            eyebrow={t('whatEyebrow')}
            title={t('whatTitle')}
            description={t('whatDescription')}
            className="mb-12"
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => {
              const Icon = ICONS[service.key] ?? Wrench
              return (
                <Reveal key={`${service.title}-${i}`} delay={i * 0.06}>
                  <div className="group flex h-full flex-col rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <div className="flex size-12 items-center justify-center rounded-xl bg-navy text-white transition-colors group-hover:bg-orange">
                      <Icon className="size-6" />
                    </div>
                    <h3 className="mt-5 font-heading text-lg font-bold text-navy">{service.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <TimelineSection
        eyebrow={t('process.eyebrow')}
        title={t('process.title')}
        description={t('process.description')}
        steps={PROCESS_KEYS.map((key) => ({
          title: t(`process.steps.${key}.title`),
          description: t(`process.steps.${key}.description`),
        }))}
      />

      <FAQSection
        items={FAQ_KEYS.map((key) => ({
          question: t(`faq.${key}.question`),
          answer: t(`faq.${key}.answer`),
        }))}
      />

      <CTASection />
    </>
  )
}
