import { publishedMetadataAlternates } from "@/lib/metadata";
import type { Metadata } from "next";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import BlogPostPageRefonte from "./BlogPostPageRefonte";
import { ProseTable } from "@/components/blog";
import { getCmsNavigation } from "@/lib/static-content";
import { colon } from "@/lib/quote-marks";
import { taxComparison, TAX_COMPARISON_MODIFIED, TAX_COMPARISON_PATHS, TAX_COMPARISON_SLUG, TAX_SOURCES } from "@/lib/content/tax-comparison";

type TaxLocale = keyof typeof taxComparison;

export function taxComparisonMetadata(locale: TaxLocale): Metadata {
  const t = taxComparison[locale];
  return {
    title: t.title, description: t.description,
    alternates: publishedMetadataAlternates(TAX_COMPARISON_PATHS[locale]),
    robots: "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large",
    openGraph: { title: t.title, description: t.description, type: "article", url: `https://www.iteradvisors.com${TAX_COMPARISON_PATHS[locale]}`, locale: locale === "fr" ? "fr_FR" : "es_ES", images: [{ url: "/images/logos/iter-advisors-brand.png", alt: t.title }] },
  };
}

export default async function TaxComparisonPage({ locale }: { locale: TaxLocale }) {
  const t = taxComparison[locale];
  const fr = locale === "fr";
  const resourcesHref = fr ? "/ressources" : "/es/recursos";
  const usedSources = [...new Set(t.sections.flatMap(section => section.sources ?? []))];
  return <BlogPostPageRefonte
    locale={locale} cmsNavigation={await getCmsNavigation(locale)}
    breadcrumbs={{ resourcesLabel: fr ? "Ressources" : "Recursos", resourcesHref, blogLabel: "Blog", blogHref: `${resourcesHref}/blog` }}
    slug={TAX_COMPARISON_SLUG} category={t.category} title={t.title} dek={t.description}
    author={{ name: "Benjamin Ziza", avatar: "/images/team/benjamin-ziza.webp", jobTitle: t.authorRole, url: fr ? "/a-propos/benjamin-ziza" : "/es/quienes-somos/benjamin-ziza" }}
    readingTime={7} datePublished={fr ? "2026-08-31T00:00:00Z" : "2026-07-25T00:00:00Z"} dateModified={`${TAX_COMPARISON_MODIFIED}T00:00:00Z`}
    heroImage="/images/blog/covers/regimes-fiscaux-france-vs-espagne.svg"
    toc={[...t.sections.map(section => ({ id: section.id, label: section.title })), { id: "faq", label: "FAQ" }, { id: "sources", label: t.sourcesLabel }]}
    tldr={t.summary} metaDescription={t.description} faqItems={t.faq}
    relatedArticles={[{ url: t.cta.serviceHref, category: fr ? "Direction financière" : "Dirección financiera", title: t.cta.serviceLabel }, { url: fr ? "/ressources/fiscalite/loi-beckham" : "/es/servicios/ley-beckham", category: t.category, title: fr ? "Régime Beckham : conditions et limites" : "Ley Beckham: requisitos y límites" }]}
  >
    <aside className="my-6 border-l-2 border-iter-violet pl-5">
      <strong>{fr ? "Votre salaire ou le bénéfice de votre entreprise ?" : "¿Su sueldo o el beneficio de su empresa?"}</strong>
      <p>{fr ? "Pour votre société, comparez les régimes d’imposition puis le coût employeur. Le taux normal de 25 % dans les deux pays ne suffit pas pour choisir où recruter." : "Para su empresa, compare los regímenes fiscales y el coste laboral. El tipo general del 25 % en ambos países no basta para decidir dónde contratar."}</p>
      {fr
        ? <Link href="/ressources/fiscalite/impot-revenu-espagne">Pour votre rémunération, consultez le barème de l’impôt sur le revenu en Espagne</Link>
        : <Link href="/es/recursos/fiscalidad/irpf-espana">Para su sueldo, consulte los tramos del IRPF en España</Link>}
    </aside>
    <p className="text-sm text-muted-foreground">{t.checked}</p>
    {t.sections.map(section => <section key={section.id}>
      <h2 id={section.id}>{section.title}</h2>
      {section.paragraphs.map(paragraph => <ReactMarkdown key={paragraph} components={{ a: ({ href, children }) => href?.startsWith("/") ? <Link href={href}>{children}</Link> : <a href={href}>{children}</a> }}>{paragraph}</ReactMarkdown>)}
      {section.table && <ProseTable>
        <caption className="text-left text-sm mb-3">{section.table.caption}</caption>
        <thead><tr>{section.table.headers.map(header => <th key={header} scope="col">{header}</th>)}</tr></thead>
        <tbody>{section.table.rows.map(row => <tr key={row[0]}>{row.map((cell, index) => index === 0 ? <th key={index} scope="row">{cell}</th> : <td key={index}>{cell}</td>)}</tr>)}</tbody>
      </ProseTable>}
      {section.sources && <p className="text-sm">{t.sourcesLabel}{colon(locale)}{section.sources.map((source, index) => <span key={source}>{index > 0 && " · "}<a href={TAX_SOURCES[source]}>{t.sourceLabels[source]}</a></span>)}</p>}
    </section>)}
    <h2 id="faq">{fr ? "Questions fréquentes" : "Preguntas frecuentes"}</h2>
    {t.faq.map(item => <section key={item.question}><h3>{item.question}</h3><p>{item.answer}</p></section>)}
    <h2>{t.cta.title}</h2><p>{t.cta.text}</p>
    <p><Link href={t.cta.serviceHref}>{t.cta.serviceLabel}</Link> · <Link href={t.cta.contactHref}>{t.cta.contactLabel}</Link></p>
    <h2 id="sources">{t.sourcesLabel}</h2>
    <ul>{usedSources.map(source => <li key={source}><a href={TAX_SOURCES[source]}>{t.sourceLabels[source]}</a></li>)}</ul>
  </BlogPostPageRefonte>;
}
