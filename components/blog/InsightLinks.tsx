import Link from 'next/link';
import { INSIGHTS, INSIGHT_COPY, INSIGHT_PATHS, insightForPath } from '@/lib/content/insights';
import type { Locale } from '@/lib/i18n';

export default function InsightLinks({ locale, path }: { locale: Locale; path: string }) {
  const item = insightForPath(path);
  if (!item) return null;
  const label = INSIGHT_COPY[locale].label;
  const next = INSIGHTS[(INSIGHTS.indexOf(item) + 1) % INSIGHTS.length];
  return <nav aria-label={label} className="mt-8 border-t border-border pt-5">
    {next !== item && <p>
      {{ fr: 'À lire aussi', en: 'Read next', es: 'Lectura relacionada' }[locale]} ·{' '}
      <Link href={next.paths[locale]}>{next.title[locale]}</Link>
    </p>}
    <Link href={INSIGHT_PATHS[locale]} className="text-iter-violet underline underline-offset-4">
      {{ fr: 'Tous les décryptages', en: 'All insights', es: 'Todos los análisis' }[locale]}
    </Link>
  </nav>;
}
