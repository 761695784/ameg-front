'use client'

import { useTransition } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { Globe } from 'lucide-react'
import { usePathname, useRouter } from '@/i18n/navigation'
import { routing, type Locale } from '@/i18n/routing'
import { cn } from '@/lib/utils'

/**
 * Bascule FR | EN.
 * Reste sur la même page (et garde les filtres de l'URL : ?category_id=..., ?q=...).
 *  - variant "bar"   : petit sélecteur pour la barre supérieure (fond bleu)
 *  - variant "panel" : version large pour le menu mobile
 */
export function LanguageSwitcher({
  variant = 'bar',
  className,
}: {
  variant?: 'bar' | 'panel'
  className?: string
}) {
  const t = useTranslations('LanguageSwitcher')
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const [isPending, startTransition] = useTransition()

  function switchTo(next: Locale) {
    if (next === locale) return
    const search = typeof window !== 'undefined' ? window.location.search : ''
    startTransition(() => {
      router.replace(`${pathname}${search}`, { locale: next, scroll: false })
    })
  }

  const isBar = variant === 'bar'

  return (
    <div
      role="group"
      aria-label={t('label')}
      className={cn(
        'inline-flex items-center',
        isBar ? 'gap-1.5 text-xs' : 'w-full gap-2',
        isPending && 'opacity-60',
        className,
      )}
    >
      {isBar && <Globe className="size-3.5 text-white/60" aria-hidden />}
      {routing.locales.map((code, i) => {
        const active = code === locale
        return (
          <span key={code} className="inline-flex items-center gap-1.5">
            {isBar && i > 0 && <span className="text-white/30" aria-hidden>|</span>}
            <button
              type="button"
              lang={code}
              onClick={() => switchTo(code)}
              aria-current={active ? 'true' : undefined}
              aria-label={t(code)}
              disabled={isPending}
              className={cn(
                'font-semibold uppercase transition-colors',
                isBar
                  ? active
                    ? 'text-turquoise'
                    : 'text-white/70 hover:text-white'
                  : cn(
                      'flex-1 rounded-lg border px-3 py-2.5 text-sm normal-case',
                      active
                        ? 'border-navy bg-navy text-white'
                        : 'border-border text-navy hover:border-navy/40',
                    ),
              )}
            >
              {isBar ? code : t(code)}
            </button>
          </span>
        )
      })}
    </div>
  )
}
