import { LabChecks } from '@/components/finance/LabToolLinks';
import FinanceExpert from "@/components/FinanceExpert";
import Link from "@/components/PublishedLocaleLink";
import { formatLongDate, type Locale } from "@/lib/i18n";
import { parityHref } from "@/lib/locale-route-map";
import { iaText } from "@/lib/content/ia-finance-interface";
import { getIaGuide, iaHub, iaGuideHref } from "@/lib/content/ia-finance-locales";
import LabDemos from "@/components/finance/LabDemos";
import { demoCopy } from "@/lib/content/lab-demos";
import { labHub } from "@/lib/content/lab-hub";
import { labArticles, LAB_DATE } from "@/lib/content/lab-articles";
import { getCmsNavigation } from "@/lib/static-content";
import PageLayout from "@/components/PageLayout";
import Breadcrumb from "@/components/Breadcrumb";
import { IA_FINANCE_AUTHOR } from "@/lib/content/ia-finance-references";


export const IA_HUB_TITLE = "LAB IA · Automatisation financière et ERP";
export const IA_HUB_DESCRIPTION = "Testez quatre contrôles sur des chiffres fictifs. Budget disponible, migration ERP, reporting et lettrage des règlements avec validation humaine.";
const paths = ["automatiser-reporting-financier","agents-ia-finance","claude-finance","chatgpt-finance","llm-finance","outils","retours-experience","feuille-de-route-90-jours"];
export default async function IaFinanceHub({ locale = "fr" }: { locale?: Locale }) {
  const t = (source: string) => iaText(locale, source);
  const title = t(IA_HUB_TITLE), description = t(IA_HUB_DESCRIPTION);
  const hub = iaHub(locale);
  const cmsNavigation = await getCmsNavigation(locale);
  const c = labHub[locale];
  const modified = LAB_DATE;
  const nextSteps = [
    ['/services/controle-de-gestion-externalise', 'Mettre en place un suivi budgétaire', 'Set up budget monitoring', 'Implantar el control presupuestario'],
    ['/ressources/cas-clients/opti-digital-structuration-financement', 'Voir la migration ERP chez Opti Digital', 'See how Opti Digital migrated its ERP', 'Ver la migración de ERP de Opti Digital'],
    ['/ressources/cas-clients/seasonly-marge-par-canal-bfr', 'Voir le suivi des marges chez Seasonly', 'See how Seasonly tracks margins', 'Ver cómo controla los márgenes Seasonly'],
    ['/services/previsionnel-tresorerie', 'Intégrer les encaissements aux prévisions de trésorerie', 'Include receipts in your cash forecast', 'Incorporar los cobros a la previsión de tesorería'],
  ].map(([path,fr,en,es]) => ({href:parityHref(path, locale),label:{fr,en,es}[locale]}));
  const demos = [labArticles.budget.paths[locale], labArticles.erp.paths[locale], ...paths.slice(0, 2).map(slug => iaGuideHref(slug, locale))];
  const cases = [
    { name: "Opti Digital", path: "/ressources/cas-clients/opti-digital-structuration-financement", text: c.opti },
    { name: "Seasonly", path: "/ressources/cas-clients/seasonly-marge-par-canal-bfr", text: c.season },
  ];
  const modifiedLabel = formatLongDate(modified, locale);
  const structuredData = {"@context":"https://schema.org", "@type":"CollectionPage", "@id":`https://www.iteradvisors.com${hub.href}#collection`, url:`https://www.iteradvisors.com${hub.href}`, name:title, description, inLanguage:{fr:"fr-FR",en:"en-GB",es:"es-ES"}[locale], dateModified:modified, isPartOf:{"@id":"https://www.iteradvisors.com/#website"}, hasPart:paths.map(slug => ({"@type":"Article", "@id":`https://www.iteradvisors.com${iaGuideHref(slug, locale)}#article`, inLanguage:{fr:"fr-FR",en:"en-GB",es:"es-ES"}[locale], url:`https://www.iteradvisors.com${iaGuideHref(slug, locale)}`, name:getIaGuide(locale, slug).title}))};
  return <PageLayout locale={locale} cmsNavigation={cmsNavigation}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData).replace(/</g, "\\u003c")}} />
    <div className="container space-y-10 pt-24 pb-14 sm:space-y-12 sm:pt-28">
      <section data-block-key="hero">
        <Breadcrumb locale={locale} items={[{label:t("Ressources"),href:parityHref("/ressources", locale)},{label:hub.label}]} />
        <h1 className="mt-5 mb-4 max-w-4xl">{c.title}</h1>
        <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">{c.intro}</p>
      </section>
      <LabDemos locale={locale} t={demoCopy[locale]} links={demos} nextSteps={nextSteps} />
      <section data-block-key="articles">
        <h2 className="mb-5">{c.articles}</h2>
        <div className="grid gap-5 md:grid-cols-2">{Object.values(labArticles).map(a =>
          <Link locale={locale} key={a.demo} href={a.paths[locale]} className="rounded-2xl border border-border p-6 hover:border-iter-violet">
            <h3 className="mb-2 text-iter-violet underline underline-offset-4">{a.title[locale]}</h3>
            <p className="text-muted-foreground">{a.description[locale]}</p>
          </Link>)}
        </div>
      </section>
      <section data-block-key="equip" id="equiper" className="space-y-4 rounded-2xl bg-iter-violet-light p-6 sm:p-8">
        <h2>{c.build}</h2>
        <p className="max-w-4xl leading-relaxed">{c.answer}</p>
        <p className="max-w-4xl leading-relaxed">{c.example}</p>
        <Link locale={locale} className="inline-block font-semibold text-iter-violet underline" href="/ressources/ia-finance/outils">{getIaGuide(locale, "outils").title}</Link>
      </section>
      <LabChecks locale={locale} />
      <section id="preuves" data-block-key="evidence">
        <h2 className="mb-3">{c.cases}</h2>
        <p className="mb-5 text-muted-foreground">{c.caveat}</p>
        <div className="grid gap-6 md:grid-cols-2">{cases.map(item => <article key={item.name}>
          <h3 className="mb-2"><Link className="text-iter-violet underline" locale={locale} href={item.path}>{item.name}</Link></h3>
          <p>{item.text}</p>
        </article>)}</div>
      </section>
      <section id="guides" data-block-key="guides">
        <h2 className="mb-4">{c.guides}</h2>
        <div className="grid gap-x-8 md:grid-cols-2">{paths.map(slug =>
          <Link key={slug} locale={locale} href={iaGuideHref(slug, locale)} className="border-b border-border py-4 font-semibold text-iter-violet hover:underline">
            {getIaGuide(locale, slug).title}
          </Link>)}</div>
        <p className="mt-6 text-sm text-muted-foreground">{t("Par")} <Link locale={locale} href={IA_FINANCE_AUTHOR.url} rel="author" className="text-iter-violet underline">{IA_FINANCE_AUTHOR.name}</Link> · {t("Mise à jour du")} <time dateTime={modified}>{modifiedLabel}</time></p>
      </section>
      <aside data-block-key="cta" id="accompagnement" className="rounded-2xl bg-iter-dark p-6 text-white sm:p-9">
        <h2 className="mb-3">{c.contact}</h2>
        <p className="mb-5 max-w-3xl leading-relaxed">{c.contactText}</p>
        <Link locale={locale} href="/contact#ia-finance" className="inline-block rounded-xl bg-iter-chartreuse px-5 py-3 font-semibold text-iter-dark">{c.cta}</Link>
      </aside>
      <FinanceExpert locale={locale} compact />
    </div>
  </PageLayout>;
}
