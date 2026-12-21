import { INTL_LOCALE, type Locale } from "./i18n";
import type { Metric } from "./content/metric-routes";

export const models = {
  dso: {
    inputs: "€nn",
    defaults: [3600000, 55, 45],
    limits: [[360000, 18000000, 36000], [0, 120, 1], [0, 120, 1]],
    fr: ["Ventes annuelles TTC", "DSO actuel (jours)", "DSO cible (jours)", "Encours actuel", "Encours cible", "Variation d’encours", "Encours client à ventes constantes"],
    en: ["Annual sales incl. VAT", "Current DSO (days)", "Target DSO (days)", "Current balance", "Target balance", "Change in receivables", "Receivables at constant sales"],
    es: ["Ventas anuales con IVA", "PMC actual (días)", "PMC objetivo (días)", "Saldo actual", "Saldo objetivo", "Variación del saldo", "Saldo de clientes a ventas constantes"],
  },
  breakeven: {
    inputs: "€%€",
    defaults: [30000, 40, 4000],
    limits: [[1000, 100000, 500], [5, 100, 1], [0, 20000, 100]],
    fr: ["Frais fixes mensuels", "Taux de marge sur coûts variables", "Coût mensuel du poste", "Avant embauche", "Après embauche", "Hausse du seuil", "Ventes mensuelles HT au seuil de rentabilité"],
    en: ["Monthly fixed costs", "Contribution margin ratio", "Monthly employment cost", "Before hiring", "After hiring", "Rise in break-even sales", "Monthly break-even sales excl. VAT"],
    es: ["Costes fijos mensuales", "Margen de contribución", "Coste mensual del puesto", "Antes de contratar", "Después de contratar", "Aumento del umbral", "Ventas mensuales sin IVA en el punto muerto"],
  },
  dpo: {
    defaults: [1800000,50,40], limits: [[360000,18000000,36000],[0,120,1],[0,120,1]], inputs: "€nn",
    fr: ["Achats annuels TTC","DPO actuel (jours)","DPO cible (jours)","Crédit actuel","Crédit cible","Variation du crédit","Encours fournisseur à achats constants"],
    en: ["Annual purchases incl. VAT","Current DPO (days)","Target DPO (days)","Current payables","Target payables","Change in payables","Payables at constant purchases"],
    es: ["Compras anuales con IVA","PMP actual (días)","PMP objetivo (días)","Saldo actual","Saldo objetivo","Variación del saldo","Saldo pendiente con proveedores"],
  },
  ageing: {
    defaults: [60000,20000,10000], limits: [[0,150000,1000],[0,100000,1000],[0,100000,1000]], inputs: "€€€",
    fr: ["Non échu","Échu en litige","Échu sans litige","Encours total","Total échu","À relancer sans litige","Priorités de recouvrement"],
    en: ["Not yet due","Overdue and disputed","Overdue and undisputed","Total receivables","Total overdue","Ready to chase","Collection priorities"],
    es: ["Pendiente de vencimiento","Vencido en disputa","Vencido sin incidencias","Saldo total","Total vencido","Para reclamar sin incidencias","Prioridades de cobro"],
  },
  cycle: {
    defaults: [50,45,30], limits: [[0,150,1],[0,120,1],[0,120,1]], inputs: "nnn",
    fr: ["Stock (jours)","Délai client (jours)","Délai fournisseur (jours)","Stock et créances","Crédit fournisseur","Cycle net","Durée de financement"],
    en: ["Inventory days","Receivable days","Payable days","Inventory and receivables","Supplier credit","Net cycle","Financing period"],
    es: ["Días de inventario","Días de cobro","Días de pago","Inventario y cobro","Crédito de proveedores","Ciclo neto","Periodo de financiación"],
  },
  contribution: {
    defaults: [80,70,54,100], limits: [[1,250,1],[1,250,1],[0,200,1],[1,1000,1]], inputs: "€€€n",
    fr: ["Prix initial HT","Prix proposé HT","Coût variable unitaire","Quantité vendue","Marge initiale","Marge proposée","Écart de marge","Marge totale à volume constant"],
    en: ["Original price excl. VAT","Proposed price excl. VAT","Variable cost per unit","Units sold","Original margin","Proposed margin","Change in margin","Total contribution at constant volume"],
    es: ["Precio inicial sin IVA","Precio propuesto sin IVA","Coste variable unitario","Unidades vendidas","Margen inicial","Margen propuesto","Variación del margen","Contribución total a volumen constante"],
  },
  variance: {
    defaults: [100,50,120,55], limits: [[0,500,1],[0,200,1],[0,500,1],[0,200,1]], inputs: "n€n€",
    fr: ["Quantité prévue","Prix prévu","Quantité réelle","Prix réel","Effet volume","Effet prix","Écart total","Dépense réelle moins budget"],
    en: ["Budgeted units","Budgeted price","Actual units","Actual price","Volume effect","Price effect","Total variance","Actual spend less budget"],
    es: ["Unidades previstas","Precio previsto","Unidades reales","Precio real","Efecto cantidad","Efecto precio","Desviación total","Gasto real menos presupuesto"],
  },
  committed: {
    defaults: [12000,9000,2000,3000], limits: [[0,50000,500],[0,50000,500],[0,30000,500],[0,30000,500]], inputs: "€€€€",
    fr: ["Budget autorisé","Déjà facturé","Commandé non facturé","Nouveau devis","Disponible avant devis","Devis à valider","Solde après devis","Capacité d’engagement HT"],
    en: ["Approved budget","Invoiced to date","Ordered but not invoiced","New quote","Available before quote","Proposed order","Remaining after quote","Available budget excl. VAT"],
    es: ["Presupuesto aprobado","Ya facturado","Pedidos sin facturar","Nueva oferta","Disponible antes","Oferta pendiente","Saldo tras aceptar","Presupuesto disponible sin IVA"],
  },
  nrr: {
    defaults: [100000,10000,15000], limits: [[50000,300000,1000],[0,50000,1000],[0,100000,1000]], inputs: "€€€",
    fr: ["MRR initial","Résiliations et baisses","Extensions","MRR initial","MRR final","NRR","Clients présents au départ"],
    en: ["Opening MRR","Churn and downgrades","Expansion","Opening MRR","Closing MRR","NRR","Customers in the opening cohort"],
    es: ["MRR inicial","Bajas y reducciones","Ampliaciones","MRR inicial","MRR final","NRR","Clientes de la cohorte inicial"],
  },
  debt: {
    defaults: [500000,100000,20000], limits: [[0,2000000,5000],[0,800000,5000],[0,300000,1000]], inputs: "€€€",
    fr: ["Dette financière brute","Trésorerie disponible","Trésorerie bloquée","Tout le solde déduit","Disponible seul déduit","Écart de périmètre","Dette nette selon la trésorerie retenue"],
    en: ["Gross financial debt","Available cash","Restricted cash","All cash deducted","Only available cash deducted","Difference","Net debt under two cash definitions"],
    es: ["Deuda financiera bruta","Efectivo disponible","Efectivo restringido","Deduciendo todo","Solo el disponible","Diferencia","Deuda neta según el efectivo deducido"],
  },
} satisfies Record<Metric, {defaults:number[]; limits:number[][]; inputs:string} & Record<Locale,string[]>>;

