import type { Locale } from "@/lib/i18n";
import CopyBudget from "./CopyBudget";

const copy = {
  fr: {
    title: "Budget commercial du trimestre avant et après réception d’une facture de 3 000 €",
    labels: ["Étape", "Budget", "Charges", "Commandes", "Disponible"],
    stages: ["Avant", "Après"],
  },
  en: {
    title: "Quarterly sales budget before and after a €3,000 invoice arrives",
    labels: ["Stage", "Budget", "Actuals", "Open orders", "Available"],
    stages: ["Before", "After"],
  },
  es: {
    title: "Presupuesto comercial trimestral antes y después de recibir una factura de 3.000 €",
    labels: ["Momento", "Presupuesto", "Gastos", "Pedidos", "Disponible"],
    stages: ["Antes", "Después"],
  },
};

export default function BudgetExample({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const budget = 50000, posted = 31000, open = 12000, invoice = 3000;
  const money = new Intl.NumberFormat({ fr: "fr-FR", en: "en-GB", es: "es-ES" }[locale], {
    style: "currency", currency: "EUR", maximumFractionDigits: 0,
  });
  const rows = [
    [budget, budget],
    [posted, posted + invoice],
    [open, open - invoice],
    [budget - posted - open, budget - (posted + invoice) - (open - invoice)],
  ];
  // Only fixed labels, numbers and formulas are copied. Never interpolate visitor input.
  const inputLabel = { fr: "Facture à saisir", en: "Invoice amount", es: "Importe de la factura" }[locale];
  const excel = [
    [...t.labels, inputLabel],
    [t.stages[0], budget, posted, open, "=B2-C2-D2", invoice],
    [t.stages[1], "=B2", "=C2+F2", "=D2-F2", "=B3-C3-D3", ""],
  ];
  return (
    <>
      <div className="prose-table-wrapper">
        <table className="tabular-nums max-sm:[&_td]:px-1! max-sm:[&_th]:px-1! max-sm:text-sm!">
          <caption className="text-left font-medium p-3">{t.title}</caption>
          <thead><tr>
            <th scope="col">{t.labels[0]}</th>
            {t.stages.map(stage => <th scope="col" className="text-right!" key={stage}>{stage}</th>)}
          </tr></thead>
          <tbody>{rows.map((row, i) => <tr key={t.labels[i+1]} className="last:bg-iter-violet-light last:font-semibold">
            <th scope="row" className="text-left px-4 font-medium">{t.labels[i+1]}</th>
            {row.map((value, j) => <td key={t.stages[j]} className="text-right whitespace-nowrap">{money.format(value)}</td>)}
          </tr>)}</tbody>
        </table>
      </div>
      <CopyBudget locale={locale} rows={excel.map(row => row.join("\t")).join("\n")} />
    </>
  );
}
