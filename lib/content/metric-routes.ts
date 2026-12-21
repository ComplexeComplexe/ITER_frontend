import type { Locale } from '../i18n';

export const metricPaths = {
  quick: {
    fr: "/ressources/glossaire/ratio-liquidite-reduite",
    en: "/en/resources/glossary/quick-ratio",
    es: "/es/recursos/glosario/prueba-acida",
  },
  opmargin: {
    fr: "/ressources/glossaire/marge-operationnelle",
    en: "/en/resources/glossary/operating-profit-margin",
    es: "/es/recursos/glosario/margen-operativo",
  },
  analytic: {
    fr: "/ressources/glossaire/plan-analytique",
    en: "/en/resources/glossary/cost-centre-accounting",
    es: "/es/recursos/glosario/centros-de-coste",
  },
  standard: {
    fr: "/ressources/glossaire/cout-standard",
    en: "/en/resources/glossary/standard-costing",
    es: "/es/recursos/glosario/coste-estandar",
  },
  deposit: {
    fr: "/ressources/glossaire/acompte-client",
    en: "/en/resources/glossary/customer-deposit",
    es: "/es/recursos/glosario/anticipo-de-clientes",
  },
  dilution: {
    fr: "/ressources/glossaire/dilution-capital",
    en: "/en/resources/glossary/equity-dilution",
    es: "/es/recursos/glosario/dilucion-acciones",
  },
  safe: {
    fr: "/ressources/glossaire/safe-post-money",
    en: "/en/resources/glossary/post-money-safe",
    es: "/es/recursos/glosario/contrato-safe-post-money",
  },
  payback: {
    fr: "/ressources/glossaire/delai-recuperation-cac",
    en: "/en/resources/glossary/cac-payback-period",
    es: "/es/recursos/glosario/periodo-recuperacion-cac",
  },
  closing: {
    fr: "/ressources/glossaire/cloture-mensuelle",
    en: "/en/resources/glossary/month-end-close",
    es: "/es/recursos/glosario/cierre-mensual-contable",
  },
  matching: {
    fr: "/ressources/glossaire/rapprochement-commande-livraison-facture",
    en: "/en/resources/glossary/three-way-matching",
    es: "/es/recursos/glosario/cotejo-tres-vias",
  },
  creditline: {
    fr: "/ressources/glossaire/ligne-credit-renouvelable-entreprise",
    en: "/en/resources/glossary/revolving-credit-facility",
    es: "/es/recursos/glosario/poliza-credito",
  },
  absorption: {
    fr: "/ressources/glossaire/cout-complet",
    en: "/en/resources/glossary/absorption-costing",
    es: "/es/recursos/glosario/coste-completo",
  },
  flex: {
    fr: "/ressources/glossaire/budget-flexible",
    en: "/en/resources/glossary/flexible-budget",
    es: "/es/recursos/glosario/presupuesto-flexible",
  },
  yearend: {
    fr: "/ressources/glossaire/atterrissage-budgetaire",
    en: "/en/resources/glossary/year-end-forecast",
    es: "/es/recursos/glosario/prevision-cierre",
  },
  cohort: {
    fr: "/ressources/glossaire/analyse-cohorte",
    en: "/en/resources/glossary/cohort-analysis",
    es: "/es/recursos/glosario/analisis-cohortes",
  },
  equity: {
    fr: "/ressources/glossaire/valeur-entreprise-valeur-titres",
    en: "/en/resources/glossary/enterprise-value-vs-equity-value",
    es: "/es/recursos/glosario/valor-empresa-valor-acciones",
  },
  adjusted: {
    fr: "/ressources/glossaire/ebitda-retraite",
    en: "/en/resources/glossary/adjusted-ebitda",
    es: "/es/recursos/glosario/ebitda-ajustado",
  },
  targetwc: {
    fr: "/ressources/glossaire/bfr-normatif",
    en: "/en/resources/glossary/normalised-working-capital",
    es: "/es/recursos/glosario/fondo-maniobra-operativo",
  },
  sod: {
    fr: "/ressources/glossaire/separation-taches",
    en: "/en/resources/glossary/segregation-of-duties",
    es: "/es/recursos/glosario/segregacion-funciones",
  },
  trail: {
    fr: "/ressources/glossaire/piste-audit",
    en: "/en/resources/glossary/audit-trail",
    es: "/es/recursos/glosario/pista-auditoria",
  },
  netcash: {
    fr: "/ressources/glossaire/tresorerie-nette",
    en: "/en/resources/glossary/net-cash-position",
    es: "/es/recursos/glosario/posicion-tesoreria",
  },
  leverage: {
    fr: "/ressources/glossaire/levier-operationnel",
    en: "/en/resources/glossary/operating-leverage",
    es: "/es/recursos/glosario/apalancamiento-operativo",
  },
  interest: {
    fr: "/ressources/glossaire/ratio-couverture-interets",
    en: "/en/resources/glossary/interest-coverage-ratio",
    es: "/es/recursos/glosario/ratio-cobertura-intereses",
  },
  cutoff: {
    fr: "/ressources/glossaire/cut-off-comptable",
    en: "/en/resources/glossary/accounting-cut-off",
    es: "/es/recursos/glosario/corte-operaciones-cierre-contable",
  },
  covenant: {
    fr: "/ressources/glossaire/covenant-bancaire",
    en: "/en/resources/glossary/financial-covenants",
    es: "/es/recursos/glosario/covenants-financieros",
  },
  rolling: {
    fr: "/ressources/glossaire/rolling-forecast",
    en: "/en/resources/glossary/rolling-forecast",
    es: "/es/recursos/glosario/prevision-continua",
  },
  receivables: {
    fr: "/ressources/glossaire/encours-client",
    en: "/en/resources/glossary/trade-receivables",
    es: "/es/recursos/glosario/saldo-clientes",
  },
  allocation: {
    fr: "/ressources/glossaire/comptabilite-analytique",
    en: "/en/resources/glossary/cost-accounting",
    es: "/es/recursos/glosario/contabilidad-analitica",
  },
  discount: {
    fr: "/ressources/glossaire/escompte-reglement",
    en: "/en/resources/glossary/early-payment-discount",
    es: "/es/recursos/glosario/descuento-pronto-pago",
  },
  forty: {
    fr: "/ressources/glossaire/regle-des-40-saas",
    en: "/en/resources/glossary/rule-of-40",
    es: "/es/recursos/glosario/regla-del-40-saas",
  },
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
  payroll: {
    fr: "/ressources/glossaire/masse-salariale",
    en: "/en/resources/glossary/gross-payroll",
    es: "/es/recursos/glosario/masa-salarial",
  },
  fte: {
    fr: "/ressources/glossaire/equivalent-temps-plein",
    en: "/en/resources/glossary/full-time-equivalent",
    es: "/es/recursos/glosario/equivalente-tiempo-completo",
  },
  caf: {
    fr: "/ressources/glossaire/capacite-autofinancement",
    en: "/en/resources/glossary/self-financing-capacity",
    es: "/es/recursos/glosario/capacidad-autofinanciacion",
  },
  marginal: {
    fr: "/ressources/glossaire/cout-marginal",
    en: "/en/resources/glossary/marginal-cost",
    es: "/es/recursos/glosario/coste-marginal",
  },
  op: {
    fr: "/ressources/glossaire/resultat-exploitation",
    en: "/en/resources/glossary/operating-profit",
    es: "/es/recursos/glosario/resultado-explotacion",
  },
  arpu: {
    fr: "/ressources/glossaire/arpu",
    en: "/en/resources/glossary/arpu",
    es: "/es/recursos/glosario/arpu",
  },
  earn: {
    fr: "/ressources/glossaire/earn-out",
    en: "/en/resources/glossary/earn-out",
    es: "/es/recursos/glosario/earn-out",
  },
  roic: {
    fr: "/ressources/glossaire/rentabilite-capitaux-investis",
    en: "/en/resources/glossary/return-on-invested-capital",
    es: "/es/recursos/glosario/rentabilidad-capital-invertido",
  },
  deferred: {
    fr: "/ressources/glossaire/produits-constates-avance",
    en: "/en/resources/glossary/deferred-revenue",
    es: "/es/recursos/glosario/ingresos-anticipados",
  },
  current: {
    fr: "/ressources/glossaire/liquidite-generale",
    en: "/en/resources/glossary/current-ratio",
    es: "/es/recursos/glosario/ratio-liquidez",
  },
  day: {
    fr: "/ressources/glossaire/taux-journalier-moyen",
    en: "/en/resources/glossary/day-rate-calculator",
    es: "/es/recursos/glosario/precio-hora-freelance",
  },
  convert: {
    fr: "/ressources/glossaire/obligation-convertible",
    en: "/en/resources/glossary/convertible-bonds",
    es: "/es/recursos/glosario/bonos-convertibles",
  },
  prepaid: {
    fr: "/ressources/glossaire/charges-constatees-avance",
    en: "/en/resources/glossary/prepayments",
    es: "/es/recursos/glosario/gastos-anticipados",
  },
  accrued: {
    fr: "/ressources/glossaire/factures-non-parvenues",
    en: "/en/resources/glossary/accrued-expenses",
    es: "/es/recursos/glosario/facturas-pendientes-de-recibir",
  },
  "cap-table": {
    fr: "/ressources/glossaire/cap-table",
    en: "/en/resources/glossary/cap-table",
    es: "/es/recursos/glosario/cap-table",
  },
  fixed: {
    fr: "/ressources/glossaire/charges-fixes-variables",
    en: "/en/resources/glossary/fixed-and-variable-costs",
    es: "/es/recursos/glosario/costes-fijos-y-variables",
  },
  safety: {
    fr: "/ressources/glossaire/marge-securite",
    en: "/en/resources/glossary/margin-of-safety",
    es: "/es/recursos/glosario/margen-de-seguridad",
  },
  stock: {
    fr: "/ressources/glossaire/rotation-stocks",
    en: "/en/resources/glossary/inventory-turnover",
    es: "/es/recursos/glosario/rotacion-inventarios",
  },
  sensitivity: {
    fr: "/ressources/glossaire/analyse-sensibilite",
    en: "/en/resources/glossary/sensitivity-analysis",
    es: "/es/recursos/glosario/analisis-sensibilidad",
  },
  zero: {
    fr: "/ressources/glossaire/budget-base-zero",
    en: "/en/resources/glossary/zero-based-budgeting",
    es: "/es/recursos/glosario/presupuesto-base-cero",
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
