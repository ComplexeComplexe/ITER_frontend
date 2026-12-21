import type { Locale } from "@/lib/i18n";
import { parityHref } from "@/lib/locale-route-map";
import Link from "next/link";
import ReactMarkdown from "react-markdown";

// Use the French canonical as a stable key. The locale map resolves both ends of each link.
export const glossaryNotes: Record<string, Record<Locale, string>> = {
  "/daf-externalise/deep-tech": {
    fr: "Avant d’engager une deuxième tranche de financement, comparez la [rentabilité des capitaux investis](/ressources/glossaire/rentabilite-capitaux-investis) en cas de lancement à la date prévue et avec six mois de retard.",
    en: "Before funding the next phase, compare [return on invested capital](/ressources/glossaire/rentabilite-capitaux-investis) for an on-time launch and a six-month delay.",
    es: "Antes de financiar la siguiente fase, compare la [rentabilidad del capital invertido](/ressources/glossaire/rentabilite-capitaux-investis) si el producto sale a tiempo y si se retrasa seis meses.",
  },
  "/daf-externalise/ecommerce": {
    fr: "Deux canaux peuvent dégager la même marge et immobiliser des montants très différents. Comparez leur [cycle de conversion de trésorerie](/ressources/glossaire/cycle-conversion-tresorerie) et vérifiez que les équipes distinguent bien [taux de marge et taux de marque](/ressources/glossaire/taux-marge-taux-marque).",
    en: "Two channels can earn the same margin and tie up very different amounts of cash. Compare their [cash conversion cycle](/ressources/glossaire/cycle-conversion-tresorerie) and check that both teams distinguish between [margin and markup](/ressources/glossaire/taux-marge-taux-marque).",
    es: "Dos canales con el mismo margen pueden inmovilizar distintas cantidades de efectivo. Compare su [ciclo de conversión de efectivo](/ressources/glossaire/cycle-conversion-tresorerie) y compruebe que ambos equipos distinguen entre [margen sobre ventas y sobre coste](/ressources/glossaire/taux-marge-taux-marque).",
  },
  "/daf-externalise/industrie": {
    fr: "Pour fixer le prix catalogue, commencez par [calculer le coût de revient](/ressources/glossaire/cout-revient). Pour accepter une série supplémentaire, comparez plutôt le prix proposé au [coût marginal d’une commande](/ressources/glossaire/cout-marginal), heures supplémentaires comprises.",
    en: "Use a [unit cost calculation](/ressources/glossaire/cout-revient) to set list prices. When deciding whether to accept an extra production run, compare the offer with the [marginal cost of an order](/ressources/glossaire/cout-marginal), including overtime.",
    es: "Para fijar la tarifa conviene [calcular el coste unitario](/ressources/glossaire/cout-revient). Para aceptar una serie adicional, compare el precio ofrecido con el [coste marginal de un pedido](/ressources/glossaire/cout-marginal), incluidas las horas extra.",
  },
  "/daf-externalise/temps-partage": {
    fr: "Qui prépare la prévision de trésorerie et qui décide des paiements chaque semaine ? Clarifier le [rôle du fractional CFO](/ressources/glossaire/fractional-cfo) permet de répartir ces tâches entre deux journées de présence.",
    en: "Agree who updates the cash forecast and who approves weekly payments. Spelling out [what a fractional CFO does](/ressources/glossaire/fractional-cfo) helps the team cover the days between visits.",
    es: "¿Quién prepara la previsión de tesorería y quién aprueba los pagos semanales? Concretar las [funciones del CFO a tiempo parcial](/ressources/glossaire/fractional-cfo) permite repartir esas tareas entre visitas.",
  },
  "/ressources/blog/flux-de-tresorerie": {
    fr: "Pour savoir si l’activité finance les investissements, suivez le [flux de trésorerie disponible](/ressources/glossaire/flux-tresorerie-disponible). Pour comparer les actifs à court terme aux dettes de même échéance, utilisez le [ratio de liquidité générale](/ressources/glossaire/liquidite-generale).",
    en: "Use a [free cash flow calculation](/ressources/glossaire/flux-tresorerie-disponible) to see what the business generates after investment. The [current ratio](/ressources/glossaire/liquidite-generale) compares current assets with short-term obligations at a given date.",
    es: "El [flujo de caja libre](/ressources/glossaire/flux-tresorerie-disponible) indica cuánto efectivo genera la actividad tras las inversiones. El [ratio de liquidez](/ressources/glossaire/liquidite-generale) compara el activo corriente con las deudas a corto plazo en una fecha concreta.",
  },
  "/ressources/blog/migration-erp-finance": {
    fr: "Dans le budget de migration, séparez l’abonnement, le paramétrage et la reprise de données. Pour [distinguer CAPEX et OPEX](/ressources/glossaire/capex-opex), faites valider le traitement de chaque poste avant de figer les prévisions.",
    en: "List subscription fees, configuration work and data migration separately. Ask finance to review the [CAPEX and OPEX comparison](/ressources/glossaire/capex-opex) for each item before signing off the forecast.",
    es: "Separe la suscripción, la configuración y la migración de datos. Revise con contabilidad la [diferencia entre CAPEX y OPEX](/ressources/glossaire/capex-opex) para cada partida antes de cerrar el presupuesto.",
  },
  "/ressources/blog/daf-drh-externalises-synergie": {
    fr: "Un recrutement prévu en octobre ne coûte que trois mois de salaire sur l’exercice civil. Reprenez les dates d’entrée du plan RH dans le [calcul de la masse salariale](/ressources/glossaire/masse-salariale), puis chiffrez les cotisations à part.",
    en: "An October hire adds three months of pay to a calendar-year budget. Use the start dates from the hiring plan in the [gross payroll calculation](/ressources/glossaire/masse-salariale) and budget for employer contributions separately.",
    es: "Una incorporación en octubre supone tres meses de sueldo en el año natural. Incluya las fechas de alta en el [cálculo de la masa salarial](/ressources/glossaire/masse-salariale) y presupueste las cotizaciones por separado.",
  },
  "/ressources/blog/checklist-due-diligence-levee-de-fonds": {
    fr: "Joignez au dossier le [calcul de la dette nette](/ressources/glossaire/dette-nette) à la date des comptes. Identifiez les soldes bancaires indisponibles pour que l’investisseur puisse refaire le rapprochement.",
    en: "Include the [net debt calculation](/ressources/glossaire/dette-nette) as at the reporting date. Flag restricted cash so the investor can reconcile the figures to the bank statements.",
    es: "Incluya el [cálculo de la deuda neta](/ressources/glossaire/dette-nette) a la fecha de cierre. Identifique el efectivo restringido para que el inversor pueda contrastar las cifras con los extractos bancarios.",
  },
  "/ressources/blog/suivi-budgetaire-mensuel": {
    fr: "Pour [décomposer un écart budgétaire](/ressources/glossaire/ecart-budgetaire), isolez les effets de prix et de volume. Une [analyse de sensibilité](/ressources/glossaire/analyse-sensibilite) indique ensuite quelle hypothèse pèse le plus sur la prévision du mois prochain.",
    en: "Start your [budget variance analysis](/ressources/glossaire/ecart-budgetaire) by separating price and volume effects. Use [sensitivity analysis](/ressources/glossaire/analyse-sensibilite) to see which assumption matters most for next month’s forecast.",
    es: "En el [análisis de desviaciones presupuestarias](/ressources/glossaire/ecart-budgetaire), separe primero el efecto del precio y el del volumen. Después, utilice un [análisis de sensibilidad](/ressources/glossaire/analyse-sensibilite) para decidir qué hipótesis revisar el mes siguiente.",
  },
  "/ressources/blog/organiser-sa-direction-financiere": {
    fr: "Un bon premier test consiste à demander combien de ventes mensuelles couvrent les charges. Le [seuil de rentabilité](/ressources/glossaire/seuil-rentabilite) donne au dirigeant un point de comparaison pour chaque clôture.",
    en: "A useful first question for the finance team is how much revenue covers monthly costs. Compare actual revenue with [break-even sales](/ressources/glossaire/seuil-rentabilite) at each close.",
    es: "Una primera pregunta para el equipo financiero es qué volumen de ventas cubre los costes mensuales. Compare las ventas reales con el [umbral de rentabilidad](/ressources/glossaire/seuil-rentabilite) en cada cierre.",
  },
  "/ressources/blog/payfit-vs-silae-comparatif-pme": {
    fr: "Pour comparer les devis de paie, vérifiez l’unité facturée. Deux salariés à mi-temps ont chacun un bulletin de paie, même si leur [effectif en équivalent temps plein](/ressources/glossaire/equivalent-temps-plein) ne représente qu’un poste.",
    en: "Check how each provider prices payroll. Two half-time employees need two payslips even though their combined [full-time equivalent headcount](/ressources/glossaire/equivalent-temps-plein) is one.",
    es: "Revise la unidad de facturación de cada proveedor. Dos personas a media jornada necesitan dos nóminas aunque sumen una sola unidad de [plantilla equivalente a tiempo completo](/ressources/glossaire/equivalent-temps-plein).",
  },
  "/ressources/blog/reduire-bfr-7-leviers-actionnables": {
    fr: "Avant de négocier une échéance plus longue, comparez le [délai de paiement fournisseur](/ressources/glossaire/dpo-delai-fournisseur) au temps passé en entrepôt. Un [taux de rotation des stocks](/ressources/glossaire/rotation-stocks) en baisse peut expliquer pourquoi le besoin de financement augmente malgré un délai stable.",
    en: "Compare [days payable outstanding](/ressources/glossaire/dpo-delai-fournisseur) with the time goods spend in storage. A falling [inventory turnover ratio](/ressources/glossaire/rotation-stocks) can explain rising cash needs even when supplier terms stay the same.",
    es: "Compare el [periodo medio de pago](/ressources/glossaire/dpo-delai-fournisseur) con los días de almacenamiento. Una caída de la [rotación de inventarios](/ressources/glossaire/rotation-stocks) puede explicar por qué hace falta más efectivo aunque los plazos sigan iguales.",
  },
  "/ressources/blog/stack-financier-saas-series-a": {
    fr: "Pour les contrats annuels, prévoyez de [répartir les produits constatés d’avance](/ressources/glossaire/produits-constates-avance) dans la comptabilité. Dans le suivi commercial, mesurez la [rétention nette du revenu](/ressources/glossaire/nrr-retention-nette) sur les seuls clients présents au début de la période.",
    en: "For annual subscriptions, configure the accounting system to [recognise deferred revenue](/ressources/glossaire/produits-constates-avance) over the service period. Measure [net revenue retention](/ressources/glossaire/nrr-retention-nette) using only customers who were on the books at the start of the period.",
    es: "Para los contratos anuales, configure el sistema para [periodificar ingresos anticipados](/ressources/glossaire/produits-constates-avance) a lo largo del servicio. Calcule la [retención neta de ingresos](/ressources/glossaire/nrr-retention-nette) solo con los clientes que ya estaban al inicio del periodo.",
  },
  "/ressources/blog/tableau-de-bord-financier-startup-12-kpis": {
    fr: "Si le chiffre d’affaires bondit, regardez le [revenu moyen par utilisateur](/ressources/glossaire/arpu) avant le [calcul du run rate](/ressources/glossaire/run-rate). Une vente exceptionnelle peut gonfler la projection annuelle sans changer les abonnements.",
    en: "If sales jump, check [average revenue per user](/ressources/glossaire/arpu) before projecting the [revenue run rate](/ressources/glossaire/run-rate). A one-off sale can inflate the annual projection without changing subscription revenue.",
    es: "Si la facturación se dispara, revise el [ingreso medio por usuario](/ressources/glossaire/arpu) antes del [cálculo del run rate](/ressources/glossaire/run-rate). Una venta puntual puede inflar la proyección anual sin cambiar las suscripciones.",
  },
  "/ressources/cas-clients/opti-digital-structuration-financement": {
    fr: "Pour votre propre dossier de financement, testez la [couverture du service de la dette](/ressources/glossaire/dscr) avec un trimestre d’encaissements décalés. Quelle échéance deviendrait difficile à honorer ?",
    en: "For your own funding application, test the [debt service coverage ratio](/ressources/glossaire/dscr) with receipts delayed by a quarter. Which repayment would become difficult to make?",
    es: "En su propia solicitud de financiación, pruebe el [ratio de cobertura del servicio de la deuda](/ressources/glossaire/dscr) con un trimestre de retraso en los cobros. ¿Qué cuota sería difícil de pagar?",
  },
  "/ressources/cas-clients/seasonly-marge-par-canal-bfr": {
    fr: "Pour comparer vos propres canaux, commencez par [mesurer la marge brute](/ressources/glossaire/marge-brute) avec les mêmes règles pour les retours et les remises. Isolez ensuite les frais de distribution.",
    en: "When comparing your own channels, apply the same treatment of returns and discounts to each [gross margin calculation](/ressources/glossaire/marge-brute). Then show distribution costs separately.",
    es: "Para comparar sus propios canales, conviene [calcular el margen bruto](/ressources/glossaire/marge-brute) con el mismo criterio para devoluciones y descuentos. Separe después los gastos de distribución.",
  },
  "/ressources/outils/equify": {
    fr: "Pour contrôler un plan d’attribution, choisissez une date de départ fictive. Comparez les droits acquis la veille et le lendemain du premier palier du [calendrier de vesting](/ressources/glossaire/vesting).",
    en: "Test the plan with a hypothetical departure date. Compare the shares earned just before and just after the first milestone in the [vesting schedule](/ressources/glossaire/vesting).",
    es: "Pruebe el plan con una fecha de salida ficticia. Compare los derechos adquiridos justo antes y después del primer hito del [calendario de vesting](/ressources/glossaire/vesting).",
  },
  "/ressources/outils/leanpay": {
    fr: "Si les relances font baisser le [délai moyen de paiement client](/ressources/glossaire/dso-delai-paiement-client), recalculez le [coût de l’affacturage](/ressources/glossaire/affacturage) sur la durée de financement encore nécessaire.",
    en: "If reminders bring down [days sales outstanding](/ressources/glossaire/dso-delai-paiement-client), recalculate [invoice factoring costs](/ressources/glossaire/affacturage) for the shorter funding period.",
    es: "Si los recordatorios reducen el [periodo medio de cobro](/ressources/glossaire/dso-delai-paiement-client), recalcule el [coste del factoring](/ressources/glossaire/affacturage) para el nuevo plazo de financiación.",
  },
  "/ressources/outils/pennylane": {
    fr: "Pour tester le [rapprochement bancaire](/ressources/glossaire/rapprochement-bancaire), prenez un virement qui règle trois factures. Vérifiez que le solde de chacune tombe à zéro sans créer de paiement en double.",
    en: "To test [bank reconciliation](/ressources/glossaire/rapprochement-bancaire), choose a single transfer that settles three invoices. Check that each balance clears without recording the payment twice.",
    es: "Para probar la [conciliación bancaria](/ressources/glossaire/rapprochement-bancaire), elija una transferencia que liquide tres facturas. Compruebe que los tres saldos queden a cero sin duplicar el pago.",
  },
  "/ressources/outils/spendesk": {
    fr: "Faites approuver une commande avant réception de la facture. Comparez les montants de [budget engagé et disponible](/ressources/glossaire/budget-engage) pour vérifier que la somme réservée ne peut pas être dépensée deux fois.",
    en: "Approve a purchase before the invoice arrives. Compare [committed and available budget](/ressources/glossaire/budget-engage) figures to check that the same funds cannot be allocated twice.",
    es: "Apruebe un pedido antes de recibir la factura. Compare las cifras de [presupuesto comprometido y disponible](/ressources/glossaire/budget-engage) para comprobar que el importe reservado no pueda asignarse dos veces.",
  },
  "/ressources/outils/upflow": {
    fr: "Avant de programmer une relance, prenez le temps d’[analyser la balance âgée](/ressources/glossaire/balance-agee). Séparez les factures contestées des retards qui demandent un simple rappel.",
    en: "Review the [aged receivables report](/ressources/glossaire/balance-agee) before scheduling reminders. Separate disputed invoices from overdue balances that just need a nudge.",
    es: "Revise la [antigüedad de los saldos de clientes](/ressources/glossaire/balance-agee) antes de programar los avisos. Separe las facturas en disputa de las que solo requieren un recordatorio.",
  },
  "/services/previsionnel-tresorerie": {
    fr: "Une [capacité d’autofinancement](/ressources/glossaire/capacite-autofinancement) positive peut coexister avec un découvert. Comparez le [fonds de roulement net global](/ressources/glossaire/fonds-roulement-net-global) au besoin lié aux stocks et aux créances pour expliquer l’écart.",
    en: "A business with positive [self-financing capacity](/ressources/glossaire/capacite-autofinancement) can still run an overdraft. Compare [net working capital](/ressources/glossaire/fonds-roulement-net-global) with the funding tied up in stock and trade receivables to explain the gap.",
    es: "Una empresa con [capacidad de autofinanciación](/ressources/glossaire/capacite-autofinancement) positiva puede tener la cuenta en descubierto. Compare el [fondo de maniobra](/ressources/glossaire/fonds-roulement-net-global) con las necesidades de financiación de existencias y saldos de clientes.",
  },
  "/services/ma-due-diligence": {
    fr: "Avant de signer, faites varier les frais de siège dans les comptes prévisionnels. Vous pourrez [simuler un earn-out](/ressources/glossaire/earn-out) avec et sans ces frais et repérer la définition à préciser dans le contrat.",
    en: "Change the head office charges in the forecast before signing. You can [model an earn-out](/ressources/glossaire/earn-out) with and without those costs to identify which clause needs clarification.",
    es: "Antes de firmar, cambie los gastos de la sede en la previsión. Así podrá [simular un earn-out](/ressources/glossaire/earn-out) con y sin esos costes y precisar la cláusula correspondiente.",
  },
  "/services/controle-de-gestion-externalise": {
    fr: "Si un client important part, retirez sa [marge sur coûts variables](/ressources/glossaire/marge-sur-couts-variables) pour [calculer le résultat d’exploitation](/ressources/glossaire/resultat-exploitation) après son départ. Comparez ensuite la baisse de chiffre d’affaires à la [marge de sécurité sur les ventes](/ressources/glossaire/marge-securite) initiale.",
    en: "If a major customer leaves, subtract its [contribution margin](/ressources/glossaire/marge-sur-couts-variables) to [calculate operating profit](/ressources/glossaire/resultat-exploitation) after the loss. Compare the lost revenue with the original [sales margin of safety](/ressources/glossaire/marge-securite).",
    es: "Si se pierde un cliente importante, reste su [margen de contribución](/ressources/glossaire/marge-sur-couts-variables) para [calcular el resultado de explotación](/ressources/glossaire/resultat-exploitation) tras la salida. Compare la caída de ingresos con el [margen de seguridad sobre ventas](/ressources/glossaire/marge-securite) inicial.",
  },
  "/ressources/blog/cash-burn-calculer-runway-anticiper-levee": {
    fr: "Avant d’allonger la durée de trésorerie prévue, séparez [charges fixes et variables](/ressources/glossaire/charges-fixes-variables). Une baisse des volumes ne réduit pas le loyer du mois prochain.",
    en: "Separate [fixed and variable costs](/ressources/glossaire/charges-fixes-variables) before extending your runway estimate. Lower sales volumes will not reduce next month’s rent.",
    es: "Separe los [costes fijos y variables](/ressources/glossaire/charges-fixes-variables) antes de ampliar la previsión de meses de caja. Una caída del volumen de ventas no reduce el alquiler del mes siguiente.",
  },
  "/ressources/blog/cout-daf-externalise-tarifs-prix-2026": {
    fr: "Pour comparer un forfait à un tarif par jour, reprenez le temps consacré à la dernière clôture. Le [calcul du TJM réalisé](/ressources/glossaire/taux-journalier-moyen) tient compte des reprises et des réunions.",
    en: "Use the [effective day rate calculator](/ressources/glossaire/taux-journalier-moyen) to compare a retainer with a daily quote. Include the time spent on corrections and meetings during the last close.",
    es: "Para comparar una cuota fija con una tarifa diaria, calcule el [precio real por hora](/ressources/glossaire/taux-journalier-moyen). Incluya las correcciones y reuniones del último cierre.",
  },
  "/ressources/blog/externalisation-comptable": {
    fr: "Désignez la personne qui recense les [factures non parvenues](/ressources/glossaire/factures-non-parvenues) et celle qui vérifiera la reprise des estimations à réception des justificatifs.",
    en: "Agree who records [accrued expenses](/ressources/glossaire/factures-non-parvenues) at month end and who checks the estimates against incoming invoices.",
    es: "Acuerde quién registra las [facturas pendientes de recibir](/ressources/glossaire/factures-non-parvenues) al cierre y quién contrasta las estimaciones con las facturas que lleguen después.",
  },
  "/ressources/blog/term-sheet-negocier-clauses-cles": {
    fr: "La clause de [conversion d’une obligation en actions](/ressources/glossaire/obligation-convertible) précise les sommes à convertir. Vérifiez notamment si les intérêts courus entrent dans le calcul de la dilution.",
    en: "Review the [convertible bond calculation](/ressources/glossaire/obligation-convertible) before agreeing to the round. Check whether accrued interest is included when estimating dilution.",
    es: "Revise la cláusula de [conversión de bonos en acciones](/ressources/glossaire/obligation-convertible) antes de aceptar la ronda. Compruebe si los intereses devengados se incluyen en el cálculo de la dilución.",
  },
  "/ressources/outils/carta": {
    fr: "Avant de saisir la levée, vous pouvez [simuler une table de capitalisation](/ressources/glossaire/cap-table) avec le nombre d’actions prévu. Vérifiez ensuite le pourcentage détenu par chaque associé.",
    en: "Before entering a funding round, use the [cap table calculator](/ressources/glossaire/cap-table) to check each shareholder’s expected ownership after the issue.",
    es: "Antes de registrar una ronda puede [simular la dilución en la cap table](/ressources/glossaire/cap-table) con el número de acciones previsto. Compruebe después el porcentaje de cada socio.",
  },
  "/ressources/outils/gestion-depenses": {
    fr: "Lors de la revue des abonnements, bâtissez un [budget base zéro](/ressources/glossaire/budget-base-zero) à partir des accès encore nécessaires. Vérifiez la date de renouvellement avant de retenir l’économie.",
    en: "Try [zero-based budgeting](/ressources/glossaire/budget-base-zero) for software subscriptions. Count the seats each team still needs and check renewal dates before booking any saving.",
    es: "Prepare un [presupuesto base cero](/ressources/glossaire/budget-base-zero) para las suscripciones a partir de las licencias necesarias. Compruebe la fecha de renovación antes de contar con el ahorro.",
  },
  "/services/comptabilite-externalisation": {
    fr: "Demandez un échéancier des [charges constatées d’avance](/ressources/glossaire/charges-constatees-avance) pour les assurances et les abonnements annuels. À chaque clôture, rapprochez le solde restant des mois de couverture.",
    en: "Request a schedule of [year-end prepayments](/ressources/glossaire/charges-constatees-avance) for insurance and annual subscriptions. Check each balance against the remaining months of cover.",
    es: "Pida un calendario de [gastos anticipados](/ressources/glossaire/charges-constatees-avance) para seguros y suscripciones anuales. En cada cierre, contraste el saldo pendiente con los meses de cobertura.",
  },
};

export default function GlossaryNote({ path, locale }: { path: string; locale: Locale }) {
  const note = glossaryNotes[parityHref(path, "fr")]?.[locale];
  if (!note) return null;
  return (
    <div data-glossary-note className="my-6 text-base leading-relaxed text-muted-foreground">
      <ReactMarkdown components={{
        a: ({href, children}) => <Link href={parityHref(href!, locale)} className="text-iter-violet underline underline-offset-4">{children}</Link>,
      }}>{note}</ReactMarkdown>
    </div>
  );
}
