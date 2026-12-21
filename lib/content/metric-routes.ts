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
