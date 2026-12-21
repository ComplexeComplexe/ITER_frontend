import { readFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import type { Locale } from "../i18n";
import { comparison, resultText, models } from "../metric-model";
import { metricPaths, revision, type Metric } from "./metric-routes";

const site = "https://www.iteradvisors.com";
export const sources = {
  quick: ["Corporate Finance Institute","https://corporatefinanceinstitute.com/resources/accounting/quick-ratio-definition/"],
  opmargin: ["Corporate Finance Institute","https://corporatefinanceinstitute.com/resources/accounting/operating-profit-margin/"],
  analytic: ["Microsoft Learn","https://learn.microsoft.com/en-us/dynamics365/business-central/finance-about-cost-accounting"],
  standard: ["OpenStax","https://openstax.org/books/principles-managerial-accounting/pages/8-2-compute-and-evaluate-materials-variances"],
  deposit: ["IFRS Foundation","https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/"],
  dilution: ["Corporate Finance Institute","https://corporatefinanceinstitute.com/resources/equities/dilution/"],
  safe: ["Y Combinator","https://www.ycombinator.com/safe"],
  payback: ["Corporate Finance Institute","https://corporatefinanceinstitute.com/resources/valuation/cac-payback-period/"],
  closing: ["Oracle","https://docs.oracle.com/en/applications/jd-edwards/financials/9.2/eoaga/understanding-period-end-close-tasks.html"],
  matching: ["Microsoft Learn","https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/accounts-payable-invoice-matching"],
  creditline: ["Corporate Finance Institute","https://corporatefinanceinstitute.com/resources/commercial-lending/revolving-credit-facility/"],
  absorption: ["Corporate Finance Institute","https://corporatefinanceinstitute.com/resources/accounting/absorption-costing-guide/"],
  flex: ["ACCA","https://www.accaglobal.com/gb/en/student/exam-support-resources/fundamentals-exams-study-resources/f5/technical-articles/budgeting1.html"],
  yearend: ["Oracle","https://docs.oracle.com/en/cloud/saas/planning-budgeting-cloud/epbug/fin_trend_descriptions_100xa8257468.html"],
  cohort: ["Google Analytics","https://support.google.com/analytics/answer/12664847?hl=en"],
  equity: ["Corporate Finance Institute","https://corporatefinanceinstitute.com/resources/valuation/what-is-equity-value/"],
  adjusted: ["Corporate Finance Institute","https://corporatefinanceinstitute.com/resources/valuation/adjusted-ebitda/"],
  targetwc: ["Bpifrance Création","https://bpifrance-creation.fr/encyclopedie/reprendre-entreprise-etapes/diagnostiquer-evaluer/diagnostic-financier-reprise-titres"],
  sod: ["NIST","https://csrc.nist.gov/glossary/term/Separation_of_Duty"],
  trail: ["NIST","https://csrc.nist.gov/glossary/term/audit_trail"],
  netcash: ["Compta-Facile","https://www.compta-facile.com/tresorerie-nette-tn-definition-calcul-et-interet/"],
  leverage: ["Corporate Finance Institute","https://corporatefinanceinstitute.com/resources/financial-modeling/operating-financial-leverage/"],
  interest: ["Corporate Finance Institute","https://corporatefinanceinstitute.com/resources/commercial-lending/interest-coverage-ratio/"],
  cutoff: ["ACCA","https://www.accaglobal.com/gb/en/student/exam-support-resources/fundamentals-exams-study-resources/f8/technical-articles/assertions.htmlChapter.html"],
  covenant: ["Corporate Finance Institute","https://corporatefinanceinstitute.com/resources/commercial-lending/debt-covenants/"],
  rolling: ["ACCA","https://www.accaglobal.com/uk/en/student/exam-support-resources/fundamentals-exams-study-resources/f5/technical-articles/budgeting2.html"],
  receivables: ["ACCA","https://www.accaglobal.com/uk/en/student/exam-support-resources/fundamentals-exams-study-resources/f3/technical-articles/trade-receivables-and-revenue.html"],
  allocation: ["ACCA","https://www.accaglobal.com/gb/en/student/exam-support-resources/fundamentals-exams-study-resources/f5/technical-articles/ABC.html"],
  discount: ["ACCA","https://www.accaglobal.com/uk/en/student/exam-support-resources/fundamentals-exams-study-resources/f3/technical-articles/trade-receivables-and-revenue.html"],
  forty: ["Bessemer Venture Partners","https://www.bvp.com/atlas/the-rule-of-x"],
  dso: ["Banque de France", "https://www.banque-france.fr/index.php/system/files/2024-10/BDF254_4_Delais_paiements_web.pdf#page=15"],
  breakeven: ["Bpifrance Création", "https://bpifrance-creation.fr/seuil-rentabilite"],
  dpo: ["Banque de France","https://www.banque-france.fr/system/files/2024-10/BDF254_4_Delais_paiements_web.pdf#page=15"],
  ageing: ["Pennylane","https://help.pennylane.com/fr/articles/34394-utiliser-la-balance-agee"],
  cycle: ["ACCA","https://www.accaglobal.com/an/en/student/exam-support-resources/fundamentals-exams-study-resources/f9/technical-articles/wcm.html"],
  contribution: ["Bpifrance Création","https://bpifrance-creation.fr/taux-marge-couts-variables"],
  variance: ["ACCA","https://www.accaglobal.com/sg/en/student/exam-support-resources/fundamentals-exams-study-resources/f5/technical-articles/mat-yield.html"],
  committed: ["Oracle","https://docs.oracle.com/cd/E41948_01/fscm92pbh1/eng/fscm/fscc/task_CreatingandReviewingBudgetOverviewInquiries-9f22c4.html"],
  nrr: ["Stripe","https://stripe.com/fr/resources/more/net-revenue-retention"],
  debt: ["Corporate Finance Institute","https://corporatefinanceinstitute.com/resources/valuation/net-debt/"],
  factoring: ["Bpifrance Création","https://bpifrance-creation.fr/encyclopedie/financements/credits-a-court-terme/laffacturage-renforcer-tresorerie-lentreprise"],
  capex: ["Corporate Finance Institute","https://corporatefinanceinstitute.com/resources/career/most-confusing-corporate-finance-terms/"],
  unit: ["Bpifrance Création","https://bpifrance-creation.fr/encyclopedie/letude-marche/determiner-sa-strategie/comment-fixer-ses-prix-projet-creation"],
  vesting: ["Stripe","https://stripe.com/fr/resources/more/founder-vesting"],
  fund: ["Bpifrance Création","https://bpifrance-creation.fr/fonds-roulement"],
  markup: ["Bpifrance Création","https://bpifrance-creation.fr/taux-marque"],
  gross: ["Corporate Finance Institute","https://corporatefinanceinstitute.com/resources/accounting/gross-profit/"],
  dscr: ["Corporate Finance Institute","https://corporatefinanceinstitute.com/resources/commercial-lending/debt-service-coverage-ratio/"],
  recon: ["Corporate Finance Institute","https://corporatefinanceinstitute.com/resources/accounting/bank-reconciliation/"],
  fcf: ["Corporate Finance Institute","https://corporatefinanceinstitute.com/resources/valuation/fcf-formula-free-cash-flow/"],
  payroll: ["Insee","https://www.insee.fr/fr/metadonnees/definition/c1503"],
  fte: ["Eurostat","https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Glossary%3AFull-time_equivalent"],
  caf: ["Bpifrance Création","https://bpifrance-creation.fr/encyclopedie/previsions-financieres-business-plan/previsions-financieres/compte-resultat"],
  marginal: ["Corporate Finance Institute","https://corporatefinanceinstitute.com/resources/accounting/marginal-cost-formula/"],
  op: ["Bpifrance Création","https://bpifrance-creation.fr/resultat-dexploitation"],
  arpu: ["Stripe","https://stripe.com/fr/resources/more/what-is-average-revenue-per-user-why-it-matters-and-how-to-calculate-it"],
  earn: ["Bpifrance Création","https://bpifrance-creation.fr/sites/default/files/encyclopedie/file/01/1/38.protocole_accord.100011.pdf#page=2"],
  roic: ["Corporate Finance Institute","https://corporatefinanceinstitute.com/resources/accounting/return-on-invested-capital/"],
  deferred: ["Stripe","https://stripe.com/fr/resources/more/deferred-revenue-explained"],
  current: ["Corporate Finance Institute","https://corporatefinanceinstitute.com/resources/accounting/current-ratio-vs-quick-ratio/"],
  day: ["Shine","https://www.shine.fr/blog/fixation-tjm/"],
  convert: ["Investor.gov","https://www.investor.gov/introduction-investing/investing-basics/glossary/convertible-securities"],
  prepaid: ["Autorité des normes comptables","https://www.anc.gouv.fr/files/anc/files/1_Normes_fran%C3%A7aises/Plans%20comptables/2026/Plan-de-comptes-2026.pdf"],
  accrued: ["Compta Online","https://www.compta-online.com/comptabiliser-les-factures-non-parvenues-ou-fnp-ao3062"],
  "cap-table": ["Stripe","https://stripe.com/fr/resources/more/cap-tables-for-startups-explained-what-they-are-and-how-they-work"],
  fixed: ["Bpifrance Création","https://bpifrance-creation.fr/encyclopedie/previsions-financieres-business-plan/previsions-financieres/seuil-rentabilite"],
  safety: ["Corporate Finance Institute","https://corporatefinanceinstitute.com/resources/accounting/margin-of-safety-formula/"],
  stock: ["Corporate Finance Institute","https://corporatefinanceinstitute.com/resources/accounting/inventory-turnover/"],
  sensitivity: ["Corporate Finance Institute","https://corporatefinanceinstitute.com/resources/financial-modeling/what-is-sensitivity-analysis/"],
  zero: ["ACCA","https://www.accaglobal.com/gb/en/student/exam-support-resources/fundamentals-exams-study-resources/f5/technical-articles/budgeting4.html"],
};

export function metricFile(id: Metric, locale: Locale) {
  const path = join(process.cwd(),"lib/content/metrics",id+"."+locale+".md");
  const {data,content} = matter(readFileSync(path,"utf8"));
  const [intro,...rest] = content.trim().split("\n## ");
  if (!rest.length || ![data.name,data.title,data.summary,data.headline].every(x=>typeof x==="string"&&x.trim())) {
    throw new Error("Missing metric fields in "+path);
  }
  return { name:String(data.name), title:String(data.title), headline:String(data.headline),
    summary:String(data.summary), intro, detail:"## "+rest.join("\n## ") };
}

export function exportMetric(id: Metric, locale: Locale) {
  const {intro,detail,headline,summary} = metricFile(id,locale);
  const model = models[id], labels=model[locale];
  const offset = model.defaults.length;
  const example = {fr:"Exemple fictif",en:"Illustrative example",es:"Ejemplo ficticio"}[locale];
  return ["# "+headline, "[Iter Advisors]("+site+metricPaths[id][locale]+") · "+revision,summary,intro,
    ["| "+example+" | "+labels[offset+3]+" |","| --- | ---: |",
    ...comparison(id,model.defaults).map((v,i)=>"| "+labels[i+offset]+" | "+resultText(id,locale,v,i)+" |")].join("\n"),
    detail.replaceAll("](/", "](https://www.iteradvisors.com/"), "["+sources[id][0]+"]("+sources[id][1]+")"].join("\n\n")+"\n";
}
