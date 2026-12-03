import Link from 'next/link';
import BlogPostPageRefonte from './BlogPostPageRefonte';
import { buildMetadata } from '@/lib/metadata';
import { parityHref } from '@/lib/locale-route-map';
import { getDafOffer } from '@/lib/content/daf-offer';
import { CFO_ALTERNATIVE_PATHS, cfoAlternativeContent, CFO_ALTERNATIVES_DATE } from '@/lib/content/cfo-alternatives';
import type { Locale } from '@/lib/i18n';
export function cfoAlternativesMetadata(locale: Locale) {
  const t = cfoAlternativeContent(locale);
  return buildMetadata({ locale, path: CFO_ALTERNATIVE_PATHS[locale], title: t.title, description: t.description, localizedPaths: CFO_ALTERNATIVE_PATHS });
}
export default function CfoAlternativesPage({ locale }: { locale: Locale }) {
  const t = cfoAlternativeContent(locale);
  const href = (path: string) => parityHref(path, locale);
  const base = CFO_ALTERNATIVE_PATHS[locale].replace(/\/[^/]+$/, '');
  const related = ['/daf-externalise/tarifs', '/ressources/blog/daf-externalise-vs-daf-interimaire', '/ressources/blog/daf-externalise-vs-expert-comptable', '/ressources/blog/externalisation-comptable', '/ressources/outils/pennylane', '/ressources/outils/sage', '/ressources/outils/cegid-loop'];
  return <BlogPostPageRefonte locale={locale} breadcrumbs={{ resourcesLabel: t.read, resourcesHref: base.replace(/\/blog$/, ''), blogLabel: t.blog, blogHref: base }}
    slug={CFO_ALTERNATIVE_PATHS[locale].split('/').pop()} category={t.category} title={t.title} dek={t.intro}
    author={{ name: 'Sébastien Doat', url: href('/a-propos/sebastien-doat'), avatar: '/images/team/sebastien-doat.webp', jobTitle: { fr: 'Cofondateur, DAF externalisé et CFO', en: 'Co-founder, Fractional CFO', es: 'Cofundador y CFO externo' }[locale] }}
    readingTime={4} datePublished={CFO_ALTERNATIVES_DATE} dateModified={CFO_ALTERNATIVES_DATE} metaDescription={t.description}
    toc={[{ id: 'comparaison', label: t.tableTitle }, { id: 'cout', label: t.costTitle }, { id: 'iter', label: t.fitTitle }, { id: 'alternatives', label: t.avoidTitle }, { id: 'outils', label: t.choiceTitle }]}>
    <h2 id="comparaison">{t.tableTitle}</h2>
    <div role="region" aria-label={t.tableTitle} tabIndex={0} className="overflow-x-auto"><table><caption className="sr-only">{t.tableTitle}</caption><thead><tr>{t.headers.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{t.rows.map(row => <tr key={row[0]}>{row.map((cell, i) => i === 0 ? <th scope="row" key={i}>{cell}</th> : <td key={i}>{cell.replace('{offer}', getDafOffer(locale).price)}</td>)}</tr>)}</tbody></table></div>
    <h2 id="cout">{t.costTitle}</h2><p>{t.cost}</p>
    <ul>{related.slice(0,4).map((path,i) => <li key={path}><Link href={href(path)}>{t.links[i]}</Link></li>)}</ul>
    <h2 id="iter">{t.fitTitle}</h2><p>{t.fit}</p><p><Link href={href('/daf-externalise')}>Iter Advisors</Link></p>
    <h2 id="alternatives">{t.avoidTitle}</h2><p>{t.avoid}</p>
    <h2 id="outils">{t.choiceTitle}</h2><p>{t.choice}</p>
    <ul>{related.slice(4).map((path,i) => <li key={path}><Link href={href(path)}>{t.links[i+4]}</Link></li>)}</ul>
  </BlogPostPageRefonte>;
}
