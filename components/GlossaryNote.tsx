import type { Locale } from "@/lib/i18n";
import { parityHref } from "@/lib/locale-route-map";
import Link from "next/link";
import ReactMarkdown from "react-markdown";

// Use the French canonical as a stable key. The locale map resolves both ends of each link.
export const glossaryNotes: Record<string, Record<Locale, string>> = {
  "/ressources/outils/kyriba": {
    fr: "Pour consolider les positions de plusieurs banques dans Kyriba, séparez les soldes en compte de la [part disponible d’une ligne de crédit](/ressources/glossaire/ligne-credit-renouvelable-entreprise). Un tirage augmente aussi la dette.",
    en: "When consolidating bank positions in Kyriba, keep cash balances separate from [undrawn revolving credit](/ressources/glossaire/ligne-credit-renouvelable-entreprise). A drawdown increases debt as well as cash.",
    es: "Al consolidar bancos en Kyriba, separe el saldo en cuenta del [importe disponible en la póliza de crédito](/ressources/glossaire/ligne-credit-renouvelable-entreprise). Disponer de fondos también aumenta la deuda.",
  },
  "/ressources/outils/sage": {
    fr: "Pour rapprocher Sage des relevés d’atelier, vérifiez les heures machine retenues dans le [coût complet de production](/ressources/glossaire/cout-complet) avant de comparer les gammes.",
    en: "When matching Sage figures to workshop records, check the machine hours used for [absorption costing](/ressources/glossaire/cout-complet) before comparing product lines.",
    es: "Al conciliar Sage con los partes del taller, revise las horas máquina empleadas en el [coste completo de producción](/ressources/glossaire/cout-complet) antes de comparar las gamas.",
  },
  "/ressources/outils/pleo": {
    fr: "Avant d’interpréter un dépassement dans Pleo, comparez les frais au [budget flexible](/ressources/glossaire/budget-flexible) calculé sur le nombre réel d’expéditions.",
    en: "Before investigating excess spend in Pleo, compare the cost with a [flexible budget](/ressources/glossaire/budget-flexible) based on the actual number of shipments.",
    es: "Antes de investigar un exceso de gasto en Pleo, compare el coste con el [presupuesto flexible](/ressources/glossaire/budget-flexible) para el número real de envíos.",
  },
  "/ressources/blog/cfo-externe-role-missions-2026": {
    fr: "Pour évaluer le travail du DAF, demandez-lui de décomposer [l’atterrissage budgétaire](/ressources/glossaire/atterrissage-budgetaire) entre dépenses déjà comptabilisées et hypothèses de fin d’année.",
    en: "Ask your CFO to split the [year-end forecast](/ressources/glossaire/atterrissage-budgetaire) into costs already recognised and assumptions for the remaining months.",
    es: "Pida al director financiero que desglose la [previsión de cierre](/ressources/glossaire/atterrissage-budgetaire) entre gastos ya registrados y estimaciones para los meses restantes.",
  },
  "/ressources/blog/les-10-outils-pour-cfos-startup": {
    fr: "Pour rapprocher les chiffres du CRM et de la facturation, [analysez une cohorte de clients](/ressources/glossaire/analyse-cohorte) à partir du premier paiement et gardez le même identifiant de compte.",
    en: "To reconcile CRM and billing data, build a [customer cohort analysis](/ressources/glossaire/analyse-cohorte) around the first payment and use the same account identifier across tools.",
    es: "Para conciliar el CRM y la facturación, haga un [análisis de cohortes](/ressources/glossaire/analyse-cohorte) desde el primer pago y conserve el mismo identificador de cuenta en ambas herramientas.",
  },
  "/ressources/cas-clients/solarmente-serie-b-cleantech": {
    fr: "Pour lire une proposition d’investissement, [distinguez valeur d’entreprise et valeur des titres](/ressources/glossaire/valeur-entreprise-valeur-titres) avant de calculer la part du capital qui revient à chaque actionnaire.",
    en: "When reading an investment offer, [distinguish enterprise value from equity value](/ressources/glossaire/valeur-entreprise-valeur-titres) before calculating each shareholder’s stake.",
    es: "Antes de calcular la participación de cada socio en una oferta, [distinga el valor de empresa del valor de las acciones](/ressources/glossaire/valeur-entreprise-valeur-titres).",
  },
  "/ressources/blog/choisir-cabinet-daf-externalise": {
    fr: "Pour comparer deux cabinets, demandez à chacun comment il documenterait un [EBITDA retraité](/ressources/glossaire/ebitda-retraite) et quelles pièces il fournirait à un acquéreur.",
    en: "When comparing advisers, ask how they would document [adjusted EBITDA](/ressources/glossaire/ebitda-retraite) and what evidence they would give a buyer.",
    es: "Al comparar firmas de dirección financiera, pregunte cómo justificarían el [EBITDA ajustado](/ressources/glossaire/ebitda-retraite) y qué documentos pondrían a disposición de un comprador.",
  },
  "/ressources/blog/agicap-vs-fygr-outil-tresorerie": {
    fr: "Pour comparer deux outils de trésorerie, chargez le même scénario de ventes et [estimez le BFR normatif](/ressources/glossaire/bfr-normatif) avant de tester le pic saisonnier.",
    en: "To compare cash forecasting tools, use identical sales assumptions and [estimate normalised working capital](/ressources/glossaire/bfr-normatif) before modelling seasonal peaks.",
    es: "Para comparar programas de tesorería, use las mismas ventas y [estime el circulante operativo normalizado](/ressources/glossaire/bfr-normatif) antes de simular un pico estacional.",
  },
  "/ressources/blog/ia-validation-facture": {
    fr: "Avant de déléguer une validation à un agent, [contrôlez la séparation des tâches](/ressources/glossaire/separation-taches) entre la modification des coordonnées bancaires et l’autorisation du paiement.",
    en: "Before delegating approvals to an agent, [check segregation of duties](/ressources/glossaire/separation-taches) between changing bank details and releasing a payment.",
    es: "Antes de delegar una aprobación en un agente, [revise la segregación de funciones](/ressources/glossaire/separation-taches) entre el cambio de datos bancarios y la autorización del pago.",
  },
  "/ressources/blog/ia-et-automatisation-des-taches-repetitives": {
    fr: "Pour tester la [piste d’audit](/ressources/glossaire/piste-audit) d’une automatisation, partez d’un paiement et retrouvez la facture, la règle appliquée et la décision finale.",
    en: "To check an automation’s [audit trail](/ressources/glossaire/piste-audit), work backwards from payment to the invoice, the rule applied and the final decision.",
    es: "Para comprobar la [pista de auditoría](/ressources/glossaire/piste-audit) de una automatización, parta del pago y localice la factura, la regla aplicada y la decisión final.",
  },
  "/ressources/outils/agicap": {
    fr: "Avant de reprendre le solde d’Agicap comme point de départ du prévisionnel, [calculez la trésorerie nette](/ressources/glossaire/tresorerie-nette) sur le même périmètre de comptes et à la même date.",
    en: "Before using Agicap’s opening balance in a forecast, [reconcile the net cash position](/ressources/glossaire/tresorerie-nette) across the same accounts at the same cut-off time.",
    es: "Antes de usar el saldo de Agicap para iniciar la previsión, [concilie la posición de tesorería](/ressources/glossaire/tresorerie-nette) con las mismas cuentas y la misma fecha de corte.",
  },
  "/ressources/blog/quand-embaucher-daf-externalise-5-signes": {
    fr: "Un nouveau salaire alourdit les charges fixes. Avant de recruter, testez [l’effet du levier opérationnel](/ressources/glossaire/levier-operationnel) si le carnet de commandes baisse de 10 %.",
    en: "A permanent hire raises fixed costs. Before recruiting, use [operating leverage](/ressources/glossaire/levier-operationnel) to see how a 10% fall in orders would affect profit.",
    es: "Una contratación fija eleva los costes de estructura. Antes de ampliar la plantilla, simule el [apalancamiento operativo](/ressources/glossaire/levier-operationnel) si los pedidos caen un 10 %.",
  },
  "/services/gestion-financiere-externalisee": {
    fr: "Lors d’un refinancement, [calculez la couverture des intérêts](/ressources/glossaire/ratio-couverture-interets) avec le nouveau taux. Vérifiez ensuite que la trésorerie permet aussi de rembourser le capital.",
    en: "When refinancing, [calculate interest cover](/ressources/glossaire/ratio-couverture-interets) at the proposed rate, then check whether cash will also cover principal repayments.",
    es: "Al refinanciar, [calcule la cobertura de intereses](/ressources/glossaire/ratio-couverture-interets) con el nuevo tipo y compruebe si habrá efectivo para devolver también el principal.",
  },
  "/ressources/outils/cegid-loop": {
    fr: "Pour vérifier le [cut-off comptable](/ressources/glossaire/cut-off-comptable), rapprochez les dernières factures du mois et les premières du suivant des justificatifs de livraison.",
    en: "To test [accounting cut-off](/ressources/glossaire/cut-off-comptable), match invoices on both sides of month-end to evidence of delivery or acceptance.",
    es: "Al revisar el [corte de operaciones](/ressources/glossaire/cut-off-comptable), contraste las últimas facturas del mes y las primeras del siguiente con los justificantes de entrega.",
  },
  "/ressources/blog/levee-de-fonds-guide": {
    fr: "Si une dette complète le tour de table, [testez le covenant bancaire](/ressources/glossaire/covenant-bancaire) avec l’EBITDA du scénario bas avant de fixer le montant à emprunter.",
    en: "If debt supplements an equity round, [test financial covenants](/ressources/glossaire/covenant-bancaire) against downside EBITDA before deciding how much to borrow.",
    es: "Si la ronda incluye deuda, [simule los covenants financieros](/ressources/glossaire/covenant-bancaire) con el EBITDA del escenario adverso antes de fijar el importe del préstamo.",
  },
  "/ressources/outils/okimia": {
    fr: "Pour maintenir douze mois de visibilité, distinguez dans votre [prévision glissante](/ressources/glossaire/rolling-forecast) le nouveau mois ajouté des révisions de dates de paiement.",
    en: "To keep twelve months in view, split the [rolling forecast](/ressources/glossaire/rolling-forecast) movement between the new month and changes to existing payment dates.",
    es: "Para mantener doce meses de visibilidad, separe en la [previsión continua](/ressources/glossaire/rolling-forecast) el efecto del mes nuevo de los cambios en las fechas de cobro.",
  },
  "/ressources/outils/qonto": {
    fr: "Un virement reçu sur Qonto peut rester sans référence de facture. Avant toute relance, [reconstituez l’encours client](/ressources/glossaire/encours-client) et vérifiez les paiements non affectés.",
    en: "A transfer into Qonto may lack an invoice reference. [Reconcile trade receivables](/ressources/glossaire/encours-client) and check unallocated payments before chasing the customer.",
    es: "Una transferencia recibida en Qonto puede llegar sin referencia de factura. [Concilie el saldo de clientes](/ressources/glossaire/encours-client) y revise los cobros pendientes de asignar antes de reclamar.",
  },
  "/ressources/outils/power-bi": {
    fr: "Avant de publier une marge par canal dans Power BI, documentez la [clé de répartition analytique](/ressources/glossaire/comptabilite-analytique) des coûts partagés. Une clé fondée sur les ventes peut pénaliser le canal le plus autonome.",
    en: "Before reporting channel margins in Power BI, document the [cost allocation method](/ressources/glossaire/comptabilite-analytique). A sales-based split can penalise the channel that needs the least help.",
    es: "Antes de publicar márgenes por canal en Power BI, documente el [criterio de reparto de costes](/ressources/glossaire/comptabilite-analytique). Repartir según las ventas puede penalizar al canal más autónomo.",
  },
  "/ressources/outils/payhawk": {
    fr: "Avant d’avancer une échéance fournisseur dans Payhawk, [comparez l’escompte de règlement](/ressources/glossaire/escompte-reglement) au coût du financement jusqu’à la date initiale.",
    en: "Before moving a supplier payment forward in Payhawk, [weigh the early payment discount](/ressources/glossaire/escompte-reglement) against the cost of funding until the original due date.",
    es: "Antes de adelantar una factura en Payhawk, [compare el descuento por pronto pago](/ressources/glossaire/escompte-reglement) con el coste de financiar la compra hasta el vencimiento inicial.",
  },
  "/ressources/blog/cas-etude-happy-scribe": {
    fr: "Pour comparer des éditeurs SaaS, [calculez la règle des 40](/ressources/glossaire/regle-des-40-saas) avec la même définition de marge et deux exercices de durée identique.",
    en: "When comparing software businesses, [calculate the SaaS Rule of 40](/ressources/glossaire/regle-des-40-saas) with the same margin definition and two periods of equal length.",
    es: "Para comparar empresas SaaS, [calcule la regla del 40](/ressources/glossaire/regle-des-40-saas) con la misma definición de margen y dos ejercicios de igual duración.",
  },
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
