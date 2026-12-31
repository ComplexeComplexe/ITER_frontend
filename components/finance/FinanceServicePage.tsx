import GlossaryNote from "@/components/GlossaryNote";
import { cfoHiringFaq } from '@/lib/content/cfo-hiring-faq';
import { LOCALE_ALIGNMENT_DATE } from "@/lib/content/locale-publication";
import PublishedLocaleLink from "@/components/PublishedLocaleLink";
import PageLayout from "@/components/PageLayout";
import ServiceHero from "@/components/design/ServiceHero";
import PageByline from "@/components/PageByline";
import { FINANCE_REVIEW_DATE, type FinanceService, type FinanceExtraSection } from "@/lib/content/finance-services";
import type { Locale } from "@/lib/i18n";
import { parityHref } from "@/lib/locale-route-map";
import { colon } from "@/lib/quote-marks";
import { getFinanceServices, financeInterface } from "@/lib/content/finance-service-locales";
import { getReviewedCases } from "@/lib/content/documented-case-locales";
import { getDocumentedCase } from "@/lib/content/documented-cases";
import { editorialWebPageSchema, ITER_AUTHOR } from "@/lib/schemas/editorial";
import { PAGE_REVISIONS } from "@/lib/content/page-revisions";
import styles from "./finance.module.css";
import controlUx from "./control-deliverables.module.css";
import ServiceSection from "@/components/design/ServiceSection";
import ServiceFaq from "@/components/design/ServiceFaq";
import ServiceTable from "@/components/design/ServiceTable";
import ServiceContact from "@/components/design/ServiceContact";

// Retain links to sections already shared or indexed before the redesign.
const anchors: Record<string, Record<string, string[]>> = {
  "/fractional-cfo-startups": { besoin: ["commercial-intro", "definition", "pour-qui"], livrables: ["avantages"], deroulement: ["methodologie"], preuves: ["temoignages"], faq: ["faq-commercial"], contact: ["cta-service", "jobs-section"] },
  "/daf-externalise-paris": { besoin: ["definition", "signaux", "comparatif"], livrables: ["missions"], deroulement: ["parcours"], perimetre: ["marche-parisien"], preuves: ["avantage-iter"], contact: ["conclusion"] },
  "/daf-externalise/temps-partage": { besoin: ["definition"], deroulement: ["premier-mois"], perimetre: ["responsabilites"], tarifs: ["budget"], preuves: ["bilan"] },
  "/daf-externalise/transition": { besoin: ["situations"], livrables: ["premiers-jours"], deroulement: ["feuille-de-route"], perimetre: [], preuves: ["experience"], tarifs: ["budget"], contact: ["preparer-echange"] },
  "/services/controle-de-gestion-externalise": { besoin: ["definition"], livrables: ["kpis"], exemple: ["exemple-tableau-de-bord"], deroulement: ["revue-mensuelle", "methodologie"], perimetre: ["vs-comptable"], preuves: ["temoignages"], contact: ["cta-final"] },
  "/services/comptabilite-externalisation": { besoin: ["definition", "signaux"], livrables: ["benefices"], deroulement: ["approche-iter"], perimetre: ["comparatif", "erreurs-eviter"], contact: ["conclusion"] },
  "/services/previsionnel-tresorerie": { besoin: ["mission"], exemple: ["exemple-tresorerie"] },
  "/services/gestion-financiere-externalisee": { besoin: ["mission"] },
  "/services/accompagnement-levee-de-fond": { besoin: ["mission"] },
};

function ExtraSection({ section, locale }: { section: FinanceExtraSection; locale: Locale }) {
  const copy = "text-base text-muted-foreground leading-relaxed";
  return <ServiceSection id={section.id} title={section.title}>
    {section.paragraphs?.map(text => <p key={text} className={copy}>{text}</p>)}
    {section.items && <dl className="space-y-5">{section.items.map(([term, detail]) => <div key={term}>
      <dt className="font-semibold text-foreground">{term}</dt><dd className={`${copy} mt-1`}>{detail}</dd>
    </div>)}</dl>}
    {section.table && <ServiceTable caption={section.table.caption} headers={section.table.headers} rows={section.table.rows} />}
    {section.links && <ul className="flex flex-wrap gap-x-5 gap-y-3">{section.links.map(([label, linkPath]) => <li key={linkPath}>
      <PublishedLocaleLink locale={locale} href={parityHref(linkPath, locale)} className="text-iter-violet underline underline-offset-4 font-medium">{label}</PublishedLocaleLink>
    </li>)}</ul>}
  </ServiceSection>;
}

