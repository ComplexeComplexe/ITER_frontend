import type { Locale } from '../i18n';

export const metricPaths = {
  dso: {
    fr: "/ressources/glossaire/dso-delai-paiement-client",
    en: "/en/resources/glossary/days-sales-outstanding",
    es: "/es/recursos/glosario/periodo-medio-cobro",
  },
  breakeven: {
    fr: "/ressources/glossaire/seuil-rentabilite",
    en: "/en/resources/glossary/break-even-point",
    es: "/es/recursos/glosario/umbral-rentabilidad",
  },
  dpo: {
    fr: "/ressources/glossaire/dpo-delai-fournisseur",
    en: "/en/resources/glossary/days-payable-outstanding",
    es: "/es/recursos/glosario/periodo-medio-pago-proveedores",
  },
  ageing: {
    fr: "/ressources/glossaire/balance-agee",
    en: "/en/resources/glossary/aged-debtors-report",
    es: "/es/recursos/glosario/aging-de-clientes",
  },
  cycle: {
    fr: "/ressources/glossaire/cycle-conversion-tresorerie",
    en: "/en/resources/glossary/cash-conversion-cycle",
    es: "/es/recursos/glosario/ciclo-de-caja",
  },
  contribution: {
    fr: "/ressources/glossaire/marge-sur-couts-variables",
    en: "/en/resources/glossary/contribution-margin",
    es: "/es/recursos/glosario/margen-de-contribucion",
  },
  variance: {
    fr: "/ressources/glossaire/ecart-budgetaire",
    en: "/en/resources/glossary/budget-variance",
    es: "/es/recursos/glosario/desviaciones-presupuestarias",
  },
  committed: {
    fr: "/ressources/glossaire/budget-engage",
    en: "/en/resources/glossary/committed-costs",
    es: "/es/recursos/glosario/gasto-comprometido",
  },
  nrr: {
    fr: "/ressources/glossaire/nrr-retention-nette",
    en: "/en/resources/glossary/net-revenue-retention",
    es: "/es/recursos/glosario/retencion-neta-ingresos",
  },
  debt: {
    fr: "/ressources/glossaire/dette-nette",
    en: "/en/resources/glossary/net-debt",
    es: "/es/recursos/glosario/deuda-financiera-neta",
  },
  factoring: {
    fr: "/ressources/glossaire/affacturage",
    en: "/en/resources/glossary/invoice-factoring",
    es: "/es/recursos/glosario/factoring",
  },
  capex: {
    fr: "/ressources/glossaire/capex-opex",
    en: "/en/resources/glossary/capex-vs-opex",
    es: "/es/recursos/glosario/capex-y-opex",
  },
  unit: {
    fr: "/ressources/glossaire/cout-revient",
    en: "/en/resources/glossary/unit-cost",
    es: "/es/recursos/glosario/coste-unitario",
  },
  vesting: {
    fr: "/ressources/glossaire/vesting",
    en: "/en/resources/glossary/vesting-schedule",
    es: "/es/recursos/glosario/vesting",
  },
  fund: {
    fr: "/ressources/glossaire/fonds-roulement-net-global",
    en: "/en/resources/glossary/net-working-capital",
    es: "/es/recursos/glosario/fondo-de-maniobra",
  },
  markup: {
    fr: "/ressources/glossaire/taux-marge-taux-marque",
    en: "/en/resources/glossary/margin-vs-markup",
    es: "/es/recursos/glosario/margen-sobre-ventas-y-coste",
  },
  gross: {
    fr: "/ressources/glossaire/marge-brute",
    en: "/en/resources/glossary/gross-margin",
    es: "/es/recursos/glosario/margen-bruto",
  },
  dscr: {
    fr: "/ressources/glossaire/dscr",
    en: "/en/resources/glossary/debt-service-coverage-ratio",
    es: "/es/recursos/glosario/ratio-cobertura-servicio-deuda",
  },
  recon: {
    fr: "/ressources/glossaire/rapprochement-bancaire",
    en: "/en/resources/glossary/bank-reconciliation",
    es: "/es/recursos/glosario/conciliacion-bancaria",
  },
  fcf: {
    fr: "/ressources/glossaire/flux-tresorerie-disponible",
    en: "/en/resources/glossary/free-cash-flow",
    es: "/es/recursos/glosario/flujo-de-caja-libre",
  },
} as const;
export type Metric = keyof typeof metricPaths;
export const metrics = Object.keys(metricPaths) as Metric[];
export const revision = "2026-12-21";

export function metricSlug(id: Metric, locale: Locale) {
  return metricPaths[id][locale].split("/").at(-1)!;
}

export function findMetric(slug: string, locale: Locale) {
  return metrics.find(id => metricSlug(id, locale) === slug);
}
