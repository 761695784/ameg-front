import Image from 'next/image'
import { Mail, Phone } from 'lucide-react'
import { getLocale, getTranslations } from 'next-intl/server'
import { getCategories, getSettings } from '@/lib/api'
import { CATEGORY_TAXONOMY, resolveSettings, whatsappLink } from '@/lib/site'
import { HeaderClient } from './header-client'
import { LanguageSwitcher } from './language-switcher'

// Coordonnées AMEG International — fixes, ne dépendent pas de l'API.
const AMEG_CONTACT = {
  phone: '+221 33 824 77 63 / +221 77 646 43 41',
  email: 'info@ameginternational.com',
}

export async function Header() {
  const locale = await getLocale()
  const t = await getTranslations('Header')
  const [liveCategories, settingsRaw] = await Promise.all([getCategories(locale), getSettings()])
  const categories = liveCategories.length > 0 ? liveCategories : CATEGORY_TAXONOMY
  const settings = resolveSettings(settingsRaw)

  // whatsapp_number reste piloté par l'API (peut changer depuis l'admin plus tard).
  const wa = whatsappLink(settings.whatsapp_number, t('whatsappMessage'))

  return (
    <header className="sticky top-0 z-40 w-full">
      <div className="hidden bg-navy text-navy-foreground md:block">
        <div className="container-ameg flex h-9 items-center justify-between text-xs">
          <div className="flex items-center gap-5">
            <a href={`tel:${AMEG_CONTACT.phone.replace(/\s+/g, '')}`} className="inline-flex items-center gap-1.5 hover:text-turquoise">
              <Phone className="size-3.5" /> {AMEG_CONTACT.phone}
            </a>
            <a
              href={`mailto:${AMEG_CONTACT.email}`}
              className="inline-flex items-center gap-1.5 hover:text-turquoise"
            >
              <Mail className="size-3.5" /> {AMEG_CONTACT.email}
            </a>
          </div>
          <div className="flex items-center gap-5">
            <p className="hidden text-white/70 lg:block">{t('tagline')}</p>
            <LanguageSwitcher variant="bar" />
          </div>
        </div>
      </div>

      <HeaderClient categories={categories} whatsappUrl={wa} logo={
        <Image
          src="/images/ameg-logo.png"
          alt="AMEG International"
          width={168}
          height={44}
          priority
          className="h-9 w-auto md:h-10"
        />
      } />
    </header>
  )
}
