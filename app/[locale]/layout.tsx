import type { ReactNode } from 'react'
import type { Metadata, Viewport } from 'next'
import { notFound } from 'next/navigation'
import { Analytics } from '@vercel/analytics/next'
import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { routing, type Locale } from '@/i18n/routing'
import { inter, manrope } from '../fonts'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { WhatsAppFloatingButton } from '@/components/layout/whatsapp-floating-button'
import { QuoteCartProvider } from '@/components/quote/quote-cart-provider'
import { Toaster } from '@/components/ui/sonner'

const SITE_URL = 'https://www.ameginternational.com'

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale: locale as Locale, namespace: 'Metadata' })

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t('defaultTitle'),
      template: '%s | AMEG International',
    },
    description: t('description'),
    generator: 'v0.app',
    // Les balises hreflang (FR/EN) de chaque page sont ajoutées par proxy.ts (en-tête Link).
    openGraph: {
      type: 'website',
      locale: locale === 'en' ? 'en_GB' : 'fr_FR',
      alternateLocale: locale === 'en' ? ['fr_FR'] : ['en_GB'],
      siteName: 'AMEG International',
      title: t('defaultTitle'),
      description: t('ogDescription'),
    },
    twitter: {
      card: 'summary_large_image',
      title: 'AMEG International',
      description: t('twitterDescription'),
    },
  }
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#0f2d52',
  width: 'device-width',
  initialScale: 1,
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()

  // Permet le rendu statique des pages dans les deux langues
  setRequestLocale(locale as Locale)

  return (
    <html lang={locale} className={`${inter.variable} ${manrope.variable} bg-background`}>
      <body>
        <NextIntlClientProvider>
          <QuoteCartProvider>
            <Header />
            <main className="min-h-screen">{children}</main>
            <Footer />
            <WhatsAppFloatingButton />
          </QuoteCartProvider>
          <Toaster position="top-center" />
        </NextIntlClientProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
