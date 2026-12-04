'use client'

import { useSearchParams } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { useRouter } from '@/i18n/navigation'
import { SECTOR_VALUES } from '@/lib/site'
import { cn } from '@/lib/utils'

export function SectorTabs() {
  const router = useRouter()
  const params = useSearchParams()
  const active = params.get('sector') ?? 'all'
  const t = useTranslations('Sectors')

  function select(value: string) {
    const search = new URLSearchParams()
    if (value !== 'all') search.set('sector', value)
    const qs = search.toString()
    router.push(qs ? `/realisations?${qs}` : '/realisations')
  }

  return (
    <div className="flex flex-wrap justify-center gap-2">
      {SECTOR_VALUES.map((sector) => (
        <button
          key={sector}
          type="button"
          onClick={() => select(sector)}
          className={cn(
            'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
            active === sector
              ? 'border-navy bg-navy text-white'
              : 'border-border bg-card text-muted-foreground hover:border-navy/40 hover:text-navy',
          )}
        >
          {t(sector)}
        </button>
      ))}
    </div>
  )
}
