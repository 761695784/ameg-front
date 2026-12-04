import { defineRouting } from 'next-intl/routing'

/**
 * Langues du site public.
 * - Le français reste à la racine : /catalogue, /contact...
 * - L'anglais est préfixé : /en/catalogue, /en/contact...
 * L'espace /admin n'est pas concerné (il reste en français, hors de app/[locale]).
 */
export const routing = defineRouting({
  locales: ['fr', 'en'],
  defaultLocale: 'fr',
  localePrefix: 'as-needed',
  // Pas de redirection automatique selon la langue du navigateur : beaucoup de
  // téléphones au Sénégal sont réglés en anglais, le site doit s'ouvrir en français.
  localeDetection: false,
})

export type Locale = (typeof routing.locales)[number]