function Aliases({ service, section }: { service: FinanceService; section: string }) {
  return (anchors[service.path]?.[section] ?? []).map(id => <span key={id} id={id} className={styles.anchor} aria-hidden="true" />);
}

export default function FinanceServicePage({ service: sourceService, locale = "fr" }: { service: FinanceService; locale?: Locale }) {
  const ui = financeInterface[locale];
  const services = getFinanceServices(locale);
  const service = Object.values(services).find(item => item.path === sourceService.path) ?? sourceService;
  const href = (path: string) => parityHref(path, locale);
  const path = href(service.path);
  const faq = [...service.faq, ...(service.path === "/fractional-cfo-startups" ? cfoHiringFaq(locale).map(({ question, answer }): [string, string] => [question, answer]) : [])];
  const originalProof = service.case ? getDocumentedCase(service.case) : undefined;
  const translatedProof = locale === "fr" ? undefined : getReviewedCases(locale).find(item => item.slug === service.case);
  const proof = originalProof && { ...originalProof, detail: translatedProof?.solution, ...(translatedProof ? { proof: translatedProof.proof, summary: translatedProof.challenge } : {}) };
  const contact = href(`/contact#${service.context}`);
  const author = service.author ?? ITER_AUTHOR;
  const modified = PAGE_REVISIONS[path] ?? (locale === "fr" ? FINANCE_REVIEW_DATE : LOCALE_ALIGNMENT_DATE);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      editorialWebPageSchema({ path, name: service.headline, description: service.description, locale, author, dateModified: modified, mainEntityId: `https://www.iteradvisors.com${path}#service` }),
      { "@type": "Service", "@id": `https://www.iteradvisors.com${path}#service`, name: service.headline, description: service.intro, url: `https://www.iteradvisors.com${path}`, provider: { "@id": "https://www.iteradvisors.com/#organization" }, ...(service.areaServed ? { areaServed: { "@type": "Place", name: service.areaServed } } : {}) },
      { "@type": "FAQPage", mainEntity: faq.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
    ],
  };
  const linkToDafInDefinition = locale === "fr" && service.context === "organisation";
  const controlTest = locale === "fr" && service.path === "/services/controle-de-gestion-externalise";
  const copy = "text-base text-muted-foreground leading-relaxed";
  const link = "text-iter-violet underline underline-offset-4 font-medium";
  const proofTitle = proof ? `${ui.documented}${colon(locale)}${proof.company}` : ui.people;
  return <PageLayout locale={locale}>
    <div data-finance-template="service" data-page-id={service.path} className={controlTest ? controlUx.test : undefined}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <ServiceHero locale={locale} title={service.headline} label={service.label} lead={service.promise} intro={service.intro}
        primary={{ href: contact, label: ui.cta }} secondary={{ href: "#livrables", label: ui.deliverables }}
        summary={service.summary.map(([label, value]) => ({ label, value }))}
        proof={<p className="text-sm text-muted-foreground mt-4">{ui.intro}</p>}
        navigation={[{ id: "besoin", label: ui.need }, { id: "livrables", label: ui.outputs }, { id: "preuves", label: proof ? ui.caseNav : ui.teamNav }, { id: "deroulement", label: ui.method }, { id: "tarifs", label: ui.budget }, { id: "faq", label: ui.answers }]} />
      <ServiceSection id="besoin" title={service.headings?.need ?? ui.fitHeading}>
        <Aliases service={service} section="besoin" />
        <p className={copy}>{service.definition}{linkToDafInDefinition && <> Pour arbitrer entre trésorerie, investissements et financement, découvrez notre accompagnement en <PublishedLocaleLink locale={locale} href="/daf-externalise" className={link}>direction financière externalisée</PublishedLocaleLink>.</>}</p>
        <ul className="space-y-3 list-disc pl-5 text-muted-foreground leading-relaxed">{service.signals.map(item => <li key={item}>{item}</li>)}</ul>
      </ServiceSection>
      {service.extraSections?.afterNeed?.map(section => <ExtraSection key={section.id} section={section} locale={locale} />)}
      <ServiceSection id="livrables" title={service.headings?.deliverables ?? ui.inHand}>
        <Aliases service={service} section="livrables" />
        <p className={copy}>{ui.chosen}</p>
        <div className={controlTest ? controlUx.list : "divide-y divide-border"}>{service.deliverables.map(([title, detail, decision], index) => <article key={title} className={controlTest ? controlUx.card : "py-6 first:pt-0"}>
          {controlTest && <span className={controlUx.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>}
          <h3 className="font-semibold text-foreground">{title}</h3>
          <dl className={controlTest ? controlUx.description : "mt-4 grid sm:grid-cols-2 gap-5"}>
            <div><dt className="font-semibold text-foreground">{ui.outputs}</dt><dd className={`${copy} mt-2`}>{detail}</dd></div>
            <div><dt className="font-semibold text-foreground">{ui.decide}</dt><dd className={`${copy} mt-2`}>{decision}</dd></div>
          </dl>
        </article>)}</div>
        <aside id="exemple" className="relative site-card border border-border border-l-2 border-l-iter-violet p-5 sm:p-7">
          <Aliases service={service} section="exemple" />
          {service.path === "/services/controle-de-gestion-externalise"
            ? <MarginReview locale={locale} />
            : <><h3 className="font-semibold text-foreground">{service.exampleTitle}</h3><p className={`${copy} mt-4`}>{service.example}</p></>}
        </aside>
        <GlossaryNote path={path} locale={locale} />
      </ServiceSection>
      <ServiceSection id="preuves" title={proofTitle}>
        <Aliases service={service} section="preuves" />
        {proof ? <article className="site-card border border-border p-5 sm:p-7">
          <h3 className="font-semibold text-foreground">{proof.proof}</h3>{proof.detail && <p className={`${copy} mt-4`}>{proof.detail}</p>}<p className={`${copy} mt-4`}>{proof.summary}</p>
          {service.proofNote && <p className={`${copy} mt-4`}>{service.proofNote}</p>}
          <PublishedLocaleLink locale={locale} href={href(proof.href)} className={`${link} inline-flex mt-5`}>{ui.readCase}</PublishedLocaleLink>
        </article> : <><p className={copy}>{ui.caseIntro}</p><PublishedLocaleLink locale={locale} href={href("/a-propos#equipe")} className={link}>{ui.team}</PublishedLocaleLink></>}
      </ServiceSection>
      {service.calendar && <ServiceSection id="rythme" title={service.calendar.heading ?? ui.calendar}>
        <ServiceTable caption={service.calendar.caption} headers={service.calendar.headers} rows={service.calendar.rows} /><p className={copy}>{service.calendar.note}</p>
      </ServiceSection>}
      <ServiceSection id="deroulement" title={service.headings?.method ?? ui.together} tinted>
        <Aliases service={service} section="deroulement" />
        <ol className="space-y-6">{service.steps.map(([title, text], i) => <li key={title}><h3 className="font-semibold text-foreground"><span className="text-iter-violet">{i + 1}. </span>{title}</h3><p className={`${copy} mt-2`}>{text}</p></li>)}</ol>
      </ServiceSection>
      <ServiceSection id="perimetre" title={service.scopeTitle}>
        <Aliases service={service} section="perimetre" />
        {service.scope.map(text => <p key={text} className={copy}>{text}</p>)}
        {!linkToDafInDefinition && <PublishedLocaleLink locale={locale} href={href("/daf-externalise")} className={link}>{service.context === "organisation" ? ui.overall : ui.position}</PublishedLocaleLink>}
      </ServiceSection>
      {service.extraSections?.beforeBudget?.map(section => <ExtraSection key={section.id} section={section} locale={locale} />)}
      <ServiceSection id="tarifs" title={service.budgetHeading ?? ui.quote}>
        <Aliases service={service} section="tarifs" /><p className={copy}>{service.budget}</p>
        <PublishedLocaleLink locale={locale} href={href(service.budgetResource?.href ?? "/daf-externalise/tarifs")} className={link}>{service.budgetResource?.label ?? ui.prices}</PublishedLocaleLink>
      </ServiceSection>
      <ServiceSection id="faq" title={`${{ fr: "Questions fréquentes", en: "Frequently asked questions", es: "Preguntas frecuentes" }[locale]}${colon(locale)}${service.label}`}>
        <Aliases service={service} section="faq" />
        <ServiceFaq items={faq.map(([question, answer]) => ({ question, answer }))} />
      </ServiceSection>
      <ServiceSection id="aller-plus-loin" title={ui.resources}>
        <ul className="space-y-4">{service.resources.map(([title, resourcePath]) => <li key={resourcePath}><PublishedLocaleLink locale={locale} href={href(resourcePath)} className={link}>{title}</PublishedLocaleLink></li>)}</ul>
        <nav aria-label={ui.related} className="text-sm"><p className="font-semibold mb-3">{ui.related}</p><ul className="flex flex-wrap gap-x-5 gap-y-3">{service.related.map(key => <li key={key}><PublishedLocaleLink locale={locale} href={href(services[key].path)} className={link}>{services[key].label}</PublishedLocaleLink></li>)}</ul></nav>
        <PageByline locale={locale} author={author} dateModified={modified} />
      </ServiceSection>
      <ServiceContact locale={locale} title={ui.decision} text={ui.contact} href={contact} label={ui.describe}>
        <Aliases service={service} section="contact" />
      </ServiceContact>
    </div>
  </PageLayout>;
}

