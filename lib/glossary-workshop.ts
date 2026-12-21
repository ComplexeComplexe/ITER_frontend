import { INTL_LOCALE, type Locale } from "./i18n";

export type Unit = "eur" | "count" | "percent" | "ratio" | "months";
type Field = [initial: number, min: number, max: number, step: number, unit: Unit];
type Calculation = {
  fields: Field[];
  units: [Unit, Unit, Unit];
  solve: (values: number[]) => [number, number | null, number | null];
};

export const calculations = {
  "besoin-fonds-roulement-bfr": {
    fields: [[60000,0,180000,1000,"eur"], [90000,0,240000,1000,"eur"], [80000,0,240000,1000,"eur"]],
    units: ["eur","eur","eur"],
    solve: ([stock, clients, suppliers]) => [stock + clients, suppliers, stock + clients - suppliers],
  },
  ebitda: {
    fields: [[75000,-150000,300000,1000,"eur"], [25000,0,150000,1000,"eur"]],
    units: ["eur","eur","eur"],
    solve: ([ebit, da]) => [ebit, da, ebit + da],
  },
  "cac-ltv": {
    fields: [[18000,500,60000,500,"eur"], [30,1,100,1,"count"], [60,5,300,5,"eur"], [2,0,20,0.5,"percent"]],
    units: ["eur","eur","ratio"],
    solve: ([cost, acquired, margin, churn]) => {
      const cac = cost / acquired;
      // At zero churn the constant-loss model has no finite lifetime.
      const ltv = churn ? margin * 100 / churn : null;
      return [cac, ltv, ltv !== null ? ltv / cac : null];
    },
  },
  "cash-burn-runway": {
    fields: [[760000,0,2000000,10000,"eur"], [140000,0,300000,5000,"eur"], [45000,0,300000,5000,"eur"]],
    units: ["eur","eur","months"],
    solve: ([cash, paid, received]) => [paid, received, paid > received ? cash / (paid - received) : null],
  },
  "arr-mrr": {
    fields: [[8000,0,50000,500,"eur"], [24000,0,240000,1200,"eur"]],
    units: ["eur","eur","eur"],
    solve: ([monthly, annual]) => [monthly, annual / 12, monthly * 12 + annual],
  },
  "churn-rate": {
    fields: [[200,1,1000,1,"count"], [8,0,200,1,"count"]],
    units: ["count","count","percent"],
    solve: ([opening, lost]) => [opening, lost, lost * 100 / opening],
  },
  "run-rate": {
    fields: [[85000,0,250000,1000,"eur"], [15000,0,85000,1000,"eur"]],
    units: ["eur","eur","eur"],
    solve: ([total, oneOff]) => [total * 12, oneOff * 12, (total - oneOff) * 12],
  },
  "bspce-bsa": {
    fields: [[100000,1000,500000,1000,"count"], [10000,0,100000,1000,"count"]],
    units: ["count","count","percent"],
    solve: ([shares, issued]) => [shares, shares + issued, issued * 100 / (shares + issued)],
  },
  "controle-de-gestion": {
    fields: [[1000,0,3000,10,"count"], [50,1,150,1,"eur"], [900,0,3000,10,"count"], [54,1,150,1,"eur"]],
    units: ["eur","eur","eur"],
    solve: ([q0, p0, q1, p1]) => [(q1 - q0) * p0, (p1 - p0) * q1, q1 * p1 - q0 * p0],
  },
} satisfies Record<string, Calculation>;

export type CalculationId = keyof typeof calculations;
export type DecisionId = "cfo" | "fractional-cfo" | "drh-externalise";
export type WorkshopId = CalculationId | DecisionId;
export function isCalculation(id: WorkshopId): id is CalculationId {
  return Object.hasOwn(calculations, id);
}

export function maximum(id: CalculationId, i: number, values: number[]) {
  if (i === 1 && (id === "churn-rate" || id === "run-rate")) return values[0];
  return calculations[id].fields[i][2];
}

export function formatValue(locale: Locale, unit: Unit, n: number | null) {
  if (n === null || !Number.isFinite(n)) return ({fr:"Non estimable",en:"Cannot estimate",es:"No estimable"})[locale];
  const format = (options: Intl.NumberFormatOptions) => new Intl.NumberFormat(INTL_LOCALE[locale], options);
  if (unit === "eur") return format({style:"currency",currency:"EUR",maximumFractionDigits:2, minimumFractionDigits:0}).format(n);
  if (unit === "percent") return format({style:"percent",maximumFractionDigits:2}).format(n / 100);
  if (unit === "months") return format({style:"unit",unit:"month",unitDisplay:"long",maximumFractionDigits:2}).format(n);
  return format({maximumFractionDigits:2}).format(n) + (unit === "ratio" ? "×" : "");
}
