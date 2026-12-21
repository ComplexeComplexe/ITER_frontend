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
  factoring: {
    defaults: [100000,10,1000], limits: [[10000,300000,1000],[0,30,1],[0,3000,50]], inputs: "€%€",
    fr: ["Factures cédées","Retenue de garantie","Frais prélevés","Montant cédé","Avance avant frais","Versement immédiat","À la cession"],
    en: ["Invoices assigned","Reserve rate","Upfront fees","Face value","Advance before fees","Cash received today","On assignment"],
    es: ["Facturas cedidas","Retención en garantía","Gastos iniciales","Importe cedido","Anticipo antes de gastos","Ingreso inmediato","Al ceder las facturas"],
  },
  capex: {
    defaults: [30000,1000,36,100], limits: [[5000,90000,500],[300,3000,50],[1,84,1],[0,500,10]], inputs: "€€n€",
    fr: ["Prix d’achat","Location mensuelle","Durée en mois","Entretien mensuel si achat","Achat et entretien","Location tout compris","Location moins achat","Décaissements cumulés"],
    en: ["Purchase price","Monthly rental","Months","Monthly upkeep if bought","Purchase and upkeep","All-inclusive rental","Rental less ownership","Cumulative cash outflows"],
    es: ["Precio de compra","Alquiler mensual","Meses","Mantenimiento mensual si se compra","Compra y mantenimiento","Alquiler con todo incluido","Alquiler menos compra","Pagos acumulados"],
  },
  unit: {
    defaults: [1000,20,100], limits: [[0,5000,50],[1,100,1],[10,500,10]], inputs: "€€n",
    fr: ["Réglage du lot","Coût variable unitaire","Unités conformes","Réglage par unité","Coût variable unitaire","Coût de revient unitaire","Coûts par unité conforme"],
    en: ["Batch setup","Variable cost per unit","Saleable units","Setup per unit","Variable cost per unit","Unit cost","Cost per saleable unit"],
    es: ["Preparación del lote","Coste variable unitario","Unidades aptas","Preparación por unidad","Coste variable unitario","Coste unitario","Coste por unidad apta"],
  },
  vesting: {
    defaults: [4800,48,18], limits: [[240,24000,240],[12,60,12],[0,60,1]], inputs: "nnn",
    fr: ["Options attribuées","Durée en mois","Mois révolus","Options attribuées","Options non acquises","Options acquises","Après application du seuil de 12 mois"],
    en: ["Options granted","Vesting term in months","Completed months","Options granted","Unvested options","Vested options","With a 12-month cliff"],
    es: ["Opciones concedidas","Duración en meses","Meses completos","Opciones concedidas","Opciones pendientes","Opciones consolidadas","Con un periodo mínimo de 12 meses"],
  },
  fund: {
    defaults: [700000,560000,170000], limits: [[100000,1500000,10000],[0,1200000,10000],[-200000,500000,5000]], inputs: "€€€",
    fr: ["Ressources stables","Emplois stables","BFR total","Fonds de roulement","BFR","Trésorerie nette","Équilibre du bilan"],
    en: ["Long-term funding","Non-current assets","Net short-term needs excluding cash and bank overdrafts","Net working capital","Net funding requirement","Net cash","Balance sheet funding"],
    es: ["Recursos permanentes","Activo no corriente","Necesidades netas sin tesorería ni descubiertos","Fondo de maniobra","Necesidades netas","Tesorería neta","Equilibrio del balance"],
  },
  markup: {
    defaults: [60,100], limits: [[1,200,1],[1,300,1]], inputs: "€€",
    fr: ["Coût d’achat HT","Prix de vente HT","Taux de marge sur coût","Taux de marque sur vente","Marge par vente","Deux bases de calcul"],
    en: ["Purchase cost ex VAT","Selling price ex VAT","Markup on cost","Margin on sales","Profit per item before overheads","Two denominators"],
    es: ["Coste de compra sin IVA","Precio de venta sin IVA","Margen sobre coste","Margen sobre ventas","Margen por unidad","Dos bases de cálculo"],
  },
  gross: {
    defaults: [200000,30000,120000,40000], limits: [[10000,500000,1000],[0,100000,1000],[100000,300000,1000],[0,100000,1000]], inputs: "€€€€",
    fr: ["Ventes nettes HT","Stock initial","Achats nets","Stock final","Ventes nettes","Coût des ventes","Marge brute en %","Résultat commercial"],
    en: ["Net sales ex VAT","Opening stock","Net purchases","Closing stock","Net sales","Cost of goods sold","Gross margin","Trading results"],
    es: ["Ventas netas sin IVA","Existencias iniciales","Compras netas","Existencias finales","Ventas netas","Coste de ventas","Margen bruto en %","Resultado comercial"],
  },
  dscr: {
    defaults: [120000,80000,20000], limits: [[0,400000,1000],[1000,250000,1000],[0,50000,500]], inputs: "€€€",
    fr: ["Flux disponible pour la dette","Capital à rembourser","Intérêts à payer","Flux disponible","Service de la dette","DSCR","Couverture sur la période"],
    en: ["Cash available for debt service","Principal due","Interest due","Available cash flow","Debt service","DSCR","Coverage for the period"],
    es: ["Flujo disponible para la deuda","Principal a devolver","Intereses a pagar","Flujo disponible","Servicio de la deuda","DSCR","Cobertura del periodo"],
  },
  recon: {
    defaults: [85000,4000,1000,81500], limits: [[-50000,200000,500],[0,25000,100],[0,25000,100],[-50000,200000,500]], inputs: "€€€€",
    fr: ["Solde du relevé","Paiements en transit","Encaissements en transit","Solde comptable","Relevé ajusté","Comptabilité","Écart à justifier","Au jour de clôture"],
    en: ["Bank statement balance","Outstanding payments","Deposits in transit","Ledger balance","Adjusted statement","Ledger","Unexplained difference","At period end"],
    es: ["Saldo del extracto","Pagos en tránsito","Cobros en tránsito","Saldo contable","Extracto ajustado","Contabilidad","Diferencia pendiente","A fecha de cierre"],
  },
  fcf: {
    defaults: [180000,65000], limits: [[-100000,400000,1000],[0,300000,1000]], inputs: "€€",
    fr: ["Flux de trésorerie d’exploitation","Investissements payés","Flux d’exploitation","Investissements","Free cash flow","Trésorerie générée sur la période"],
    en: ["Operating cash flow","Capital expenditure paid","Operating cash flow","Capital expenditure","Free cash flow","Cash generated in the period"],
    es: ["Flujo de caja operativo","Inversión pagada","Flujo operativo","Inversión","Flujo de caja libre","Caja generada en el periodo"],
  },
} satisfies Record<Metric, {defaults:number[]; limits:number[][]; inputs:string} & Record<Locale,string[]>>;

