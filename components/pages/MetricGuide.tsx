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

const links = {
  quick: [metricPaths.quick.fr,"Liquidité réduite","Quick ratio","Prueba ácida"],
  opmargin: [metricPaths.opmargin.fr,"Marge opérationnelle","Operating profit margin","Margen operativo"],
  analytic: [metricPaths.analytic.fr,"Plan analytique","Cost centre accounting","Centros de coste"],
  standard: [metricPaths.standard.fr,"Coût standard","Standard costing","Coste estándar"],
  deposit: [metricPaths.deposit.fr,"Acompte client","Customer deposit","Anticipo de clientes"],
  dilution: [metricPaths.dilution.fr,"Dilution du capital","Equity dilution","Dilución de acciones"],
  safe: [metricPaths.safe.fr,"SAFE post-money","Post-money SAFE","SAFE post-money"],
  payback: [metricPaths.payback.fr,"Délai de récupération du CAC","CAC payback period","Plazo de recuperación del CAC"],
  closing: [metricPaths.closing.fr,"Clôture mensuelle","Month-end close","Cierre mensual contable"],
  matching: [metricPaths.matching.fr,"Rapprochement à trois pièces","Three-way matching","Cotejo a tres vías"],
  ageing: [metricPaths.ageing.fr,"Lire la balance âgée","Read the ageing report","Consultar la antigüedad de saldos"],
  recon: [metricPaths.recon.fr,"Rapprocher le compte bancaire","Reconcile the bank account","Conciliar la cuenta bancaria"],
  creditline: [metricPaths.creditline.fr,"Vérifier la ligne de crédit","Check a revolving facility","Revisar la póliza de crédito"],
  absorption: [metricPaths.absorption.fr,"Calculer le coût complet","Apply absorption costing","Calcular el coste completo"],
  flex: [metricPaths.flex.fr,"Ajuster le budget au volume réel","Flex the budget for actual volume","Ajustar el presupuesto al volumen real"],
  yearend: [metricPaths.yearend.fr,"Estimer l’atterrissage annuel","Forecast the year-end outturn","Estimar el cierre anual"],
  cohort: [metricPaths.cohort.fr,"Comparer des cohortes","Compare customer cohorts","Comparar cohortes"],
  equity: [metricPaths.equity.fr,"Passer de la valeur d’entreprise aux titres","Bridge enterprise and equity value","Pasar del valor de empresa al de las acciones"],
  adjusted: [metricPaths.adjusted.fr,"Justifier les retraitements d’EBITDA","Check EBITDA adjustments","Justificar los ajustes del EBITDA"],
  targetwc: [metricPaths.targetwc.fr,"Estimer le BFR normatif","Estimate normalised working capital","Estimar el circulante operativo normalizado"],
  sod: [metricPaths.sod.fr,"Repérer les droits incompatibles","Find conflicting permissions","Detectar permisos incompatibles"],
  trail: [metricPaths.trail.fr,"Tester la piste d’audit","Test the audit trail","Comprobar la pista de auditoría"],
  netcash: [metricPaths.netcash.fr,"Pointer la trésorerie nette","Reconcile net cash","Conciliar la posición de tesorería"],
  leverage: [metricPaths.leverage.fr,"Simuler le levier opérationnel","Test operating leverage","Simular el apalancamiento operativo"],
  interest: [metricPaths.interest.fr,"Calculer la couverture des intérêts","Calculate interest cover","Calcular la cobertura de intereses"],
  cutoff: [metricPaths.cutoff.fr,"Contrôler le cut-off","Check sales cut-off","Revisar el corte de operaciones"],
  covenant: [metricPaths.covenant.fr,"Tester un covenant bancaire","Check covenant headroom","Comprobar el margen del covenant"],
  rolling: [metricPaths.rolling.fr,"Actualiser la prévision glissante","Update a rolling forecast","Actualizar la previsión continua"],
  receivables: [metricPaths.receivables.fr,"Reconstituer l’encours client","Reconcile trade receivables","Conciliar el saldo de clientes"],
  allocation: [metricPaths.allocation.fr,"Répartir les coûts indirects","Allocate overheads","Repartir los costes indirectos"],
  discount: [metricPaths.discount.fr,"Comparer un escompte au coût du crédit","Price an early payment discount","Valorar el descuento por pronto pago"],
  forty: [metricPaths.forty.fr,"Tester la règle des 40","Check the Rule of 40","Calcular la regla del 40"],
  rates: [metricPaths.day.fr,"Revoir le TJM réalisé","Check effective day rates","Calcular la tarifa por hora"],
  convertible: [metricPaths.convert.fr,"Simuler une conversion","Model a conversion","Simular una conversión"],
  ownership: [metricPaths["cap-table"].fr,"Lire la table de capitalisation","Read the cap table","Consultar la tabla de capitalización"],
  accrual: [metricPaths.accrued.fr,"Vérifier les factures non parvenues","Check accrued expenses","Revisar las facturas pendientes de recibir"],
  prepaid: [metricPaths.prepaid.fr,"Répartir une charge payée d’avance","Allocate a prepayment","Periodificar un gasto anticipado"],
  inventory: [metricPaths.stock.fr,"Mesurer la rotation des stocks","Calculate inventory turnover","Calcular la rotación de existencias"],
  fixed: [metricPaths.fixed.fr,"Isoler les charges fixes","Identify fixed costs","Separar los costes fijos"],
  safety: [metricPaths.safety.fr,"Mesurer la marge de sécurité","Find the margin of safety","Calcular el margen de seguridad"],
  sensitivity: [metricPaths.sensitivity.fr,"Tester la sensibilité du résultat","Test profit sensitivity","Simular cambios en el resultado"],
  zero: [metricPaths.zero.fr,"Rebâtir le budget à partir des besoins","Build a zero-based budget","Preparar un presupuesto base cero"],
  headcount: [metricPaths.fte.fr,"Calculer les ETP","Calculate FTEs","Calcular la jornada equivalente"],
  payroll: [metricPaths.payroll.fr,"Budgéter la masse salariale","Budget for payroll","Presupuestar la masa salarial"],
  people: ["/drh-externalise","Planifier les recrutements avec un DRH","Plan hiring with an HR director","Planificar contrataciones con RR. HH."],
  op: [metricPaths.op.fr,"Calculer le résultat d’exploitation","Calculate operating profit","Calcular el resultado de explotación"],
  roic: [metricPaths.roic.fr,"Mesurer le rendement du capital","Measure returns on capital","Medir la rentabilidad del capital"],
  current: [metricPaths.current.fr,"Tester la liquidité générale","Check the current ratio","Comprobar el ratio de liquidez"],
  marginal: [metricPaths.marginal.fr,"Calculer le coût marginal","Find the marginal cost","Calcular el coste marginal"],
  retention: [metricPaths.nrr.fr,"Mesurer la rétention du revenu","Measure revenue retention","Medir la retención de ingresos"],
  arpu: [metricPaths.arpu.fr,"Estimer le revenu par utilisateur","Estimate revenue per user","Estimar los ingresos por usuario"],
  deferred: [metricPaths.deferred.fr,"Répartir un abonnement annuel","Allocate annual subscription revenue","Periodificar una suscripción anual"],
  caf: [metricPaths.caf.fr,"Estimer la capacité d’autofinancement","Estimate French self-financing capacity","Estimar la capacidad de autofinanciación"],
  factoring: [metricPaths.factoring.fr,"Simuler une avance d’affacturage","Estimate a factoring advance","Simular un anticipo de factoring"],
  fund: [metricPaths.fund.fr,"Calculer le fonds de roulement","Calculate net working capital","Calcular el fondo de maniobra"],
  debt: [metricPaths.debt.fr,"Calculer la dette nette","Calculate net debt","Calcular la deuda neta"],
  capex: [metricPaths.capex.fr,"Comparer achat et location","Compare buying and renting","Comparar compra y alquiler"],
  fcf: [metricPaths.fcf.fr,"Calculer le free cash flow","Calculate free cash flow","Calcular el flujo de caja libre"],
  dscr: [metricPaths.dscr.fr,"Tester la couverture de la dette","Check debt coverage","Simular la cobertura de la deuda"],
  cost: [metricPaths.unit.fr,"Chiffrer le coût de revient","Work out unit cost","Calcular el coste unitario"],
  price: [metricPaths.markup.fr,"Distinguer marge et marque","Compare margin and markup","Comparar márgenes sobre ventas y coste"],
  gross: [metricPaths.gross.fr,"Calculer la marge brute","Calculate gross margin","Calcular el margen bruto"],
  cash: ["/ressources/blog/reduire-bfr-7-leviers-actionnables","Réduire son BFR","Reduce working capital needs","Reducir las necesidades de circulante"],
  budget: ["/ressources/blog/suivi-budgetaire-mensuel","Suivre le budget chaque mois","Track your monthly budget","Controlar el presupuesto mensual"],
  treasury: ["/services/previsionnel-tresorerie","Prévoir ses encaissements","Forecast cash receipts","Prever los cobros"],
  control: ["/services/controle-de-gestion-externalise","Analyser ses marges","Analyse your margins","Analizar los márgenes"],
  lab: ["/ressources/ia-finance#budget","Tester un devis dans le LAB IA","Test a quote in the AI LAB","Simular una compra en el LAB IA"],
  recurring: ["/ressources/glossaire/arr-mrr","Distinguer ARR et MRR","Compare ARR and MRR","Diferenciar ARR y MRR"],
  startup: ["/fractional-cfo-startups","Pilotage financier pour startups","Financial planning for startups","Gestión financiera para startups"],
  audit: ["/services/ma-due-diligence","Préparer une due diligence","Prepare for due diligence","Preparar la due diligence"],
  earnings: ["/ressources/glossaire/ebitda","Calculer l’EBITDA","Calculate EBITDA","Calcular el EBITDA"],
  threshold: [metricPaths.breakeven.fr,"Simuler le seuil de rentabilité","Calculate break-even sales","Calcular el umbral de rentabilidad"],
  cycle: [metricPaths.cycle.fr,"Calculer le cycle de trésorerie","Calculate the cash cycle","Calcular el ciclo de caja"],
  client: [metricPaths.dso.fr,"Calculer le délai client","Calculate DSO","Calcular el periodo de cobro"],
  supplier: [metricPaths.dpo.fr,"Calculer le délai fournisseur","Calculate DPO","Calcular el periodo de pago"],
  committed: [metricPaths.committed.fr,"Vérifier le budget engagé","Review committed costs","Revisar el gasto comprometido"],
};
const nextLinks: Record<Metric, (keyof typeof links)[]> = {
  quick:["current","ageing","treasury"],
  opmargin:["op","gross","control"],
  analytic:["allocation","budget","control"],
  standard:["cost","absorption","control"],
  deposit:["committed","receivables","treasury"],
  dilution:["ownership","safe","startup"],
  safe:["dilution","convertible","startup"],
  payback:["arpu","cohort","startup"],
  closing:["recon","cutoff","accrual"],
  matching:["trail","sod","lab"],
  creditline:["netcash","covenant","treasury"],
  absorption:["standard","cost","allocation","control"],
  flex:["fixed","committed","budget"],
  yearend:["rolling","committed","budget"],
  cohort:["retention","arpu","startup"],
  equity:["debt","ownership","audit"],
  adjusted:["earnings","equity","audit"],
  targetwc:["cycle","fund","cash"],
  sod:["recon","cutoff","lab"],
  trail:["matching","sod","accrual","lab"],
  netcash:["creditline","fund","current","treasury"],
  leverage:["fixed","threshold","control"],
  interest:["op","dscr","treasury"],
  cutoff:["trail","accrual","deferred","control"],
  covenant:["debt","earnings","audit"],
  rolling:["yearend","committed","sensitivity","budget"],
  receivables:["client","factoring","treasury"],
  allocation:["analytic","absorption","cost","gross","control"],
  discount:["supplier","cash","treasury"],
  forty:["recurring","fcf","startup"],
  day:["cost","price","control"], convert:["safe","ownership","debt","startup"],
  "cap-table":["dilution","convertible","audit","startup"], prepaid:["accrual","deferred","budget"],
  accrued:["cutoff","prepaid","committed","control"], fixed:["flex","marginal","threshold","zero"],
  safety:["leverage","threshold","sensitivity","control"], stock:["cycle","cash","fund"],
  sensitivity:["gross","safety","budget"], zero:["fixed","committed","lab"],
  payroll:["headcount","budget","people"], fte:["payroll","people"],
  caf:["op","cash","fcf"], marginal:["cost","price","control"], op:["opmargin","adjusted","earnings","roic","caf"],
  arpu:["payback","cohort","recurring","retention","deferred"], earn:["equity","earnings","debt","audit"],
  roic:["op","capex","control"], deferred:["arpu","recurring","prepaid","treasury"], current:["quick","fund","cycle","treasury"],
  factoring:["creditline","treasury","fund"], capex:["fcf","budget"], unit:["marginal","price","rates","control"],
  vesting:["ownership","startup","audit"], fund:["targetwc","cash","current","treasury"], markup:["threshold","gross"],
  gross:["allocation","cost","control"], dscr:["interest","debt","fcf","treasury"], recon:["closing","sod","netcash","treasury","budget"],
  fcf:["capex","dscr","treasury"],
  dso:["factoring","cash","treasury"], breakeven:["fixed","safety","budget","control"],
  dpo:["discount","cycle","treasury"], ageing:["receivables","client","cash"], cycle:["client","supplier","inventory","treasury"],
  contribution:["threshold","control"], variance:["rolling","committed","budget","control"],
  committed:["deposit","accrual","zero","lab","budget"], nrr:["forty","arpu","recurring","startup"], debt:["covenant","dscr","earnings","audit"],
};
const copy = {
  fr: ["Ressources","Glossaire","Exemple fictif","Télécharger la fiche Markdown"],
  en: ["Resources","Glossary","Illustrative example","Download the Markdown guide"],
  es: ["Recursos","Glosario","Ejemplo ficticio","Descargar la ficha en Markdown"],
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
  const labelIndex = {fr:1,en:2,es:3}[locale];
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
        {nextLinks[id].map(key => (
          <Link key={key} href={href(links[key][0])}>{links[key][labelIndex]}</Link>
        ))}
      </div>
    </article>
  </PageLayout>;
}
