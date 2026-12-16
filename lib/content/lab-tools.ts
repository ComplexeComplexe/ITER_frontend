import type { Locale } from '@/lib/i18n';
import type { demoIds } from './lab-demos';

type Exercise = typeof demoIds[number] | 'cashflow';
type Translation = Record<Locale, readonly [question: string, answer: string, action: string]>;

export const labTools = {
  pennylane: {
    target: 'lettrage',
    fr: ['Peut-on lettrer un virement dans Pennylane sur le seul montant\u00a0?', 'Deux factures ouvertes de 2\u00a0400\u00a0€ pour le même client suffisent à rendre le choix incertain. Dans le processus conçu par Iter, un export EBP indique les pièces réglées. L’équipe simule le lettrage avant tout envoi à l’API Pennylane. Une facture encore ouverte dans EBP reste hors du lot.', 'Tester un virement sans référence'],
    en: ['Is the amount enough to match a payment in Pennylane?', 'If one customer has two open invoices for €2,400, either could match. In the process Iter designed, an EBP export identifies the invoices paid. The team runs a simulation before sending any matches to the Pennylane API. Invoices still open in EBP stay out of the batch.', 'Try matching a payment without a reference'],
    es: ['¿Basta el importe para asignar un cobro en Pennylane?', 'Si un cliente tiene dos facturas pendientes de 2.400\u00a0€ cada una, el importe deja dos opciones. En el proceso diseñado por Iter, un fichero de EBP identifica las facturas pagadas. El equipo simula la conciliación antes de enviar el lote a la API de Pennylane y excluye las facturas que siguen abiertas en EBP.', 'Probar un cobro sin referencia'],
  },
  pleo: {
    target: 'reporting',
    fr: ['La dépense Pleo figure déjà dans le grand livre. Faut-il la rajouter au reporting\u00a0?', 'Non. Servez-vous de l’export Pleo pour retrouver la pièce et vérifier son affectation. Si le paiement et la facture alimentent chacun une ligne de charges, rapprochez leurs références avant de commenter l’écart avec le budget.', 'Voir l’effet d’une facture importée deux fois'],
    en: ['Should I add a Pleo expense if it is already in the ledger?', 'No. Use the Pleo export to find the receipt and check where the cost was allocated. If the card payment and the invoice both appear as expenses, check their references before explaining the variance against budget.', 'See how a duplicate invoice affects the report'],
    es: ['¿Hay que sumar un gasto de Pleo si ya está en el libro mayor?', 'No. Utilice el fichero de Pleo para localizar el justificante y comprobar la imputación. Si el pago con tarjeta y la factura figuran como dos gastos, coteje sus referencias antes de explicar la desviación presupuestaria.', 'Ver el efecto de duplicar una factura'],
  },
  'power-bi': {
    target: 'reporting',
    fr: ['Pourquoi le total dans Power BI dépasse-t-il celui du fichier source\u00a0?', 'Vérifiez combien de fois chaque numéro de pièce apparaît après la fusion des tables. Si une facture rejoint deux lignes de la table des catégories, son montant peut être additionné deux fois. Comparez les totaux avant et après cette étape, puis corrigez la correspondance avant de publier.', 'Recalculer les charges après correction'],
    en: ['Why is the Power BI total higher than the source file?', 'Count the rows for each invoice after merging the tables. An invoice that matches two category records can double the cost in the report. Compare totals either side of the merge and correct the mapping before publishing.', 'Recalculate costs without the duplicate'],
    es: ['¿Por qué el total de Power BI supera al del fichero original?', 'Cuente las filas de cada factura tras combinar las tablas. Si una factura coincide con dos filas de la tabla de categorías, el informe puede sumar dos veces el gasto. Compare los totales antes y después del cruce y corrija la correspondencia antes de publicar.', 'Recalcular los gastos sin el duplicado'],
  },
  sage: {
    target: 'migration-erp',
    fr: ['Quels soldes comparer avant une migration vers Sage\u00a0?', 'Arrêtez les deux balances à la même date. Pour chaque client, comparez les factures ouvertes et les avoirs encore disponibles. Un avoir repris deux fois réduit la créance. Demandez la liste des pièces concernées avant de valider la bascule.', 'Retrouver un avoir en double dans la reprise'],
    en: ['Which balances should you check before moving to Sage?', 'Use the same cut-off date for both trial balances. Compare each customer’s outstanding invoices and unused credit notes. Importing a credit note twice understates receivables. Ask for the itemised difference before signing off the migration.', 'Find a duplicate credit note in the opening balances'],
    es: ['¿Qué saldos hay que comprobar antes de migrar a Sage?', 'Use la misma fecha de corte en ambos balances de sumas y saldos. Compare las facturas pendientes y los abonos sin aplicar de cada cliente. Un abono duplicado reduce el saldo a cobrar. Pida el detalle de la diferencia antes de autorizar el cambio.', 'Localizar un abono duplicado en la migración'],
  },
  spendesk: {
    target: 'budget',
    fr: ['Un budget disponible suffit-il pour approuver un achat dans Spendesk\u00a0?', 'Demandez à tester un achat de 6\u00a0000\u00a0€ avec un budget restant de 7\u00a0000\u00a0€ et une délégation de 5\u00a0000\u00a0€. Le budget couvre la dépense. Dans cet exemple, seul le directeur peut l’autoriser. Vérifiez qui reçoit la demande et quelle trace reste après validation.', 'Tester le plafond de signature du manager'],
    en: ['Can a manager approve any purchase within budget in Spendesk?', 'Ask to test a €6,000 order with €7,000 left in the budget and a €5,000 approval limit. The team can afford it, but in this example a director must approve it. Check who receives the request and how the decision is recorded.', 'Test the manager’s approval limit'],
    es: ['¿Puede un responsable aprobar cualquier compra que entre en el presupuesto en Spendesk?', 'Pida una prueba con un pedido de 6.000\u00a0€, un saldo disponible de 7.000\u00a0€ y un límite de autorización de 5.000\u00a0€. Hay presupuesto, pero en este ejemplo debe aprobarlo la dirección. Compruebe quién recibe la solicitud y dónde queda registrada la decisión.', 'Probar el límite de autorización'],
  },
  qonto: {
    target: 'budget',
    fr: ['Le solde du compte Qonto permet-il de signer un devis\u00a0?', 'Le solde indique ce qui est en banque. Pour décider, déduisez aussi du budget de l’équipe les bons de commande signés qui attendent encore une facture. Vérifiez séparément que la trésorerie couvrira les paiements à leur échéance.', 'Déduire les commandes en attente du budget'],
    en: ['Can I approve a quote based on my Qonto balance?', 'The balance tells you what is in the bank. To check the team’s budget, deduct signed purchase orders still awaiting an invoice as well as costs already booked. Check separately that you will have enough cash on the payment dates.', 'Deduct open orders from the budget'],
    es: ['¿Puedo aceptar una oferta con solo mirar el saldo de Qonto?', 'El saldo indica cuánto dinero hay en el banco. Al calcular el presupuesto disponible del equipo, reste también los pedidos firmados pendientes de factura. Compruebe por separado si habrá liquidez cuando venzan los pagos.', 'Descontar los pedidos pendientes del presupuesto'],
  },
  leanpay: {
    target: 'lettrage',
    fr: ['Quelle relance suspendre si un client a payé sans référence\u00a0?', 'Lorsque deux factures peuvent correspondre, mettez les relances concernées en attente dans votre procédure de recouvrement. Demandez l’avis de règlement au client. Une fois la pièce identifiée, actualisez la balance âgée avant de relancer le solde restant.', 'Choisir la facture à partir de la référence'],
    en: ['Which reminder should you pause when a payment has no reference?', 'If two invoices could match, pause reminders for both while you request remittance advice from the customer. Once you identify the paid invoice, update the aged receivables report before chasing the remaining balance.', 'Match an invoice using the payment reference'],
    es: ['¿Qué reclamación conviene pausar si llega un cobro sin referencia?', 'Si el pago puede corresponder a dos facturas, deje en espera ambos avisos y pida al cliente el justificante con el detalle del pago. Cuando identifique la factura, actualice el informe de saldos por antigüedad antes de reclamar la deuda restante.', 'Identificar la factura por la referencia del cobro'],
  },
  agicap: {
    target: 'cashflow',
    fr: ['Une facture vient d’être encaissée. Pourquoi la prévision augmente-t-elle deux fois\u00a0?', 'Dans votre test d’Agicap, faites entrer un virement correspondant à une facture déjà prévue. Vérifiez que le flux attendu disparaît lorsque le mouvement bancaire prend sa place. Si les deux restent dans le calcul, le solde de fin de semaine est surestimé.', 'Voir comment contrôler une prévision actualisée'],
    en: ['Why did a receipt increase the cash forecast twice?', 'When testing Agicap, use a bank transfer for an invoice already in the forecast. Check that the actual receipt replaces the expected cash inflow. Counting both overstates the closing bank balance for the week.', 'See how to check a refreshed cash forecast'],
    es: ['¿Por qué un cobro puede inflar la previsión de tesorería?', 'Al probar Agicap, utilice una transferencia correspondiente a una factura ya prevista. Compruebe que el cobro real sustituye a la entrada prevista. Si se suman ambos importes, el saldo estimado al final de la semana será demasiado alto.', 'Ver cómo revisar una previsión actualizada'],
  },
  okimia: {
    target: 'cashflow',
    fr: ['Comment tester un encaissement partiel dans Okimia\u00a0?', 'Prenez une facture fictive de 8\u00a0000\u00a0€ dont 3\u00a0000\u00a0€ arrivent cette semaine. Il reste 5\u00a0000\u00a0€ à prévoir. Vérifiez où modifier la date de ce solde sans déplacer le paiement déjà reçu. Le commercial confirme la nouvelle échéance avec le client.', 'Suivre le passage du prévisionnel au réalisé'],
    en: ['How do I test a part payment in Okimia?', 'Try an €8,000 invoice with €3,000 paid this week. Only €5,000 should remain in the forecast. Check where to change the due date for the balance without moving the receipt already recorded. Ask the account manager to confirm the new date with the customer.', 'Follow a forecast through to actual receipts'],
    es: ['¿Cómo se comprueba un cobro parcial en Okimia?', 'Pruebe con una factura ficticia de 8.000\u00a0€ y un cobro de 3.000\u00a0€ esta semana. Quedan 5.000\u00a0€ por cobrar. Compruebe dónde cambiar la fecha del saldo pendiente sin mover el ingreso ya registrado. El equipo comercial confirma la nueva fecha con el cliente.', 'Ver cómo comparar la previsión con los cobros reales'],
  },
} as const satisfies Record<string, Translation & { target: Exercise }>;

