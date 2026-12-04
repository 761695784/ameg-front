import createNextIntlPlugin from 'next-intl/plugin'

// Branche next-intl sur ./i18n/request.ts (chargement des messages FR/EN)
const withNextIntl = createNextIntlPlugin()

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: 'http', hostname: '127.0.0.1', port: '8000' },
      { protocol: 'https', hostname: 'api.ameginternational.com' },
    ],
  },
}

export default withNextIntl(nextConfig)