// The three output rows are the two plotted measures and the labelled result.
export function comparison(id: Metric, [a,b,c,d]: number[]) {
  switch (id) {
    case "ageing": return [a+b+c, b+c, c];
    case "cycle": return [a+b, c, a+b-c];
    case "variance": return [(c-a)*b, (d-b)*c, c*d-a*b];
    case "committed": return [a-b-c, d, a-b-c-d];
    case "nrr": return [a, a-b+c, Math.round(1000*(a-b+c)/a)/10];
    case "debt": return [a-b-c, a-b, c];
    case "contribution": return [(a-c)*d, (b-c)*d, (b-a)*d];
    case "breakeven":
    case "dso":
    case "dpo": {
      const pair = id === "breakeven" ? [100*a/b, 100*(a+c)/b] : [a*b/360, a*c/360];
      const [before, after] = pair.map(Math.round);
      return [before,after,after-before];
    }
  }
}

export function resultText(id:Metric, locale:Locale, value:number, row:number) {
  if (id==="cycle") return value + {fr:" j",en:" d",es:" d"}[locale];
  if (id==="nrr" && row===2) return value.toLocaleString(INTL_LOCALE[locale])+(locale==="en"?"%":" %");
  return euros(locale).format(value);
}

export function euros(locale: Locale) {
  return new Intl.NumberFormat(INTL_LOCALE[locale],{style:"currency",currency:"EUR",maximumFractionDigits:0});
}
