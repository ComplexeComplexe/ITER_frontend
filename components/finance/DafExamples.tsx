import Link from "next/link";

// One illustrative company. All amounts are fictional and expressed in thousands of euros.
const report = [
  ["Chiffre d’affaires", "420", "398", "−5,2 %"],
  ["Marge brute", "62 %", "56 %", "−6 pts"],
  ["EBITDA", "48", "31", "−35,4 %"],
  ["Trésorerie", "280", "245", "−12,5 %"],
];
const balances = [225, 210, 170, 140, 95, 55, 85, 165, 155, 175, 190, 210, 235];
const low = Math.min(...balances);
const channels = [
  { label: "Vente en ligne", share: 60, margin: 60 },
  { label: "Distributeurs", share: 40, margin: 50 },
];
const note = "mt-4 text-base leading-relaxed text-muted-foreground";

export default function DafExamples() {
  return (
    <div className="site-card bg-white border border-border p-3 sm:p-7" id="exemples">
      <h3 className="font-semibold text-foreground">Trois livrables pour une même PME fictive</h3>
      <p className="mt-2 text-sm text-muted-foreground">Données fictives, sans lien avec les clients cités. Montants en milliers d’euros (k€).</p>
      <figure className="my-6">
        <figcaption className="font-semibold">Reporting mensuel</figcaption>
        <table className="w-full mt-3 text-right tabular-nums text-xs sm:text-base">
          <caption className="sr-only">Budget et réalisé du mois en k€, sauf marge brute en pourcentage</caption>
          <thead className="text-muted-foreground">
            <tr><th scope="col" className="text-left">Indicateur</th><th scope="col">Budget</th><th className="pl-1" scope="col">Réalisé</th><th className="pl-1" scope="col">Écart</th></tr>
          </thead>
          <tbody>{report.map(([label, budget, actual, gap]) => (
            <tr key={label} className="border-t border-border">
              <th scope="row" className="py-3 pr-1 text-left font-medium w-1/3">{label}</th>
              <td>{budget}</td><td className="pl-1 font-semibold">{actual}</td><td className="whitespace-nowrap pl-1">{gap}</td>
            </tr>
          ))}</tbody>
        </table>
        <p className={note}>Les ventes sont inférieures de 5,2 % au budget, mais l’EBITDA recule de 35,4 %. Avant de réduire les frais fixes, le DAF examine les six points de marge brute perdus.</p>
      </figure>
      <figure className="border-t border-border py-6">
        <figcaption className="font-semibold">Marge brute par canal de vente</figcaption>
        {channels.map(({ label, share, margin }) => (
          <div className="mt-4" key={label}>
            <div className="flex items-center justify-between gap-2 text-sm">
              <span>{label} ({share} % du CA)</span><strong>{margin} %</strong>
            </div>
            <div className="mt-2 h-3 rounded bg-muted" aria-hidden="true">
              <div className="h-full rounded bg-iter-violet" style={{ width: `${margin}%` }} />
            </div>
          </div>
        ))}
        <p className={note}>La marge moyenne atteint 56 %. Au tarif actuel, même en vendant tout en ligne, elle plafonnerait à 60 %. Pour atteindre les 62 % prévus, il faut aussi revoir les prix ou les coûts d’achat.</p>
      </figure>
      <figure className="border-t border-border pt-6">
        <figcaption className="font-semibold">Prévisionnel de trésorerie à 13 semaines</figcaption>
        <p className="mt-2 text-sm text-muted-foreground">Solde de départ de 245 k€. Chaque barre indique le solde de fin de semaine en k€.</p>
        <ol className="mt-4 space-y-1 sm:space-y-0 sm:flex sm:gap-2 tabular-nums text-sm">
          {balances.map((amount, index) => (
            <li key={index} className="flex items-center gap-2 sm:flex-1 sm:flex-col-reverse">
              <span className="w-8 sm:text-center">
                <span className="sr-only">Semaine </span><span aria-hidden="true">S</span>{index + 1}
              </span>
              <div className="flex flex-1 items-center gap-2 sm:w-full sm:flex-none sm:flex-col-reverse sm:justify-start sm:h-36">
                <div className="flex-1 sm:hidden" aria-hidden="true">
                  <div className={`h-3 rounded-r ${amount === low ? "bg-iter-violet" : "bg-iter-violet/30"}`} style={{ width: `${amount / 250 * 100}%` }} />
                </div>
                <span aria-hidden="true" className={`hidden sm:block w-full rounded-t ${amount === low ? "bg-iter-violet" : "bg-iter-violet/30"}`} style={{ height: `${amount / 250 * 75}%` }} />
                <strong className={`w-8 text-right sm:text-center ${amount === low ? "text-iter-violet" : ""}`}>{amount}<span className="sr-only"> k€</span></strong>
              </div>
            </li>
          ))}
        </ol>
        <p className={note}>En semaine 6, il reste 55 k€. Payer une machine de 70 k€ à cette date ferait passer le solde à −15 k€. Le DAF propose de négocier le règlement en semaine 8, après confirmation des encaissements.</p>
      </figure>
      <Link className="mt-5 inline-flex items-center min-h-11 text-iter-violet underline underline-offset-4 font-medium" href="/ressources/ia-finance/automatiser-reporting-financier#kit-reporting">Voir un exemple de reporting mensuel sur données fictives</Link>
    </div>
  );
}
