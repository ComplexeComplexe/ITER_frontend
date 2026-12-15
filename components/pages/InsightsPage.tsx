import Image from 'next/image';
import Link from 'next/link';
import PageLayout from '@/components/PageLayout';
import Breadcrumb from '@/components/Breadcrumb';
import type { Locale } from '@/lib/i18n';
import type { CmsNavItem } from '@/lib/static-content';
import { blogPosts } from '@/lib/content/blog-posts';
import { INSIGHTS, INSIGHT_COPY, INSIGHT_PATHS } from '@/lib/content/insights';
import { buildMetadata } from '@/lib/metadata';
import { latestRevision, PAGE_REVISIONS } from '@/lib/content/page-revisions';

export function insightsMetadata(locale: Locale) {
  const t = INSIGHT_COPY[locale];
  const meta = buildMetadata({ locale, path: INSIGHT_PATHS[locale], title: t.title, description: t.description, localizedPaths: INSIGHT_PATHS });
  return { ...meta, openGraph: { ...meta.openGraph, images: [{ url: INSIGHTS[0].image.src, width: INSIGHTS[0].image.width, height: INSIGHTS[0].image.height, alt: INSIGHTS[0].image.alt[locale] }] }, twitter: { ...meta.twitter, images: [INSIGHTS[0].image.src] } };
}

export default function InsightsPage({ locale, cmsNavigation }: { locale: Locale; cmsNavigation?: CmsNavItem[] }) {
  const t = INSIGHT_COPY[locale];
  const base = 'https://www.iteradvisors.com';
  const formatDate = (date: string) => new Intl.DateTimeFormat({ fr: 'fr-FR', en: 'en-GB', es: 'es-ES' }[locale], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(date));
  const schema = {
    '@context': 'https://schema.org', '@type': 'CollectionPage',
    '@id': `${base}${INSIGHT_PATHS[locale]}#webpage`, url: base + INSIGHT_PATHS[locale],
    name: t.label, description: t.description, inLanguage: { fr: 'fr-FR', en: 'en-GB', es: 'es-ES' }[locale],
    isPartOf: { '@id': `${base}/#website` },
    mainEntity: { '@type': 'ItemList', itemListElement: INSIGHTS.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.title[locale], url: base + item.paths[locale] })) },
  };
  return <PageLayout locale={locale} cmsNavigation={cmsNavigation}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    <section className="site-hero bg-background pt-24 sm:pt-32 pb-8 sm:pb-10">
      <div className="container max-w-6xl">
        <Breadcrumb locale={locale} items={[{ label: t.resources, href: t.resourcesPath }, { label: t.label }]} />
        <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl leading-tight max-w-4xl mt-6 mb-5">{t.h1}</h1>
        <p className="text-lg leading-relaxed text-muted-foreground max-w-2xl">{t.intro}</p>
      </div>
    </section>
    <section aria-labelledby="selected-insights" className="pb-10 sm:pb-14 bg-background">
      <div className="container max-w-6xl">
        <h2 id="selected-insights" className="text-xl font-heading font-semibold border-t border-border pt-5 mb-6">{t.selection}</h2>
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
          {INSIGHTS.map((item, index) => {
            const post = blogPosts.fr[item.source.split('/').pop()!];
            const published = post.publishedDate;
            const updated = latestRevision(post.updatedDate, post.publishedDate, PAGE_REVISIONS[item.source]);
            return <article key={item.source} className={index === 0 ? 'lg:row-span-3' : 'border-t border-border pt-6 lg:border-t-0 lg:pt-0'}>
              <Link href={item.paths[locale]} className={`group rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-iter-violet ${index === 0 ? 'block' : 'grid sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-5'}`}>
                <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-muted">
                  <Image src={item.image.src} alt={item.image.alt[locale]} fill priority={index === 0} sizes={index === 0 ? '(max-width: 1023px) 100vw, 560px' : '(max-width: 639px) 100vw, (max-width: 1023px) 40vw, 230px'} className="object-cover" />
                </div>
                <div className={index === 0 ? 'pt-5' : 'min-w-0'}>
                  <p className="text-sm font-semibold text-iter-violet mb-2">{item.category[locale]}</p>
                  <h3 className={`font-heading font-bold leading-snug group-hover:text-iter-violet ${index === 0 ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>{item.title[locale]}</h3>
                  <p className="text-base text-muted-foreground leading-relaxed mt-3">{item.excerpt[locale]}</p>
                  <p className="text-sm text-muted-foreground mt-4">{post.author}</p>
                  <p className="text-sm text-muted-foreground mt-1">{updated && updated !== published ? t.updated : t.published}{' '}<time dateTime={updated || published}>{formatDate(updated || published!)}</time></p>
                  <span className="inline-block text-base font-semibold text-iter-violet underline underline-offset-4 mt-4">{t.read}</span>
                </div>
              </Link>
            </article>;
          })}
        </div>
      </div>
    </section>
    <section className="bg-muted/40 border-y border-border py-8 sm:py-10">
      <div className="container max-w-6xl sm:flex sm:items-start sm:justify-between gap-10">
        <div className="max-w-2xl"><h2 className="text-2xl font-bold font-heading mb-3">{t.method}</h2><p className="text-base leading-relaxed text-muted-foreground">{t.methodText}</p></div>
        <Link href={t.blog} className="inline-flex shrink-0 items-center min-h-11 text-base font-semibold text-iter-violet underline underline-offset-4 mt-4 sm:mt-0">{t.all}</Link>
      </div>
    </section>
  </PageLayout>;
}
