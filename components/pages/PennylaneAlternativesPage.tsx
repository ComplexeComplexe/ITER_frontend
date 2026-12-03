import Link from 'next/link';
import BlogPostPageRefonte from './BlogPostPageRefonte';
import { buildMetadata } from '@/lib/metadata';
import { parityHref } from '@/lib/locale-route-map';
import { PENNYLANE_ALTERNATIVE_PATHS, pennylaneAlternativeContent } from '@/lib/content/pennylane-alternatives';
import evidence from '@/data/toolFeatureEvidence.json';
import type { Locale } from '@/lib/i18n';
export function pennylaneAlternativesMetadata(locale: Locale) {
  const t = pennylaneAlternativeContent(locale);
  return buildMetadata({ locale, path: PENNYLANE_ALTERNATIVE_PATHS[locale], title: t.title, description: t.description, localizedPaths: PENNYLANE_ALTERNATIVE_PATHS });
}
export default function PennylaneAlternativesPage({ locale }: { locale: Locale }) {
  const t = pennylaneAlternativeContent(locale);
  const href = (path: string) => parityHref(path, locale);
  const base = PENNYLANE_ALTERNATIVE_PATHS[locale].replace(/\/[^/]+$/, '');
  const slugs = ['sage', 'cegid-loop', 'qonto', 'power-bi'] as const;
  return <BlogPostPageRefonte locale={locale} breadcrumbs={{ resourcesLabel: t.read, resourcesHref: base.replace(/\/blog$/, ''), blogLabel: t.blog, blogHref: base }}
    slug={PENNYLANE_ALTERNATIVE_PATHS[locale].split('/').pop()} category={t.category} title={t.title} dek={t.intro}
    author={{ name: 'Sébastien Doat', url: href('/a-propos/sebastien-doat'), avatar: '/images/team/sebastien-doat.webp', jobTitle: { fr: 'Cofondateur, DAF externalisé et CFO', en: 'Co-founder, Fractional CFO', es: 'Cofundador y CFO externo' }[locale] }}
    readingTime={4} datePublished="2026-12-03" dateModified="2026-12-03" metaDescription={t.description}
    toc={[{ id: 'comparaison', label: t.tableTitle }, { id: 'reporting', label: t.keepTitle }, { id: 'migration', label: t.migrationTitle }, { id: 'choisir', label: t.verdictTitle }]}>
    <h2 id="comparaison">{t.tableTitle}</h2>
    <div role="region" aria-label={t.tableTitle} tabIndex={0} className="overflow-x-auto"><table><caption className="sr-only">{t.tableTitle}</caption><thead><tr>{t.heads.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{t.rows.map((row,i) => <tr key={row[0]}><th scope="row"><Link href={href(`/ressources/outils/${slugs[i]}`)}>{row[0]}</Link></th><td>{row[1]}</td><td>{row[2]}</td></tr>)}</tbody></table></div>
    <h2 id="reporting">{t.keepTitle}</h2><p>{t.keep}</p><p>{t.practice}</p><p><Link href={href('/ressources/outils/pennylane')}>{t.review}</Link></p>
    <h2 id="migration">{t.migrationTitle}</h2><ol>{t.checks.map(item => <li key={item}>{item}</li>)}</ol>
    <h2 id="choisir">{t.verdictTitle}</h2><p>{t.verdict}</p>
    <h2>{t.sources}</h2><ul>{slugs.map(slug => <li key={slug}><a href={evidence[slug].source}>{t.rows[slugs.indexOf(slug)][0]}</a></li>)}</ul>
  </BlogPostPageRefonte>;
}