const marginReview = {
  "fr": {
    "heading": "Exemple fictif de revue mensuelle",
    "columns": [
      "Indicateur",
      "Budget",
      "Réalisé"
    ],
    "labels": [
      "Chiffre d’affaires",
      "Taux de marge sur ventes",
      "Marge"
    ],
    "reason": "Les 10 000 € de ventes en moins expliquent 4 000 € de marge perdue au taux prévu de 40 %. Sur les 90 000 € réalisés, la baisse de cinq points du taux coûte encore 4 500 €. Faut-il revoir les remises ou le coût des achats ?",
    "download": "Télécharger le modèle Excel modifiable"
  },
  "en": {
    "heading": "Illustrative monthly review",
    "columns": [
      "Metric",
      "Budget",
      "Actual"
    ],
    "labels": [
      "Revenue",
      "Margin on sales",
      "Margin"
    ],
    "reason": "The €10,000 revenue shortfall costs €4,000 in margin at the budgeted rate of 40%. The five percentage point drop on actual sales of €90,000 costs another €4,500. Should you review discounts or purchase costs?",
    "download": "Download the editable Excel template"
  },
  "es": {
    "heading": "Ejemplo ficticio de una revisión mensual",
    "columns": [
      "Indicador",
      "Presupuesto",
      "Real"
    ],
    "labels": [
      "Ventas",
      "Margen sobre ventas",
      "Margen"
    ],
    "reason": "Los 10.000 € de ventas que faltan suponen 4.000 € menos de margen al 40 % previsto. La caída de cinco puntos sobre las ventas reales de 90.000 € resta otros 4.500 €. ¿Conviene revisar los descuentos o los costes de compra?",
    "download": "Descargar la plantilla de Excel editable"
  }
};

