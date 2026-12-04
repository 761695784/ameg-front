import { BadgeCheck, ClipboardCheck, Coins, Truck, Users, Wrench } from 'lucide-react'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import type { Locale } from '@/i18n/routing'
import { Button } from '@/components/ui/button'
import { Link } from '@/i18n/navigation'
import { HomeHero } from '@/components/home/home-hero'
import { StatsSection } from '@/components/sections/stats-section'
import { CategoriesShowcase } from '@/components/home/categories-showcase'
import { FeaturedProducts } from '@/components/home/featured-products'
import { FeaturesSection } from '@/components/sections/features-section'
import { SectorsSection } from '@/components/home/sectors-section'
import { ContentSection } from '@/components/sections/content-section'
import { TestimonialsSection } from '@/components/sections/testimonials-section'
import { CTASection } from '@/components/sections/cta-section'
import { HOME_STATS, TESTIMONIAL_KEYS } from '@/lib/site'

// Icônes des arguments « Pourquoi AMEG » — textes : messages → Home.whyUs.items
const WHY_US = [
  { key: 'study', icon: ClipboardCheck },
  { key: 'delivery', icon: Truck },
  { key: 'maintenance', icon: Wrench },
  { key: 'brands', icon: BadgeCheck },
  { key: 'advice', icon: Users },
  { key: 'value', icon: Coins },
] as const

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale as Locale)

  const t = await getTranslations('Home')
  const tStats = await getTranslations('Stats')
  const tTestimonials = await getTranslations('Testimonials')

  const stats = HOME_STATS.map((s) => ({ value: s.value, suffix: s.suffix, label: tStats(s.key) }))
  const testimonials = TESTIMONIAL_KEYS.map((key) => ({
    quote: tTestimonials(`items.${key}.quote`),
    author: tTestimonials(`items.${key}.author`),
    role: tTestimonials(`items.${key}.role`),
  }))
  const features = WHY_US.map((f) => ({
    icon: f.icon,
    title: t(`whyUs.items.${f.key}.title`),
    description: t(`whyUs.items.${f.key}.description`),
  }))

  return (
    <>
      <HomeHero />
      <StatsSection stats={stats} />
      <CategoriesShowcase />
      <FeaturedProducts />
      <FeaturesSection
        eyebrow={t('whyUs.eyebrow')}
        title={t('whyUs.title')}
        description={t('whyUs.description')}
        features={features}
      />
      <SectorsSection />
      <ContentSection
        eyebrow={t('showroom.eyebrow')}
        title={t('showroom.title')}
        image="/images/Gallery.jpg"
        imageAlt={t('showroom.imageAlt')}
        actions={
          <Button variant="cta" size="lg2" render={<Link href="/contact" />}>
            {t('showroom.cta')}
          </Button>
        }
      >
        <p>{t('showroom.p1')}</p>
        <p>{t('showroom.p2')}</p>
      </ContentSection>
      {/* <PartnersSection brands={await getBrands()} /> */}
      <TestimonialsSection
        testimonials={testimonials}
        // partners={[
        //   { name: 'Hôtel Terrou-Bi', logo: '/images/terrou-bi.jpg' },
        //   { name: 'Hôtel King Fadh Palace', logo: '/images/king-fadh.jpg' },
        //   { name: 'Hôtel Radisson Blu', logo: '/images/radisson-hotel.png' },
        //   { name: 'Noom Hôtel', logo: '/images/noom.jpg' },
        // ]}
      />
      <CTASection />
    </>
  )
}
