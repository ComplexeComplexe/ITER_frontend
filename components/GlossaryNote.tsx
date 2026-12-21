import type { Locale } from "@/lib/i18n";
import { parityHref } from "@/lib/locale-route-map";
import Link from "next/link";
import ReactMarkdown from "react-markdown";

// Use the French canonical as a stable key. The locale map resolves both ends of each link.
export const glossaryNotes: Record<string, Record<Locale, string>> = {
  "/ressources/outils/lucca": {
    fr: "Deux personnes à mi-temps occupent deux postes dans l’annuaire. Pour préparer le budget à partir des contrats, convertissez leurs horaires en [équivalents temps plein](/ressources/glossaire/equivalent-temps-plein).",
    en: "Two half-time employees appear as two people in the directory. Convert their contracted hours into [full-time equivalents](/ressources/glossaire/equivalent-temps-plein) before budgeting for an additional hire.",
    es: "Dos personas a media jornada figuran por separado en el directorio. Para preparar el presupuesto de contratación, convierta sus horas contratadas en [equivalentes a jornada completa](/ressources/glossaire/equivalent-temps-plein).",
  },
  "/ressources/outils/payfit": {
    fr: "Pour contrôler la [masse salariale brute](/ressources/glossaire/masse-salariale) issue de PayFit, rapprochez le cumul annuel du détail mensuel. Vérifiez les dates d’entrée et les primes avant de prolonger le dernier mois sur douze mois.",
    en: "To check [gross payroll](/ressources/glossaire/masse-salariale) in PayFit, reconcile the annual total with monthly pay runs. Check start dates and one-off bonuses before multiplying the latest month by twelve.",
    es: "Para revisar la [masa salarial bruta](/ressources/glossaire/masse-salariale) en PayFit, cuadre el acumulado anual con las nóminas mensuales. Compruebe las altas y las primas puntuales antes de multiplicar el último mes por doce.",
  },
  "/ressources/outils/revolut-business": {
    fr: "Pour tester le [rapprochement bancaire](/ressources/glossaire/rapprochement-bancaire), choisissez un virement en devises avec commission. Rapprochez le montant net reçu et les frais de la facture convertie au taux de l’opération.",
    en: "Test [bank reconciliation](/ressources/glossaire/rapprochement-bancaire) on a foreign currency account with a transfer that carries a fee. Match the invoice to the net receipt and the fee using the exchange rate on the transaction.",
    es: "Para probar la [conciliación bancaria](/ressources/glossaire/rapprochement-bancaire) en una cuenta en divisas, elija una transferencia con comisión. Cuadre la factura con el importe neto recibido y la comisión al tipo de cambio de la operación.",
  },
  "/ressources/outils/kyriba": {
    fr: "Pour consolider les positions de plusieurs banques dans Kyriba, séparez les soldes en compte de la [part disponible d’une ligne de crédit](/ressources/glossaire/ligne-credit-renouvelable-entreprise). Un tirage augmente aussi la dette.",
    en: "When consolidating bank positions in Kyriba, keep cash balances separate from [undrawn revolving credit](/ressources/glossaire/ligne-credit-renouvelable-entreprise). A drawdown increases debt as well as cash.",
    es: "Al consolidar bancos en Kyriba, separe el saldo en cuenta del [importe disponible en la póliza de crédito](/ressources/glossaire/ligne-credit-renouvelable-entreprise). Disponer de fondos también aumenta la deuda.",
  },
  "/ressources/outils/sage": {
    fr: "Dans Sage, vérifiez les heures machine affectées au [coût complet](/ressources/glossaire/cout-complet) du lot. Divisez ce total par les pièces conformes pour obtenir le [coût de revient unitaire](/ressources/glossaire/cout-revient). Pour une commande supplémentaire, quels frais entrent dans le [coût marginal](/ressources/glossaire/cout-marginal) ?",
    en: "In Sage, check the machine hours used for [absorption costing](/ressources/glossaire/cout-complet). Divide the batch cost by the number of saleable items to find the [unit cost](/ressources/glossaire/cout-revient). For a rush order, which extra costs would you include in [marginal cost](/ressources/glossaire/cout-marginal)?",
    es: "En Sage, compruebe las horas de máquina imputadas al [coste completo](/ressources/glossaire/cout-complet) del lote. Divida el total entre las unidades aptas para la venta para hallar el [coste unitario](/ressources/glossaire/cout-revient). ¿Qué gastos adicionales entrarían en el [coste marginal](/ressources/glossaire/cout-marginal) de un pedido urgente?",
  },
  "/ressources/outils/pleo": {
    fr: "Avant d’interpréter un dépassement dans Pleo, comparez les frais au [budget flexible](/ressources/glossaire/budget-flexible) calculé sur le nombre réel d’expéditions. Pour les achats de production, mesurez l’écart par rapport au [coût standard](/ressources/glossaire/cout-standard) du volume fabriqué.",
    en: "Before investigating excess spend in Pleo, compare the cost with a [flexible budget](/ressources/glossaire/budget-flexible) based on the actual number of shipments. For production purchases, use [standard costing](/ressources/glossaire/cout-standard) to compare costs at actual output.",
    es: "Antes de investigar un exceso de gasto en Pleo, compare el coste con el [presupuesto flexible](/ressources/glossaire/budget-flexible) para el número real de envíos. En compras de producción, mida la desviación respecto al [coste estándar](/ressources/glossaire/cout-standard) del volumen fabricado.",
  },
  "/ressources/blog/cfo-externe-role-missions-2026": {
    fr: "Demandez au DAF de décomposer son [atterrissage budgétaire](/ressources/glossaire/atterrissage-budgetaire). Si les ventes atteignent l’objectif, quelles charges expliquent encore l’écart de [résultat d’exploitation](/ressources/glossaire/resultat-exploitation) ?",
    en: "Ask the CFO to walk you through the [year-end forecast](/ressources/glossaire/atterrissage-budgetaire). If sales are on target, which costs explain the remaining gap in [operating profit](/ressources/glossaire/resultat-exploitation)?",
    es: "Pida al director financiero que explique la [previsión de cierre](/ressources/glossaire/atterrissage-budgetaire). Si las ventas alcanzan el objetivo, ¿qué costes explican la desviación del [resultado de explotación](/ressources/glossaire/resultat-exploitation)?",
  },
  "/ressources/blog/les-10-outils-pour-cfos-startup": {
    fr: "Pour rapprocher le CRM de la facturation, [suivez une cohorte](/ressources/glossaire/analyse-cohorte) dès le premier paiement. Vérifiez si le calcul du [revenu moyen par utilisateur](/ressources/glossaire/arpu) inclut les comptes gratuits dans les deux outils.",
    en: "To reconcile CRM and billing data, [track a cohort](/ressources/glossaire/analyse-cohorte) from its first payment. Check whether both tools count free accounts when calculating [average revenue per user](/ressources/glossaire/arpu).",
    es: "Para cuadrar el CRM con la facturación, [siga una cohorte](/ressources/glossaire/analyse-cohorte) desde el primer pago. Compruebe si ambas herramientas incluyen las cuentas gratuitas al calcular el [ingreso medio por usuario](/ressources/glossaire/arpu).",
  },
  "/ressources/cas-clients/solarmente-serie-b-cleantech": {
    fr: "Pour lire une proposition d’investissement, [distinguez valeur d’entreprise et valeur des titres](/ressources/glossaire/valeur-entreprise-valeur-titres) avant de calculer la part du capital qui revient à chaque actionnaire.",
    en: "When reading an investment offer, [distinguish enterprise value from equity value](/ressources/glossaire/valeur-entreprise-valeur-titres) before calculating each shareholder’s stake.",
    es: "Antes de calcular la participación de cada socio en una oferta, [distinga el valor de empresa del valor de las acciones](/ressources/glossaire/valeur-entreprise-valeur-titres).",
  },
  "/ressources/blog/choisir-cabinet-daf-externalise": {
    fr: "Pour comparer deux cabinets, demandez à chacun comment il documenterait un [EBITDA retraité](/ressources/glossaire/ebitda-retraite) et quelles pièces il fournirait à un acquéreur. Soumettez-leur ensuite le même cas. Les ventes augmentent, pourquoi la [marge opérationnelle](/ressources/glossaire/marge-operationnelle) baisse-t-elle ?",
    en: "When comparing advisers, ask how they would document [adjusted EBITDA](/ressources/glossaire/ebitda-retraite) and what evidence they would give a buyer. Then test each adviser on a fall in [operating profit margin](/ressources/glossaire/marge-operationnelle) despite rising sales.",
    es: "Al comparar firmas de dirección financiera, pregunte cómo justificarían el [EBITDA ajustado](/ressources/glossaire/ebitda-retraite) y qué documentos pondrían a disposición de un comprador. Plantee un caso concreto. Si aumentan las ventas, ¿por qué cae el [margen operativo](/ressources/glossaire/marge-operationnelle)?",
  },
  "/ressources/blog/agicap-vs-fygr-outil-tresorerie": {
    fr: "Dans les deux outils, simulez la même hausse des ventes de fin d’année. Comparez le [BFR normatif](/ressources/glossaire/bfr-normatif) au [fonds de roulement](/ressources/glossaire/fonds-roulement-net-global) disponible. À quelle date faudra-t-il financer le premier achat de stock ?",
    en: "Run the same holiday sales forecast in both tools. Compare your [working capital target](/ressources/glossaire/bfr-normatif) with available [net working capital](/ressources/glossaire/fonds-roulement-net-global). When will you need funds to pay for the first stock order?",
    es: "Simule la misma subida de ventas navideñas en ambas herramientas. Compare las [necesidades de circulante previstas](/ressources/glossaire/bfr-normatif) con el [fondo de maniobra](/ressources/glossaire/fonds-roulement-net-global) disponible. ¿Cuándo tendrá que financiar el primer pedido de existencias?",
  },
  "/ressources/blog/ia-validation-facture": {
    fr: "Avant de déléguer une validation à un agent, [contrôlez la séparation des tâches](/ressources/glossaire/separation-taches) entre la modification des coordonnées bancaires et l’autorisation du paiement. Une livraison partielle suffit pour tester le [rapprochement entre commande, réception et facture](/ressources/glossaire/rapprochement-commande-livraison-facture).",
    en: "Before delegating approvals to an agent, [check segregation of duties](/ressources/glossaire/separation-taches) between changing bank details and releasing a payment. Use a partial delivery to test [three-way matching](/ressources/glossaire/rapprochement-commande-livraison-facture) before enabling automatic approval.",
    es: "Antes de delegar una aprobación en un agente, [revise la segregación de funciones](/ressources/glossaire/separation-taches) entre el cambio de datos bancarios y la autorización del pago. Una entrega parcial permite probar el [cotejo entre pedido, recepción y factura](/ressources/glossaire/rapprochement-commande-livraison-facture).",
  },
  "/ressources/blog/ia-et-automatisation-des-taches-repetitives": {
    fr: "Pour tester la [piste d’audit](/ressources/glossaire/piste-audit) d’une automatisation, partez d’un paiement et retrouvez la facture, la règle appliquée et la décision finale.",
    en: "To check an automation’s [audit trail](/ressources/glossaire/piste-audit), work backwards from payment to the invoice, the rule applied and the final decision.",
    es: "Para comprobar la [pista de auditoría](/ressources/glossaire/piste-audit) de una automatización, parta del pago y localice la factura, la regla aplicada y la decisión final.",
  },
  "/ressources/outils/agicap": {
    fr: "Avant de saisir le solde de départ dans Agicap, rapprochez la [trésorerie nette](/ressources/glossaire/tresorerie-nette) des relevés bancaires. Si le [ratio de liquidité générale](/ressources/glossaire/liquidite-generale) dépasse 1, quelles créances arriveront trop tard pour payer les salaires ?",
    en: "Before setting the opening balance in Agicap, reconcile [net cash](/ressources/glossaire/tresorerie-nette) with the bank statements. Even if the [current ratio](/ressources/glossaire/liquidite-generale) exceeds 1, which customer payments will arrive too late for payroll?",
    es: "Antes de fijar el saldo inicial en Agicap, cuadre la [tesorería neta](/ressources/glossaire/tresorerie-nette) con los extractos bancarios. Aunque el [ratio de liquidez](/ressources/glossaire/liquidite-generale) supere 1, ¿qué cobros llegarán demasiado tarde para pagar las nóminas?",
  },
  "/ressources/blog/quand-embaucher-daf-externalise-5-signes": {
    fr: "Un nouveau salaire alourdit les charges fixes. Avant de recruter, testez [l’effet du levier opérationnel](/ressources/glossaire/levier-operationnel) si le carnet de commandes baisse de 10 %.",
    en: "A permanent hire raises fixed costs. Before recruiting, use [operating leverage](/ressources/glossaire/levier-operationnel) to see how a 10% fall in orders would affect profit.",
    es: "Una contratación fija eleva los costes de estructura. Antes de ampliar la plantilla, simule el [apalancamiento operativo](/ressources/glossaire/levier-operationnel) si los pedidos caen un 10 %.",
  },
  "/services/gestion-financiere-externalisee": {
    fr: "Lors d’un refinancement, calculez la [couverture des intérêts](/ressources/glossaire/ratio-couverture-interets) au nouveau taux. Vérifiez ensuite la [couverture du service de la dette](/ressources/glossaire/dscr) au trimestre où commence le remboursement du capital.",
    en: "When refinancing, check [interest coverage](/ressources/glossaire/ratio-couverture-interets) at the new rate. Then calculate the [debt service coverage ratio](/ressources/glossaire/dscr) for the quarter when principal repayments start.",
    es: "Al refinanciar, calcule la [cobertura de intereses](/ressources/glossaire/ratio-couverture-interets) con el nuevo tipo. Compruebe después el [ratio de cobertura del servicio de la deuda](/ressources/glossaire/dscr) en el trimestre en que empiece a devolver el principal.",
  },
  "/ressources/outils/cegid-loop": {
    fr: "Pour tester le [cut-off comptable](/ressources/glossaire/cut-off-comptable) dans Cegid Loop, prenez une facture de décembre couvrant un abonnement de décembre à février. Vérifiez que les deux mois de l’exercice suivant figurent en [produits constatés d’avance](/ressources/glossaire/produits-constates-avance) à la clôture du 31 décembre.",
    en: "Test the [year-end cut-off](/ressources/glossaire/cut-off-comptable) in Cegid Loop with a December invoice for a subscription running from December to February. At 31 December, check that the two months still to deliver appear as [deferred revenue](/ressources/glossaire/produits-constates-avance).",
    es: "Para probar el [corte contable](/ressources/glossaire/cut-off-comptable) en Cegid Loop, elija una factura de diciembre por una suscripción de diciembre a febrero. Al cierre del 31 de diciembre, compruebe que los dos meses pendientes figuran como [ingresos anticipados](/ressources/glossaire/produits-constates-avance).",
  },
  "/ressources/blog/levee-de-fonds-guide": {
    fr: "Si le tour inclut un prêt, recalculez la [couverture des intérêts](/ressources/glossaire/ratio-couverture-interets) au taux proposé. Vérifiez aussi si une baisse de l’EBITDA vous ferait franchir le seuil du [covenant bancaire](/ressources/glossaire/covenant-bancaire).",
    en: "If the round includes a loan, check [interest coverage](/ressources/glossaire/ratio-couverture-interets) at the proposed rate. How far could EBITDA fall before you breach the [loan covenant](/ressources/glossaire/covenant-bancaire)?",
    es: "Si la ronda incluye un préstamo, calcule la [cobertura de intereses](/ressources/glossaire/ratio-couverture-interets) con el tipo propuesto. ¿Cuánto podría caer el EBITDA antes de incumplir el [compromiso financiero](/ressources/glossaire/covenant-bancaire) del contrato?",
  },
  "/ressources/outils/okimia": {
    fr: "Pour maintenir douze mois de visibilité, distinguez dans votre [prévision glissante](/ressources/glossaire/rolling-forecast) le nouveau mois ajouté des révisions de dates de paiement. À la clôture, le [ratio de liquidité réduite](/ressources/glossaire/ratio-liquidite-reduite) indique la part des dettes courantes couverte sans vendre les stocks.",
    en: "To keep twelve months in view, split the [rolling forecast](/ressources/glossaire/rolling-forecast) movement between the new month and changes to existing payment dates. At month end, the [quick ratio](/ressources/glossaire/ratio-liquidite-reduite) shows how much of your current liabilities you could cover without selling stock.",
    es: "Para mantener doce meses de visibilidad, separe en la [previsión continua](/ressources/glossaire/rolling-forecast) el efecto del mes nuevo de los cambios en las fechas de cobro. Al cierre, la [prueba ácida](/ressources/glossaire/ratio-liquidite-reduite) indica qué parte del pasivo corriente se puede cubrir sin vender existencias.",
  },
  "/ressources/outils/qonto": {
    fr: "Un virement reçu sur Qonto peut rester sans référence de facture. Avant toute relance, [reconstituez l’encours client](/ressources/glossaire/encours-client) et vérifiez les paiements non affectés.",
    en: "A transfer into Qonto may lack an invoice reference. [Reconcile trade receivables](/ressources/glossaire/encours-client) and check unallocated payments before chasing the customer.",
    es: "Una transferencia recibida en Qonto puede llegar sin referencia de factura. [Concilie el saldo de clientes](/ressources/glossaire/encours-client) y revise los cobros pendientes de asignar antes de reclamar.",
  },
  "/ressources/outils/power-bi": {
    fr: "Dans Power BI, partez de la [marge brute](/ressources/glossaire/marge-brute) par canal. Déduisez les commissions et frais de livraison variables encore à imputer pour obtenir la [marge sur coûts variables](/ressources/glossaire/marge-sur-couts-variables), puis documentez la [clé de répartition](/ressources/glossaire/comptabilite-analytique) des frais fixes communs. Comptez chaque coût une seule fois.",
    en: "In Power BI, start with [gross margin](/ressources/glossaire/marge-brute) by channel. Deduct any variable commissions and delivery costs still to account for to get [contribution margin](/ressources/glossaire/marge-sur-couts-variables). Show the [allocation basis](/ressources/glossaire/comptabilite-analytique) for shared overheads separately.",
    es: "En Power BI, parta del [margen bruto](/ressources/glossaire/marge-brute) de cada canal. Reste las comisiones y los gastos de envío variables que queden por imputar para obtener el [margen de contribución](/ressources/glossaire/marge-sur-couts-variables). Muestre aparte el [criterio de reparto](/ressources/glossaire/comptabilite-analytique) de los costes fijos comunes.",
  },
  "/ressources/outils/payhawk": {
    fr: "Un fournisseur propose 2 % de remise pour un règlement anticipé. Comparez le [gain net de l’escompte](/ressources/glossaire/escompte-reglement) au montant de trésorerie à avancer si vous réduisez le [délai de paiement fournisseur](/ressources/glossaire/dpo-delai-fournisseur) sur toutes ses factures.",
    en: "A supplier offers 2% off for early payment. Work out the [net saving after financing costs](/ressources/glossaire/escompte-reglement) and check how much cash a shorter [supplier payment period](/ressources/glossaire/dpo-delai-fournisseur) would tie up across all its invoices.",
    es: "Un proveedor ofrece un 2 % de descuento por pronto pago. Calcule el [ahorro neto tras la financiación](/ressources/glossaire/escompte-reglement) y cuánto efectivo tendría que adelantar al acortar el [plazo de pago](/ressources/glossaire/dpo-delai-fournisseur) de todas sus facturas.",
  },
  "/ressources/blog/cas-etude-happy-scribe": {
    fr: "Pour comparer deux éditeurs SaaS avec la [règle des 40](/ressources/glossaire/regle-des-40-saas), choisissez la même mesure de rentabilité. Si vous retenez la marge de trésorerie disponible, divisez le [free cash flow](/ressources/glossaire/flux-tresorerie-disponible) par le chiffre d’affaires du même exercice. Pour votre propre activité SaaS, estimez le [délai de récupération du CAC](/ressources/glossaire/delai-recuperation-cac) sur la marge brute.",
    en: "When benchmarking two SaaS companies with the [Rule of 40](/ressources/glossaire/regle-des-40-saas), use the same profitability measure for both. For a cash-based margin, divide [free cash flow](/ressources/glossaire/flux-tresorerie-disponible) by revenue for the same year. For your own SaaS business, estimate the [CAC payback period](/ressources/glossaire/delai-recuperation-cac) using gross profit.",
    es: "Para comparar dos empresas SaaS con la [regla del 40](/ressources/glossaire/regle-des-40-saas), utilice la misma medida de rentabilidad. Si elige el margen de caja libre, divida el [flujo de caja libre](/ressources/glossaire/flux-tresorerie-disponible) entre las ventas del mismo ejercicio. En su propio negocio SaaS, calcule el [plazo de recuperación del CAC](/ressources/glossaire/delai-recuperation-cac) con el margen bruto.",
  },
  "/daf-externalise/deep-tech": {
    fr: "Pour chiffrer le passage du prototype à la série, distinguez [investissements et charges d’exploitation](/ressources/glossaire/capex-opex). Recalculez la [rentabilité des capitaux investis](/ressources/glossaire/rentabilite-capitaux-investis) si la ligne de production reste six mois sans commande.",
    en: "When budgeting for the move from prototype to production, separate [capital spending from operating expenses](/ressources/glossaire/capex-opex). Recalculate [return on invested capital](/ressources/glossaire/rentabilite-capitaux-investis) if the line stands idle for six months.",
    es: "Al presupuestar el paso del prototipo a la serie, distinga entre [inversión y gasto operativo](/ressources/glossaire/capex-opex). Recalcule la [rentabilidad del capital invertido](/ressources/glossaire/rentabilite-capitaux-investis) si la línea de producción pasa seis meses sin pedidos.",
  },
  "/daf-externalise/ecommerce": {
    fr: "Un canal peut dégager une bonne marge et immobiliser des mois de trésorerie. Comparez la [rotation des stocks](/ressources/glossaire/rotation-stocks) et le [cycle de trésorerie](/ressources/glossaire/cycle-conversion-tresorerie) par canal. Vérifiez aussi que chaque équipe distingue [taux de marge et taux de marque](/ressources/glossaire/taux-marge-taux-marque).",
    en: "A profitable channel can tie up cash for months. Compare [inventory turnover](/ressources/glossaire/rotation-stocks) and the [cash conversion cycle](/ressources/glossaire/cycle-conversion-tresorerie) across channels. Check that each team distinguishes [markup from margin](/ressources/glossaire/taux-marge-taux-marque).",
    es: "Un canal rentable puede inmovilizar efectivo durante meses. Compare la [rotación de existencias](/ressources/glossaire/rotation-stocks) y el [ciclo de caja](/ressources/glossaire/cycle-conversion-tresorerie) de cada canal. Compruebe que los equipos distinguen el [margen sobre ventas del recargo sobre el coste](/ressources/glossaire/taux-marge-taux-marque).",
  },
  "/daf-externalise/industrie": {
    fr: "Pour fixer le prix catalogue, commencez par [calculer le coût de revient](/ressources/glossaire/cout-revient). Pour accepter une série supplémentaire, comparez plutôt le prix proposé au [coût marginal d’une commande](/ressources/glossaire/cout-marginal), heures supplémentaires comprises.",
    en: "Use a [unit cost calculation](/ressources/glossaire/cout-revient) to set list prices. When deciding whether to accept an extra production run, compare the offer with the [marginal cost of an order](/ressources/glossaire/cout-marginal), including overtime.",
    es: "Para fijar la tarifa conviene [calcular el coste unitario](/ressources/glossaire/cout-revient). Para aceptar una serie adicional, compare el precio ofrecido con el [coste marginal de un pedido](/ressources/glossaire/cout-marginal), incluidas las horas extra.",
  },
  "/daf-externalise/temps-partage": {
    fr: "Précisez le [rôle du DAF à temps partagé](/ressources/glossaire/fractional-cfo) entre deux journées de présence. Pour comparer deux forfaits, incluez le temps de préparation des clôtures dans le [calcul du TJM](/ressources/glossaire/taux-journalier-moyen).",
    en: "Agree on the [fractional CFO’s responsibilities](/ressources/glossaire/fractional-cfo) between visits. When comparing retainers, include time spent preparing the monthly close in the [effective day rate](/ressources/glossaire/taux-journalier-moyen).",
    es: "Concrete las [funciones del CFO a tiempo parcial](/ressources/glossaire/fractional-cfo) entre visitas. Para comparar dos cuotas, incluya las horas de preparación del cierre en la [tarifa efectiva por hora](/ressources/glossaire/taux-journalier-moyen).",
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
    fr: "Joignez au dossier le [calcul de la dette nette](/ressources/glossaire/dette-nette) à la date des comptes. Identifiez les soldes bancaires indisponibles pour que l’investisseur puisse refaire le rapprochement. Si un [SAFE post-money](/ressources/glossaire/safe-post-money) est en circulation, détaillez le calcul de sa conversion.",
    en: "Include the [net debt calculation](/ressources/glossaire/dette-nette) as at the reporting date. Flag restricted cash so the investor can reconcile the figures to the bank statements. For any outstanding [post-money SAFE](/ressources/glossaire/safe-post-money), include the conversion calculation.",
    es: "Incluya el [cálculo de la deuda neta](/ressources/glossaire/dette-nette) a la fecha de cierre. Identifique el efectivo restringido para que el inversor pueda contrastar las cifras con los extractos bancarios. Si hay un [SAFE post-money](/ressources/glossaire/safe-post-money) pendiente, adjunte el cálculo de su conversión.",
  },
  "/ressources/blog/suivi-budgetaire-mensuel": {
    fr: "Pour [décomposer un écart budgétaire](/ressources/glossaire/ecart-budgetaire), isolez les effets de prix et de volume. Une [analyse de sensibilité](/ressources/glossaire/analyse-sensibilite) indique ensuite quelle hypothèse pèse le plus sur la prévision du mois prochain.",
    en: "Start your [budget variance analysis](/ressources/glossaire/ecart-budgetaire) by separating price and volume effects. Use [sensitivity analysis](/ressources/glossaire/analyse-sensibilite) to see which assumption matters most for next month’s forecast.",
    es: "En el [análisis de desviaciones presupuestarias](/ressources/glossaire/ecart-budgetaire), separe primero el efecto del precio y el del volumen. Después, utilice un [análisis de sensibilidad](/ressources/glossaire/analyse-sensibilite) para decidir qué hipótesis revisar el mes siguiente.",
  },
  "/ressources/blog/organiser-sa-direction-financiere": {
    fr: "À chaque clôture, comparez les ventes au [seuil de rentabilité](/ressources/glossaire/seuil-rentabilite). La [marge de sécurité](/ressources/glossaire/marge-securite) couvre-t-elle le chiffre d’affaires du plus gros contrat à renouveler ?",
    en: "At each close, compare sales with the [break-even point](/ressources/glossaire/seuil-rentabilite). Is the [margin of safety](/ressources/glossaire/marge-securite) large enough to absorb the loss of the biggest contract up for renewal?",
    es: "En cada cierre, compare las ventas con el [umbral de rentabilidad](/ressources/glossaire/seuil-rentabilite). ¿Basta el [margen de seguridad](/ressources/glossaire/marge-securite) para absorber la pérdida del mayor contrato pendiente de renovación?",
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
    fr: "Pour comparer vos canaux, déduisez les retours et remises avant de calculer la [marge brute](/ressources/glossaire/marge-brute). Une marge de 40 € sur un produit acheté 60 € et vendu 100 € représente 40 % des ventes. Le [taux de marge sur achat](/ressources/glossaire/taux-marge-taux-marque) atteint, lui, 66,7 %.",
    en: "For your own channel comparison, deduct returns and discounts before calculating [gross margin](/ressources/glossaire/marge-brute). A €40 profit on an item bought for €60 and sold for €100 equals 40% of sales. The [markup on cost](/ressources/glossaire/taux-marge-taux-marque) is 66.7%.",
    es: "Para comparar sus canales, reste devoluciones y descuentos antes de calcular el [margen bruto](/ressources/glossaire/marge-brute). Un margen de 40 € en un producto comprado por 60 € y vendido por 100 € equivale al 40 % de la venta. El [recargo sobre el coste](/ressources/glossaire/taux-marge-taux-marque) es del 66,7 %.",
  },
  "/ressources/outils/equify": {
    fr: "Pour contrôler un plan d’attribution, choisissez une date de départ fictive. Comparez les droits acquis la veille et le lendemain du premier palier du [calendrier de vesting](/ressources/glossaire/vesting).",
    en: "Test the plan with a hypothetical departure date. Compare the shares earned just before and just after the first milestone in the [vesting schedule](/ressources/glossaire/vesting).",
    es: "Pruebe el plan con una fecha de salida ficticia. Compare los derechos adquiridos justo antes y después del primer hito del [calendario de vesting](/ressources/glossaire/vesting).",
  },
  "/ressources/outils/leanpay": {
    fr: "Si les relances font baisser le [délai moyen de paiement client](/ressources/glossaire/dso-delai-paiement-client), recalculez le [coût de l’affacturage](/ressources/glossaire/affacturage) sur la durée de financement encore nécessaire. Avant de relancer, déduisez tout [acompte client](/ressources/glossaire/acompte-client) déjà encaissé.",
    en: "If reminders bring down [days sales outstanding](/ressources/glossaire/dso-delai-paiement-client), recalculate [invoice factoring costs](/ressources/glossaire/affacturage) for the shorter funding period. Deduct any [customer deposit](/ressources/glossaire/acompte-client) already received before chasing payment.",
    es: "Si los recordatorios reducen el [periodo medio de cobro](/ressources/glossaire/dso-delai-paiement-client), recalcule el [coste del factoring](/ressources/glossaire/affacturage) para el nuevo plazo de financiación. Antes de reclamar el pago, reste el [anticipo del cliente](/ressources/glossaire/acompte-client) ya cobrado.",
  },
  "/ressources/outils/pennylane": {
    fr: "Pour tester le [rapprochement bancaire](/ressources/glossaire/rapprochement-bancaire), prenez un virement qui règle trois factures. Vérifiez que le solde de chacune tombe à zéro sans créer de paiement en double.",
    en: "To test [bank reconciliation](/ressources/glossaire/rapprochement-bancaire), choose a single transfer that settles three invoices. Check that each balance clears without recording the payment twice.",
    es: "Para probar la [conciliación bancaria](/ressources/glossaire/rapprochement-bancaire), elija una transferencia que liquide tres facturas. Compruebe que los tres saldos queden a cero sin duplicar el pago.",
  },
  "/ressources/outils/spendesk": {
    fr: "Faites approuver une commande avant réception de la facture. Comparez les montants de [budget engagé et disponible](/ressources/glossaire/budget-engage) pour vérifier que la somme réservée ne peut pas être dépensée deux fois. À l’export, vérifiez que le [plan analytique](/ressources/glossaire/plan-analytique) couvre chaque dépense une seule fois.",
    en: "Approve a purchase before the invoice arrives. Compare [committed and available budget](/ressources/glossaire/budget-engage) figures to check that the same funds cannot be allocated twice. After exporting, check for missing or duplicate allocations in your [cost centre accounts](/ressources/glossaire/plan-analytique).",
    es: "Apruebe un pedido antes de recibir la factura. Compare las cifras de [presupuesto comprometido y disponible](/ressources/glossaire/budget-engage) para comprobar que el importe reservado no pueda asignarse dos veces. Tras exportar, compruebe que los [centros de coste](/ressources/glossaire/plan-analytique) recogen cada gasto una sola vez.",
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
    fr: "Si le prix dépend des bénéfices futurs, [simulez le complément de prix](/ressources/glossaire/earn-out) avec les frais de siège prévus. Quel effet le remplacement des machines aurait-il sur la [rentabilité des capitaux investis](/ressources/glossaire/rentabilite-capitaux-investis) après l’acquisition ?",
    en: "If the price depends on future earnings, [model the earn-out](/ressources/glossaire/earn-out) with the proposed head office charges. How would replacing equipment affect [return on invested capital](/ressources/glossaire/rentabilite-capitaux-investis) after the acquisition?",
    es: "Si el precio depende del beneficio futuro, [simule el pago variable](/ressources/glossaire/earn-out) con los gastos centrales previstos. ¿Cómo afectaría la renovación de maquinaria a la [rentabilidad del capital invertido](/ressources/glossaire/rentabilite-capitaux-investis) tras la compra?",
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
    fr: "Désignez la personne qui recense les [factures non parvenues](/ressources/glossaire/factures-non-parvenues) et celle qui vérifiera la reprise des estimations à réception des justificatifs. Fixez avec le prestataire le calendrier de [clôture mensuelle](/ressources/glossaire/cloture-mensuelle) et la date de remise des comptes.",
    en: "Agree who records [accrued expenses](/ressources/glossaire/factures-non-parvenues) at month end and who checks the estimates against incoming invoices. Set a [month-end close](/ressources/glossaire/cloture-mensuelle) timetable and a delivery date for the accounts with your provider.",
    es: "Acuerde quién registra las [facturas pendientes de recibir](/ressources/glossaire/factures-non-parvenues) al cierre y quién contrasta las estimaciones con las facturas que lleguen después. Fije con la asesoría el calendario de [cierre mensual](/ressources/glossaire/cloture-mensuelle) y la fecha de entrega de las cuentas.",
  },
  "/ressources/blog/term-sheet-negocier-clauses-cles": {
    fr: "Avant de signer, vérifiez si les intérêts courus entrent dans la [conversion des obligations](/ressources/glossaire/obligation-convertible). Ajoutez les actions correspondantes à la [table de capitalisation](/ressources/glossaire/cap-table) pour lire la part des fondateurs après le tour.",
    en: "Before signing, check whether accrued interest counts towards [bond conversion](/ressources/glossaire/obligation-convertible). Add the resulting shares to the [cap table](/ressources/glossaire/cap-table) to see how much the founders will own after the round.",
    es: "Antes de firmar, compruebe si los intereses devengados entran en la [conversión de obligaciones](/ressources/glossaire/obligation-convertible). Añada las nuevas acciones a la [tabla de capitalización](/ressources/glossaire/cap-table) para ver qué porcentaje conservarán los fundadores.",
  },
  "/ressources/outils/carta": {
    fr: "Avant de saisir la levée, vous pouvez [simuler une table de capitalisation](/ressources/glossaire/cap-table) avec le nombre d’actions prévu. Vérifiez ensuite le pourcentage détenu par chaque associé. Pour préparer le tour suivant, simulez la [dilution du capital sur deux levées](/ressources/glossaire/dilution-capital).",
    en: "Before entering a funding round, use the [cap table calculator](/ressources/glossaire/cap-table) to check each shareholder’s expected ownership after the issue. Model [equity dilution over two rounds](/ressources/glossaire/dilution-capital) before raising again.",
    es: "Antes de registrar una ronda puede [preparar la tabla de capitalización](/ressources/glossaire/cap-table) con el número de acciones previsto. Compruebe después el porcentaje de cada socio. Si prevé otra ampliación, calcule la [dilución en dos rondas](/ressources/glossaire/dilution-capital).",
  },
  "/ressources/outils/gestion-depenses": {
    fr: "Lors de la revue des abonnements, bâtissez un [budget base zéro](/ressources/glossaire/budget-base-zero) à partir des accès encore nécessaires. Vérifiez la date de renouvellement avant de retenir l’économie.",
    en: "Try [zero-based budgeting](/ressources/glossaire/budget-base-zero) for software subscriptions. Count the seats each team still needs and check renewal dates before booking any saving.",
    es: "Prepare un [presupuesto base cero](/ressources/glossaire/budget-base-zero) para las suscripciones a partir de las licencias necesarias. Compruebe la fecha de renovación antes de contar con el ahorro.",
  },
  "/services/comptabilite-externalisation": {
    fr: "Demandez à votre prestataire le calendrier des [charges constatées d’avance](/ressources/glossaire/charges-constatees-avance). À la clôture annuelle, faites aussi préciser quels amortissements il réintègre pour passer du résultat net à la [capacité d’autofinancement](/ressources/glossaire/capacite-autofinancement).",
    en: "Ask your provider for a schedule of [prepaid expenses](/ressources/glossaire/charges-constatees-avance). When reviewing French accounts, check which depreciation charges the team adds back to net income to calculate [self-financing capacity](/ressources/glossaire/capacite-autofinancement).",
    es: "Pida a su proveedor el desglose de [gastos anticipados](/ressources/glossaire/charges-constatees-avance). Si revisa las cuentas de una filial francesa, compruebe qué amortizaciones suma al resultado neto para calcular la [capacidad de autofinanciación](/ressources/glossaire/capacite-autofinancement).",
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