function MarginReview({ locale }: { locale: keyof typeof marginReview }) {
  const t = marginReview[locale];
  const money = new Intl.NumberFormat(locale === "en" ? "en-GB" : locale, { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
  const percent = new Intl.NumberFormat(locale, { style: "percent" });
  const values = [[100000, 90000], [0.4, 0.35], [40000, 31500]];
  return <>
    <table className="w-full table-fixed text-sm sm:text-base">
      <caption className="text-left font-semibold mb-4">{t.heading}</caption>
      <thead><tr>{t.columns.map((label, i) => <th scope="col" key={label} className={i ? "text-right" : "text-left w-2/5"}>{label}</th>)}</tr></thead>
      <tbody>{values.map((row, i) => <tr key={t.labels[i]} className="border-t border-border last:font-semibold">
        <th scope="row" className="text-left font-medium py-3">{t.labels[i]}</th>
        {row.map((v, j) => <td key={j} className="text-right tabular-nums">{(i === 1 ? percent : money).format(v)}</td>)}
      </tr>)}</tbody>
    </table>
    <p className="text-base text-muted-foreground leading-relaxed mt-4">{t.reason}</p>
    <a className="inline-block mt-4 underline text-iter-violet" download href={`/downloads/iter-budget-${locale}.xlsx`}>{t.download}</a>
  </>;
}
