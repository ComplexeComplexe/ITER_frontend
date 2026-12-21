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
