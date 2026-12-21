import { INTL_LOCALE, type Locale } from "./i18n";
import type { Metric } from "./content/metric-routes";

export const models = {
  dso: {
    defaults: [3600000, 55, 45],
    limits: [[360000, 18000000, 36000], [0, 120, 1], [0, 120, 1]],
    fr: ["Ventes annuelles TTC", "DSO actuel (jours)", "DSO cible (jours)", "Encours actuel", "Encours cible", "Variation d’encours", "Encours client à ventes constantes"],
    en: ["Annual sales incl. VAT", "Current DSO (days)", "Target DSO (days)", "Current balance", "Target balance", "Change in receivables", "Receivables at constant sales"],
    es: ["Ventas anuales con IVA", "PMC actual (días)", "PMC objetivo (días)", "Saldo actual", "Saldo objetivo", "Variación del saldo", "Saldo de clientes a ventas constantes"],
  },
  breakeven: {
    defaults: [30000, 40, 4000],
    limits: [[1000, 100000, 500], [5, 100, 1], [0, 20000, 100]],
    fr: ["Frais fixes mensuels", "Taux de marge sur coûts variables", "Coût mensuel du poste", "Avant embauche", "Après embauche", "Hausse du seuil", "Ventes mensuelles HT au seuil de rentabilité"],
    en: ["Monthly fixed costs", "Contribution margin ratio", "Monthly employment cost", "Before hiring", "After hiring", "Rise in break-even sales", "Monthly break-even sales excl. VAT"],
    es: ["Costes fijos mensuales", "Margen de contribución", "Coste mensual del puesto", "Antes de contratar", "Después de contratar", "Aumento del umbral", "Ventas mensuales sin IVA en el punto muerto"],
  },
};

export function comparison(id: Metric, [a,b,c]: number[]) {
  const values = id === "dso" ? [a*b/360, a*c/360] : [100*a/b, 100*(a+c)/b];
  const [before, after] = values.map(Math.round);
  return [before, after, after-before];
}

export function euros(locale: Locale) {
  return new Intl.NumberFormat(INTL_LOCALE[locale],{style:"currency",currency:"EUR",maximumFractionDigits:0});
}