export type LabTool = keyof typeof labTools;


export const labChecks = [
  {
    id: 'monthly-close', tools: ['pleo', 'power-bi'],
    fr: ['Quand envoyer le reporting mensuel\u00a0?', 'Chez Iter, l’équipe vérifie les pièces manquantes et les comptes à justifier avant d’actualiser les classeurs Excel à partir des exports de Holded, Pennylane ou Pleo. Le DAF relit les écarts avec le budget et le mois précédent avant l’envoi.'],
    en: ['Can the monthly report go out as soon as the books close?', 'At Iter, the team checks for missing receipts and balances that need explaining before refreshing the Excel workbooks with exports from Holded, Pennylane or Pleo. The CFO reviews variances against budget and the previous month before sending the report.'],
    es: ['¿Se puede enviar el informe mensual en cuanto se cierra la contabilidad?', 'En Iter, el equipo revisa los justificantes que faltan y los saldos pendientes de aclarar antes de actualizar los libros de Excel con datos de Holded, Pennylane o Pleo. El director financiero revisa las desviaciones frente al presupuesto y al mes anterior antes del envío.'],
  },
  {
    id: 'cashflow', tools: ['agicap', 'okimia'],
    fr: ['Quelles dates garder dans la prévision de trésorerie\u00a0?', 'Dans un modèle développé par Iter, un script Python actualise Excel à partir des relevés bancaires et du grand livre. Le DAF examine les écarts et confirme les dates à venir. Exemple fictif : un règlement attendu le 28 arrive le 3 du mois suivant. Il faut expliquer le décalage sur le mois clos et retirer la prévision dès que la banque confirme le paiement.'],
    en: ['Which dates belong in the cash forecast?', 'In a model built by Iter, a Python script refreshes Excel from bank statements and the general ledger. The CFO investigates differences and checks future payment dates. Suppose a receipt due on the 28th arrives on the 3rd of the next month. Explain the timing difference at month-end and remove the forecast receipt once the bank confirms payment.'],
    es: ['¿Qué fechas debe conservar la previsión de tesorería?', 'En un modelo desarrollado por Iter, un programa en Python actualiza Excel con los extractos bancarios y el libro mayor. El director financiero revisa las diferencias y valida las fechas previstas. Suponga que un cobro previsto para el día 28 llega el 3 del mes siguiente. Explique el desfase al cierre y retire la previsión cuando el banco confirme el ingreso.'],
  },
  {
    id: 'collections', tools: ['pennylane', 'leanpay'],
    fr: ['Le versement en banque couvre-t-il plusieurs factures\u00a0?', 'Dans son rapprochement hebdomadaire, Iter décompose les versements GoCardless avant de pointer les factures dans Holded. Si une pièce existe déjà, l’équipe la rattache au mouvement. Une référence ambiguë demande une vérification avant toute nouvelle écriture.'],
    en: ['Does a single bank deposit cover several invoices?', 'Each week Iter breaks down GoCardless payouts before matching invoices in Holded. If a record already exists, the team links it to the bank transaction. An unclear reference needs checking before anyone posts a new entry.'],
    es: ['¿Un ingreso bancario corresponde a varias facturas?', 'En la conciliación semanal, Iter desglosa las liquidaciones de GoCardless antes de identificar las facturas en Holded. Si el documento ya existe, el equipo lo vincula al movimiento. Cuando la referencia es ambigua, revisa el caso antes de registrar un nuevo asiento.'],
  },
  {
    id: 'handover', tools: ['sage'],
    fr: ['Que vérifier en reprenant une comptabilité\u00a0?', 'Lors d’une reprise de dossier, Iter compare la balance, le grand livre et les relevés. Le DAF vérifie chaque anomalie, puis distingue les écarts qui affectent la trésorerie de ceux qui modifient le résultat. Le dirigeant reçoit les priorités, le comptable le détail des pièces à revoir.'],
    en: ['What should you check when taking over the accounts?', 'At handover, Iter compares the trial balance, ledger and bank statements. The CFO checks each discrepancy and separates cash effects from changes to profit. The business owner gets a list of priorities and the accountant gets the entries to review.'],
    es: ['¿Qué conviene comprobar al asumir la contabilidad?', 'Al recibir la documentación, Iter coteja el balance de sumas y saldos, el libro mayor y los extractos bancarios. El director financiero revisa cada anomalía y distingue su impacto en la tesorería y en el resultado. La dirección recibe las prioridades y el equipo contable, el detalle de las partidas que debe revisar.'],
  },
  {
    id: 'approval', tools: ['spendesk', 'qonto'],
    fr: ['Un renouvellement annuel est-il déjà engagé\u00a0?', 'Dans cet exemple, un abonnement se renouvelle le 1er avril. Le préavis de résiliation expire le 1er mars. La finance envoie une alerte au responsable en février. Si le contrat est reconduit, elle réserve le montant dans le budget avant de recevoir la facture.'],
    en: ['When does a renewal become a commitment?', 'Suppose an annual subscription renews on 1 April and the cancellation deadline is 1 March. Finance alerts the budget holder in February. If the contract rolls over, finance sets the amount aside before the invoice arrives.'],
    es: ['¿Cuándo se considera comprometida una renovación?', 'En este ejemplo, una suscripción anual se renueva el 1 de abril y el plazo para cancelarla termina el 1 de marzo. En febrero, el equipo financiero avisa al responsable del presupuesto. Si se renueva el contrato, reserva el importe antes de recibir la factura.'],
  },
] as const satisfies readonly ({ id: string; tools: readonly LabTool[] } & Record<Locale, readonly [string, string]>)[];
