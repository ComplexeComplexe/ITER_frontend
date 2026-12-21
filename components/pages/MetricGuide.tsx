import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { formatLongDate, type Locale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/metadata";
import { parityHref } from "@/lib/locale-route-map";
import { getCmsNavigation } from "@/lib/static-content";
import { metricPaths, metricSlug, revision, type Metric } from "@/lib/content/metric-routes";
import { metricFile, sources } from "@/lib/content/metric-files";
import PageLayout from "@/components/PageLayout";
import Breadcrumb from "@/components/Breadcrumb";
import MetricSimulator from "@/components/finance/MetricSimulator";

const copy = {
  fr: ["Ressources","Glossaire","Exemple fictif","Télécharger la fiche Markdown","Réduire son BFR","Suivre le budget chaque mois","Prévoir ses encaissements","Analyser ses marges"],
  en: ["Resources","Glossary","Illustrative example","Download the Markdown guide","Reduce working capital needs","Track your monthly budget","Forecast cash receipts","Analyse your margins"],
  es: ["Recursos","Glosario","Ejemplo ficticio","Descargar la ficha en Markdown","Reducir las necesidades de circulante","Controlar el presupuesto mensual","Prever los cobros","Analizar los márgenes"],
};

export function metricMetadata(id: Metric, locale: Locale) {
  const {title,summary} = metricFile(id,locale);
  return buildMetadata({locale,title,description:summary,path:metricPaths[id][locale]});
}

export default async function MetricGuide({id,locale}:{id:Metric;locale:Locale}) {
  const t = copy[locale];
  const file = metricFile(id,locale);
  const href = (path:string) => parityHref(path,locale);
  const site = "https://www.iteradvisors.com";
  const hub = href("/ressources/glossaire");
  const url = site+metricPaths[id][locale];
  const org = {"@id":site+"/#organization"};
  const schema = {"@context":"https://schema.org","@graph":[
    {"@type":"Article","@id":url+"#article",url,headline:file.headline,description:file.summary,
      author:org,publisher:org,datePublished:revision,dateModified:revision,inLanguage:locale,
      about:{"@id":url+"#term"},citation:sources[id][1]},
    {"@type":"DefinedTerm","@id":url+"#term",name:file.name,url,description:file.summary,
      inDefinedTermSet:{"@id":site+hub+"#glossary"}},
  ]};
  const dso = id==="dso";
  const prose="prose prose-lg max-w-none prose-headings:font-heading prose-h2:text-2xl prose-p:text-foreground";
  return <PageLayout locale={locale} cmsNavigation={await getCmsNavigation(locale)}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
    <article className="container max-w-4xl pt-32 pb-16">
      <Breadcrumb locale={locale} compactOnMobile items={[{label:t[0],href:href("/ressources")},{label:t[1],href:hub},{label:file.name}]}/>
      <h1 className="font-heading text-3xl sm:text-5xl font-bold mt-5 mb-4 text-balance">{file.headline}</h1>
      <p className="leading-relaxed text-xl">{file.summary}</p>
      <p className="my-5 text-sm text-muted-foreground"><Link rel="author" href={href("/a-propos")} className="underline">Iter Advisors</Link> · <time dateTime={revision}>{formatLongDate(revision,locale)}</time> · {t[2]}</p>
      <div className={prose}><ReactMarkdown>{file.intro}</ReactMarkdown></div>
      <MetricSimulator locale={locale} id={id}/>
      <div className={prose}><ReactMarkdown>{file.detail}</ReactMarkdown></div>
      <div className="mt-7 border-t border-border pt-5 flex flex-wrap gap-x-6 text-iter-violet underline underline-offset-4 [&_a]:py-3">
        <a href={sources[id][1]}>{sources[id][0]}</a>
        <a href={"/markdown/"+locale+"/"+metricSlug(id,locale)+".md"} download>{t[3]}</a>
        <Link href={href(dso?"/ressources/blog/reduire-bfr-7-leviers-actionnables":"/ressources/blog/suivi-budgetaire-mensuel")}>{t[dso?4:5]}</Link>
        <Link href={href(dso?"/services/previsionnel-tresorerie":"/services/controle-de-gestion-externalise")}>{t[dso?6:7]}</Link>
      </div>
    </article>
  </PageLayout>;
}
