import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'

export default function LocaleNotFound() {
  const t = useTranslations('NotFound')

  return (
    <section className="flex min-h-[60vh] items-center bg-background py-20">
      <div className="container-ameg text-center">
        <p className="font-heading text-7xl font-extrabold text-navy/15">404</p>
        <h1 className="mt-2 font-heading text-3xl font-bold text-navy">{t('title')}</h1>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">{t('text')}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button variant="cta" size="lg2" render={<Link href="/" />}>
            {t('back')}
          </Button>
          <Button variant="outline" size="lg2" render={<Link href="/catalogue" />}>
            {t('catalogue')}
          </Button>
        </div>
      </div>
    </section>
  )
}
