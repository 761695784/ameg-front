import type { routing } from '@/i18n/routing'
import type messages from './messages/fr.json'

// Typage des traductions : une clé inexistante dans messages/fr.json
// provoque une erreur TypeScript au lieu d'un texte manquant en production.
declare module 'next-intl' {
  interface AppConfig {
    Locale: (typeof routing.locales)[number]
    Messages: typeof messages
  }
}
