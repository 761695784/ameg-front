import type { Metadata } from 'next'
import { Award, HeartHandshake, ShieldCheck, Target } from 'lucide-react'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import type { Locale } from '@/i18n/routing'
import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'
import { HeroSection } from '@/components/sections/hero-section'
import { StatsSection } from '@/components/sections/stats-section'
import { ContentSection } from '@/components/sections/content-section'
import { FeaturesSection } from '@/components/sections/features-section'
import { TimelineSection } from '@/components/sections/timeline-section'
import { TeamSection } from '@/components/sections/team-section'
import { CTASection } from '@/components/sections/cta-section'
import { HOME_STATS } from '@/lib/site'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale: locale as Locale, namespace: 'About' })
  return { title: t('metaTitle'), description: t('metaDescription') }
}

// Textes : messages → About.*
const VALUES = [
  { key: 'reliability', icon: ShieldCheck },
  { key: 'proximity', icon: HeartHandshake },
  { key: 'excellence', icon: Award },
  { key: 'custom', icon: Target },
] as const
const MILESTONES = ['m1', 'm2', 'm3', 'm4'] as const
const TEAM = ['management', 'design', 'sales', 'technical'] as const
const BULLETS = ['b1', 'b2', 'b3', 'b4'] as const

export default async function AProposPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)

  const t = await getTranslations('About')
  const tCommon = await getTranslations('Common')
  const tStats = await getTranslations('Stats')

  return (
    <>
      <HeroSection
        priority
        image="/images/hero-catalogue.jpg"
        imageAlt={t('heroAlt')}
        eyebrow={t('eyebrow')}
        title={t('title')}
        subtitle={t('subtitle')}
        breadcrumbs={[{ label: tCommon('home'), href: '/' }, { label: t('metaTitle') }]}
      />

      <StatsSection
        stats={HOME_STATS.map((s) => ({ value: s.value, suffix: s.suffix, label: tStats(s.key) }))}
        variant="light"
      />

      <ContentSection
        eyebrow={t('mission.eyebrow')}
        title={t('mission.title')}
        image="/images/cuisine-1.jpg"
        imageAlt={t('mission.imageAlt')}
        bullets={BULLETS.map((b) => t(`mission.bullets.${b}`))}
        actions={
          <Button variant="cta" size="lg2" render={<Link href="/services" />}>
            {t('mission.cta')}
          </Button>
        }
      >
        <p>{t('mission.p1')}</p>
        <p>{t('mission.p2')}</p>
      </ContentSection>

      <FeaturesSection
        eyebrow={t('values.eyebrow')}
        title={t('values.title')}
        features={VALUES.map((v) => ({
          icon: v.icon,
          title: t(`values.items.${v.key}.title`),
          description: t(`values.items.${v.key}.description`),
        }))}
        columns={2}
      />

      <TimelineSection
        eyebrow={t('milestones.eyebrow')}
        title={t('milestones.title')}
        steps={MILESTONES.map((m) => ({
          title: t(`milestones.items.${m}.title`),
          description: t(`milestones.items.${m}.description`),
        }))}
      />

      <TeamSection
        members={TEAM.map((m) => ({
          name: t(`team.${m}.name`),
          role: t(`team.${m}.role`),
          description: t(`team.${m}.description`),
        }))}
      />

      <CTASection />
    </>
  )
}
