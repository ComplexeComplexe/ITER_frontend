import type { Locale } from "@/lib/i18n";

const oracle = "https://docs.oracle.com/en-us/iaas/releasenotes/billing/oracle-cloud-universal-credits-for-eligible-oracle-cloud-services.htm";

const copy = {
  fr: {
    title: "Peut-on consacrer 5 000 € de crédits cloud à un pilote IA ?",
    intro: "Dans cet exemple fictif, non. L’équipe veut tester la lecture automatique des factures. La console affiche encore 12 000 € de crédits, mais l’hébergement et les bases de données puisent dans la même enveloppe.",
    columns: ["D’ici la fin du contrat", "Montant"],
    rows: ["Solde affiché aujourd’hui", "Consommation prévue des services existants", "Disponible pour le pilote, sans marge de sécurité"],
    decision: "Limitez le test à 3 000 € ou faites valider les 2 000 € manquants avant de le lancer.",
    check: "Pour estimer les 9 000 €, projetez la consommation mensuelle de chaque service jusqu’à la fin du contrat. Si une commande couvre déjà une partie de cette consommation, comptez-la une seule fois.",
    source: "Oracle réserve ses crédits mutualisés à certains clients",
    terms: "Vérifiez dans votre contrat que le service IA est couvert sur la même période et comment le fournisseur facture un éventuel dépassement.",
  },
  en: {
    title: "Can we spend €5,000 in cloud credits on an AI pilot?",
    intro: "In this hypothetical example, no. The team wants to test AI for invoice capture. The dashboard shows €12,000 in unused credits, but hosting and database services draw on the same balance.",
    columns: ["Through the end of the contract", "Amount"],
    rows: ["Balance today", "Forecast usage of existing services", "Available for the pilot before any contingency allowance"],
    decision: "Cap the pilot at €3,000 or get approval for the €2,000 shortfall before you start.",
    check: "To estimate the €9,000, project monthly usage for each service through the end of the contract. If a purchase order already covers some of that usage, count it only once.",
    source: "Oracle offers pooled credits to selected customers",
    terms: "Check that your contract covers the AI service for the same period and see how the provider would bill any overage.",
  },
  es: {
    title: "¿Podemos dedicar 5.000 € en créditos en la nube a un piloto de IA?",
    intro: "En este ejemplo ficticio, no. El equipo quiere probar la lectura automática de facturas. La consola muestra un saldo de 12.000 €, pero el alojamiento y las bases de datos consumen esos mismos créditos.",
    columns: ["Hasta el fin del contrato", "Importe"],
    rows: ["Saldo actual", "Consumo previsto de los servicios en uso", "Disponible para el piloto sin margen de seguridad"],
    decision: "Limite la prueba a 3.000 € o solicite autorización para los 2.000 € que faltan antes de empezar.",
    check: "Para estimar los 9.000 €, proyecte el consumo mensual de cada servicio hasta el fin del contrato. Si un pedido ya cubre parte de ese consumo, cuéntelo una sola vez.",
    source: "Oracle ofrece créditos compartidos a determinados clientes",
    terms: "Compruebe en el contrato si el servicio de IA está cubierto durante el mismo periodo y cómo se facturaría un posible exceso de consumo.",
  },
};

export function cloudBudgetHeading(locale: Locale) {
  return { id: "budget-ia", label: copy[locale].title };
}

export default function CloudBudgetExample({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const { id, label } = cloudBudgetHeading(locale);
  const balance = 12000;
  const forecast = 9000;
  const money = new Intl.NumberFormat({ fr: "fr-FR", en: "en-GB", es: "es-ES" }[locale], {
    style: "currency", currency: "EUR", maximumFractionDigits: 0, useGrouping: "always",
  });
  return (
    <section aria-labelledby={id}>
      <h2 id={id}>{label}</h2>
      <p>{t.intro}</p>
      <div className="prose-table-wrapper">
        <table className="tabular-nums max-sm:[&_td]:px-2! max-sm:[&_th]:px-2! max-sm:text-sm!">
          <thead><tr>
            <th scope="col">{t.columns[0]}</th>
            <th scope="col" className="text-right!">{t.columns[1]}</th>
          </tr></thead>
          <tbody>{[balance, forecast, balance - forecast].map((amount, i) => (
            <tr key={t.rows[i]} className="last:bg-iter-violet-light last:font-semibold">
              <th scope="row" className="text-left px-4 font-medium">{t.rows[i]}</th>
              <td className="text-right whitespace-nowrap">{money.format(amount)}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
      <p><strong>{t.decision}</strong> {t.check}</p>
      <p><a href={oracle}>{t.source}</a>. {t.terms}</p>
    </section>
  );
}
