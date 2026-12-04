import type { Metadata } from 'next'
import { Mail, MapPin, Phone, Clock, MessageCircle } from 'lucide-react'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import type { Locale } from '@/i18n/routing'
import { HeroSection } from '@/components/sections/hero-section'
import { LeadForm } from '@/components/forms/lead-form'
import { Button } from '@/components/ui/button'
import { getSettings } from '@/lib/api'
import { resolveSettings, whatsappLink } from '@/lib/site'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale: locale as Locale, namespace: 'Contact' })
  return { title: t('metaTitle'), description: t('metaDescription') }
}

// Coordonnées AMEG International — fixes, ne dépendent pas de l'API.
const AMEG_CONTACT = {
  phone: '33 824 77 63 / 77 646 43 41',
  email: 'info@ameginternational.com',
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)

  const t = await getTranslations('Contact')
  const tCommon = await getTranslations('Common')
  const tFooter = await getTranslations('Footer')

  // getSettings() reste utilisé uniquement pour whatsapp_number (peut changer depuis l'admin).
  const settings = resolveSettings(await getSettings())

  const infos = [
    { icon: Phone, label: t('phone'), value: AMEG_CONTACT.phone, href: `tel:${AMEG_CONTACT.phone.replace(/\s/g, '')}` },
    { icon: Mail, label: t('email'), value: AMEG_CONTACT.email, href: `mailto:${AMEG_CONTACT.email}` },
    { icon: MapPin, label: t('address'), value: tFooter('address') },
    { icon: Clock, label: t('hours'), value: t('hoursValue') },
  ]

  return (
    <>
      <HeroSection
        priority
        size="sm"
        image="/images/bar-1.jpg"
        imageAlt={t('heroAlt')}
        eyebrow={t('eyebrow')}
        title={t('title')}
        subtitle={t('subtitle')}
        breadcrumbs={[{ label: tCommon('home'), href: '/' }, { label: t('metaTitle') }]}
      />

      <section className="bg-background py-12 md:py-16">
        <div className="container-ameg grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="font-heading text-2xl font-bold text-navy">{t('detailsTitle')}</h2>
            <p className="mt-3 text-muted-foreground">{t('detailsText')}</p>
            <ul className="mt-8 space-y-5">
              {infos.map((info) => (
                <li key={info.label} className="flex items-start gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-navy/5 text-navy">
                    <info.icon className="size-5" />
                  </span>
                  <div>
                    <span className="text-sm font-medium text-muted-foreground">{info.label}</span>
                    {info.href ? (
                      <a href={info.href} className="block font-semibold text-navy hover:text-turquoise">
                        {info.value}
                      </a>
                    ) : (
                      <span className="block font-semibold text-navy">{info.value}</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <Button
              variant="turquoise"
              size="lg2"
              className="mt-8"
              render={
                <a
                  href={whatsappLink(settings.whatsapp_number, t('whatsappMessage'))}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              <MessageCircle className="size-4" /> {t('whatsappCta')}
            </Button>
          </div>

          <LeadForm variant="contact" />
        </div>
      </section>
    </>
  )
}
