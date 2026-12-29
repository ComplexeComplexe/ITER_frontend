import { PAGE_REVISIONS } from "@/lib/content/page-revisions";
import { metrics, metricPaths } from "@/lib/content/metric-routes";
import { metricFile } from "@/lib/content/metric-files";
import Link from "next/link";
import { getGlossaryPages } from "@/lib/content/glossary-entries";
import { getGlossaryContent } from "@/lib/content/glossary";
import { editorialText } from "@/lib/content/editorial-text";
import { parityHref } from "@/lib/locale-route-map";
import type { Locale } from "@/lib/i18n";
import PageLayout from "@/components/PageLayout";
import Breadcrumb from "@/components/Breadcrumb";
import CTASection from "@/components/CTASection";
import GlossaryLetterIndex from "@/components/GlossaryLetterIndex";
import type { CmsNavItem, StrapiGlossaryTerm } from "@/lib/static-content";

const copy = {
  fr: ["Ressources", "Glossaire", "Glossaire financier", "Combien de mois de trésorerie vous reste-t-il ? Combien coûte un nouveau client ? Retrouvez les définitions et vérifiez les calculs sur des exemples fictifs."],
  en: ["Resources", "Glossary", "Financial glossary", "How long will your cash last? What does it cost to acquire a customer? Look up the terms and check the maths with illustrative examples."],
  es: ["Recursos", "Glosario", "Glosario financiero", "¿Cuántos meses de caja le quedan? ¿Cuánto cuesta captar a un cliente? Consulte las definiciones y compruebe los cálculos con ejemplos ficticios."],
};

export default function GlossairePage({ locale, cmsNavigation, terms }: {
  locale: Locale;
  cmsNavigation?: CmsNavItem[];
  terms?: StrapiGlossaryTerm[];
}) {
  const [resources, label, title, intro] = copy[locale];
  const href = (path: string) => parityHref(path, locale);
  const path = href("/ressources/glossaire");
  const url = "https://www.iteradvisors.com" + path;
  const modified = PAGE_REVISIONS[path];
  const dateLabel = new Intl.DateTimeFormat({fr:"fr-FR", en:"en-GB", es:"es-ES"}[locale], {
    dateStyle: "long", timeZone: "UTC",
  }).format(new Date(modified));
  const content = getGlossaryContent(locale);
  const items = (terms ?? content.terms).map(({slug, title, definition}) => {
    const guide = content.terms.find(t => t.slug === slug)?.guide;
    return {slug, title, definition: definition ?? "", guide: guide && href("/ressources/glossaire/" + guide)};
  });
  for (const id of metrics) {
    const file = metricFile(id,locale);
    const entry = {slug:id,title:file.name,definition:file.summary,guide:metricPaths[id][locale]};
    const existing = items.findIndex(item => item.slug === id);
    if (existing < 0) items.push(entry);
    else items[existing] = entry;
  }
  items.sort((a,b) => a.title.localeCompare(b.title, locale));
  const guides = getGlossaryPages("fr").map(page => ({
    title: (locale === "fr" ? page.title : editorialText(page.title, locale)).replaceAll(" — ", " · "),
    href: href("/ressources/glossaire/" + page.slug),
  }));
  guides.push({ title: {fr:"Quel est le rôle du DAF ?", en:"What does a CFO do?", es:"¿Qué hace un director financiero?"}[locale], href: href("/daf-externalise/metier") });
  const practice = {
    fr: ["Avant de signer un devis", "Une commande en attente de facture peut déjà engager le budget. Vérifiez le montant disponible et qui peut autoriser la dépense.", "Tester un devis dans le LAB IA", "Comment un DAF externalisé organise le suivi mensuel"],
    en: ["Before you approve a quote", "An open order may already tie up part of your budget. Check what is available and who can approve the purchase.", "Test a quote in the AI LAB", "How a fractional CFO manages monthly reporting"],
    es: ["Antes de aceptar un presupuesto", "Un pedido pendiente de facturar puede comprometer parte del presupuesto. Compruebe cuánto queda y quién puede autorizar la compra.", "Simular una compra en el LAB IA", "Cómo organiza un CFO externo el seguimiento mensual"],
  }[locale];
  const schema = {
    "@context": "https://schema.org", "@type":"DefinedTermSet", "@id": url + "#glossary",
    url, name:title, inLanguage:locale, dateModified: modified, publisher:{"@id":"https://www.iteradvisors.com/#organization"},
    hasDefinedTerm: items.map(t => ({
      "@type":"DefinedTerm", name:t.title, description:t.definition,
      ...(metrics.some(id => t.slug === id) && t.guide
        ? {"@id":"https://www.iteradvisors.com"+t.guide+"#term", url:"https://www.iteradvisors.com"+t.guide}
        : {url:url+"#term-"+t.slug}), inDefinedTermSet:{"@id":url + "#glossary"},
    })),
  };
  return <PageLayout locale={locale} cmsNavigation={cmsNavigation}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema).replace(/</g,"\\u003c")}} />
    <section className="site-hero bg-background pt-32 pb-8">
      <div className="container max-w-3xl">
        <Breadcrumb locale={locale} items={[{label:resources, href:href("/ressources")}, {label}]} />
        <h1 className="text-4xl lg:text-5xl font-bold font-heading mb-5">{title}</h1>
        <p className="text-lg text-muted-foreground leading-relaxed">{intro}</p>
        <p className="text-sm text-muted-foreground mt-4">
          {{fr:"Mis à jour le", en:"Updated on", es:"Actualizado el"}[locale]} <time dateTime={modified}>{dateLabel}</time>
        </p>
      </div>
    </section>
    <div className="container max-w-3xl pt-7 pb-16">
      <GlossaryLetterIndex locale={locale} terms={items} guides={guides} />
      <section className="mt-10 border-t border-border pt-7">
        <h2 className="font-heading text-2xl font-bold mb-3">{practice[0]}</h2>
        <p className="leading-relaxed text-muted-foreground mb-3">{practice[1]}</p>
        <Link className="flex items-center min-h-11 text-iter-violet underline underline-offset-4" href={href("/ressources/ia-finance#budget")}>{practice[2]}</Link>
        <Link className="flex items-center min-h-11 text-iter-violet underline underline-offset-4" href={href("/daf-externalise")}>{practice[3]}</Link>
      </section>
    </div>
    <CTASection locale={locale} />
  </PageLayout>;
}