// The three output rows are the two plotted measures and the labelled result.
export function comparison(id: Metric, [a,b,c,d]: number[]) {
  switch (id) {
    case "factoring": {
      const advance = a*(100-b)/100;
      return [a,advance,advance-c];
    }
    case "capex": return [a+c*d,b*c,b*c-a-c*d];
    case "unit": return [a/c,b,a/c+b];
    case "vesting": {
      const vested = c<12 ? 0 : Math.floor(a*Math.min(c,b)/b);
      return [a,a-vested,vested];
    }
    case "fund": return [a-b,c,a-b-c];
    case "markup": return [100*(b-a)/a,100*(b-a)/b,b-a];
    case "gross": return [a,b+c-d,100*(a-b-c+d)/a];
    case "dscr": return [a,b+c,a/(b+c)];
    case "recon": return [a-b+c,d,a-b+c-d];
    case "fcf": return [a,b,a-b];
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
  if (id==="vesting") return value.toLocaleString(INTL_LOCALE[locale]);
  if (id==="unit") return value.toLocaleString(INTL_LOCALE[locale],{style:"currency",currency:"EUR"});
  if (id==="dscr" && row===2) return value.toLocaleString(INTL_LOCALE[locale],{maximumFractionDigits:3})+" ×";
  if ((id==="markup" && row<2) || (id==="gross" && row===2))
    return value.toLocaleString(INTL_LOCALE[locale],{maximumFractionDigits:1})+(locale==="en"?"%":" %");
  if (id==="cycle") return value + {fr:" j",en:" d",es:" d"}[locale];
  if (id==="nrr" && row===2) return value.toLocaleString(INTL_LOCALE[locale])+(locale==="en"?"%":" %");
  return euros(locale).format(value);
}

export function euros(locale: Locale) {
  return new Intl.NumberFormat(INTL_LOCALE[locale],{style:"currency",currency:"EUR",maximumFractionDigits:0});
}
