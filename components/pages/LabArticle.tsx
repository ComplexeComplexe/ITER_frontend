import CloudBudgetExample, { cloudBudgetHeading } from '@/components/finance/CloudBudgetExample';
import BudgetExample from '@/components/finance/BudgetExample';
import Link from 'next/link';
import { buildMetadata } from '@/lib/metadata';
import type { Locale } from '@/lib/i18n';
import { parityHref } from '@/lib/locale-route-map';
import { labArticles, LAB_DATE, type LabTopic } from '@/lib/content/lab-articles';
import { getBlogPost } from '@/lib/content/blog-posts';
import BlogPostPageRefonte from './BlogPostPageRefonte';

export function labMetadata(topic: LabTopic, locale: Locale) {
  const a = labArticles[topic];
  const meta = buildMetadata({locale, path: a.paths[locale], localizedPaths: a.paths, title: a.title[locale], description: a.description[locale]});
  const image = {url: 'https://www.iteradvisors.com' + a.image[locale], alt: a.alt[locale]};
  return {...meta, openGraph: {...meta.openGraph, images: [image]}, twitter: {...meta.twitter, images: [image]}};
}

const copy = {
  erp: {
    fr: {
      dek: 'Le nouvel ERP affiche 122 000 € à encaisser. L’ancien en affiche 124 000 €. Dans cet exemple fictif, nous reporterions la bascule jusqu’à retrouver les 2 000 € et vérifier les factures une par une.',
      questions: ['Comment se déroule une migration ERP côté finance ?', 'Où sont passés les 2 000 € ?', 'Quels contrôles faire si les deux soldes sont égaux ?', 'Qui peut décider de reporter le démarrage ?'],
      start: 'Migrer un ERP, le progiciel qui relie les opérations à la comptabilité, c’est transférer les données et les règles de gestion vers un nouveau système. Demandez à la comptabilité de refaire une clôture passée dans un environnement de test. Conservez les exports datés des deux systèmes à la même heure de coupure.',
      actions: ['Délimitez la reprise. Quelles factures restent ouvertes ? Qui conserve les pièces historiques et comment les consulter après le changement ?', 'Faites correspondre les codes clients, comptes et devises. Isolez les lignes sans correspondance avant le premier import.', 'Rejouez le traitement avec une facture partiellement réglée et un avoir. Comparez les soldes, puis les échéances et les montants restant dus.'],
      incident: 'L’avoir AV-042 de 2 000 € a été déduit deux fois. L’écriture est correcte dans l’ancien système. Le fichier de reprise contient deux lignes pour le même numéro d’avoir. Corrigez le fichier de test, relancez l’import sur une base propre et conservez les deux journaux. Les deux soldes reviennent à 124 000 €. Il reste à comparer les factures client par client.',
      demo: 'Retirer le doublon dans le LAB IA et exporter le contrôle',
      trap: 'Une facture de 800 € manque chez un client et une autre de 800 € apparaît deux fois chez son voisin. Le total est juste. La première relance part pourtant à la mauvaise personne.',
      checklist: ['Comparez par client et par devise le nombre de pièces, leur référence et le montant ouvert.', 'Ouvrez une facture dans chaque système. Même date d’échéance, même historique des règlements, même pièce jointe ?', 'Testez une relance sans envoi et vérifiez que le destinataire et le montant sont exacts.'],
      finish: 'Avant la dernière répétition, nommez le décideur et fixez l’heure limite pour revenir à l’ancien système. Le responsable comptable signe le rapprochement. L’intégrateur démontre la reprise après incident. Le DAF consigne les écarts encore ouverts et sa décision. Précisez où saisir les règlements reçus pendant la coupure pour ne pas les importer deux fois.',
      source: 'Liste de vérification avant mise en service de Microsoft Dynamics 365',
      related: 'Comment Iter a accompagné la migration ERP et la clôture chez Opti Digital',
    },
    en: {
      dek: 'The new ERP shows €122,000 outstanding. The old one shows €124,000. In this example we would delay the switch until we could trace the missing €2,000 and check each invoice.',
      questions: ['What does an ERP migration involve for finance?', 'Where did the €2,000 go?', 'What can matching balances hide?', 'Who can call off the switch?'],
      start: 'An ERP migration moves records and business rules to a new system that connects operations to the accounts. Ask finance to repeat a previous month-end close in a test environment. Keep dated exports from both systems using the same cut-off time.',
      actions: ['Agree on scope. Which invoices are still open? Who will keep the historical records and how will staff access them?', 'Map customer codes, accounts and currencies. Set unmatched rows aside before the first import.', 'Run a part-paid invoice and a credit note through the process. Compare balances, due dates and amounts outstanding.'],
      incident: 'In this fictional example, the import deducted the €2,000 credit note AV-042 twice. The original ledger is correct. Two rows in the transfer file share a credit note number. Correct the test file, repeat the import in a clean environment and keep both logs. Both systems now show €124,000. Check each customer’s invoices next.',
      demo: 'Remove the duplicate in the AI LAB and export the check',
      trap: 'An €800 invoice is missing from one account and another €800 invoice appears twice on a different account. The total is right. The first reminder still goes to the wrong customer.',
      checklist: ['Compare document counts, references and open amounts by customer and currency.', 'Open the same invoice in both systems. Do the due date, payment history and attachment match?', 'Preview a reminder without sending it. Check the recipient and amount.'],
      finish: 'Before the final rehearsal, name the decision maker and set a deadline for switching back. The accounting lead signs off the reconciliation. The implementation partner demonstrates recovery. The CFO records unresolved issues and the decision. Agree where to record payments received during the switch so they are imported only once.',
      source: 'Microsoft Dynamics 365 go-live checklist',
      related: 'How Iter supported the ERP migration and close at Opti Digital',
    },
    es: {
      dek: 'El nuevo ERP muestra 122.000 € pendientes de cobro. El anterior, 124.000 €. En este ejemplo ficticio aplazaríamos el cambio hasta localizar los 2.000 € y comprobar cada factura.',
      questions: ['¿En qué consiste una migración de ERP para finanzas?', '¿Dónde están los 2.000 €?', '¿Qué puede ocultar un saldo correcto?', '¿Quién decide si se aplaza la puesta en marcha?'],
      start: 'Migrar un ERP supone trasladar los datos y las reglas de gestión a un nuevo sistema que conecta las operaciones con la contabilidad. Pida a contabilidad que repita un cierre mensual anterior en un entorno de pruebas. Guarde las dos exportaciones con la misma fecha y hora de corte.',
      actions: ['Delimite el alcance. ¿Qué facturas quedan abiertas? ¿Quién conserva el histórico y cómo se consultará después del cambio?', 'Relacione los códigos de cliente, las cuentas y las divisas. Separe los registros sin correspondencia antes de importar.', 'Pruebe una factura parcialmente cobrada y un abono. Compare saldos, vencimientos e importes pendientes.'],
      incident: 'Se ha restado dos veces el abono AV-042 de 2.000 €. En el sistema anterior el asiento es correcto. El fichero de migración contiene dos líneas con el mismo número de abono. Corrija el fichero de prueba, repita la importación en un entorno limpio y conserve ambos registros. Ambos saldos vuelven a ser de 124.000 €. Compare ahora las facturas de cada cliente.',
      demo: 'Quitar el duplicado en el LAB IA y exportar el control',
      trap: 'Falta una factura de 800 € en la cuenta de un cliente y otra de 800 € figura dos veces en la de otro. El total cuadra. El primer aviso de cobro llegaría al cliente equivocado.',
      checklist: ['Compare por cliente y divisa el número de documentos, las referencias y los importes pendientes.', 'Abra la misma factura en los dos sistemas. ¿Coinciden el vencimiento, los cobros y el archivo adjunto?', 'Genere una vista previa del aviso de cobro sin enviarlo. Compruebe destinatario e importe.'],
      finish: 'Antes del último ensayo, designe al responsable de la decisión y fije la hora límite para volver al sistema anterior. Contabilidad firma la conciliación. El integrador demuestra que se puede recuperar el servicio. El director financiero documenta las incidencias y su decisión. Acuerde dónde anotar los cobros recibidos durante el corte para evitar duplicidades.',
      source: 'Lista de comprobación de Microsoft Dynamics 365 antes de la puesta en marcha',
      related: 'La migración de ERP y el cierre en Opti Digital con Iter',
    },
  },
  budget: {
    fr: {
      dek: 'Peut-on signer un devis de 9 000 € quand il reste 19 000 € au budget ? Ici, non. Les commandes en attente de facture engagent déjà 12 000 €. Il reste donc 7 000 € pour un nouvel achat.',
      questions: ['Comment calculer le budget encore disponible ?', 'Comment faire un tableau de suivi budgétaire dans Excel ?', 'Qui peut signer le devis ?', 'Que vérifier à la fin du mois ?'],
      start: 'Le suivi budgétaire mensuel rapproche le budget approuvé des dépenses enregistrées et des engagements restant à facturer. Pour une même période et sur une même base de taxes, soustrayez ces deux postes du budget. Voici le point mensuel fictif d’une équipe commerciale qui dispose d’une enveloppe trimestrielle.',
      actions: ['Budget du trimestre approuvé : 50 000 €.', 'Charges déjà comptabilisées sur le trimestre : 31 000 €.', 'Solde des commandes signées à facturer sur la période : 12 000 €.'],
      incident: <>Il reste 7 000 € à engager. Collez le tableau en A1 dans Excel. La formule <code>=B2-C2-D2</code> en E2 déduit les charges et les commandes ouvertes. Dans F2, saisissez le montant facturé sur ces commandes (de 0 à 12 000 €) pour vérifier que la dépense passe des commandes aux charges sans réduire deux fois le disponible. Pour expliquer le chiffre en réunion, gardez le numéro de chaque commande dans un onglet de détail.</>,
      demo: 'Tester un devis de 9 000 €, puis de 6 000 € dans le LAB IA',
      trap: 'La direction a délégué 5 000 € par achat au manager. Le budget et le pouvoir de signature répondent donc à deux questions différentes.',
      checklist: ['À 9 000 €, il manque 2 000 €. Le responsable du budget doit arbitrer ou renégocier la dépense.', 'À 6 000 €, la dépense tient dans le budget. Le directeur doit encore l’approuver.', 'À 4 500 €, le manager peut signer selon cette règle. Il restera 2 500 € à engager.'],
      finish: 'Quand une facture de 3 000 € arrive pour une commande déjà réservée, le réalisé passe à 34 000 € et les engagements ouverts à 9 000 €. Le disponible reste à 7 000 €. S’il tombe à 4 000 €, vérifiez que la commande a bien été soldée à hauteur de la facture. Pour savoir quand payer, consultez séparément le prévisionnel de trésorerie.',
      source: 'Calcul du budget disponible dans Microsoft Dynamics 365',
      related: 'Organiser le contrôle de gestion avec Iter',
    },
    en: {
      dek: 'Can you accept a €9,000 quote when the budget shows €19,000 left? In this example, no. Open orders already account for €12,000, leaving €7,000 for new purchases.',
      questions: ['How much budget is left to commit?', 'How do you track the budget in Excel?', 'Who can approve the quote?', 'What should you check at month end?'],
      start: 'Monthly budget tracking compares an agreed budget with actual costs and open commitments. Subtract both from the budget for the same period, using a consistent tax basis. Here is a fictional monthly review for a sales team with a quarterly budget.',
      actions: ['Approved quarterly budget: €50,000.', 'Costs posted so far this quarter: €31,000.', 'Open orders still to be invoiced for the period: €12,000.'],
      incident: <>That leaves €7,000 to commit. Paste the table into A1 in Excel. The formula <code>=B2-C2-D2</code> in E2 deducts actual costs and open orders. Enter the amount invoiced against these orders (€0 to €12,000) in F2 to see the cost move from open orders to actuals without counting it twice. Keep the order numbers on a separate sheet so you can explain the balance in a meeting.</>,
      demo: 'Try a €9,000 quote and then €6,000 in the AI LAB',
      trap: 'The manager can approve up to €5,000 per purchase in this example. Having budget left and having authority to sign are separate questions.',
      checklist: ['At €9,000 there is a €2,000 shortfall. The budget holder needs to reallocate funds or renegotiate.', 'At €6,000 there is enough budget. A director must still approve the purchase.', 'At €4,500 the manager can approve it under this policy. That leaves €2,500 available.'],
      finish: 'When a €3,000 invoice comes in against an existing order, posted costs rise to €34,000 and open commitments fall to €9,000. The available budget stays at €7,000. If it falls to €4,000, check that the invoice reduced the outstanding order. Use the cash forecast separately to check when you can pay.',
      source: 'How Microsoft Dynamics 365 calculates available budget',
      related: 'Set up management accounting with Iter',
    },
    es: {
      dek: '¿Puede aceptar un presupuesto de un proveedor por 9.000 € si dispone de 19.000 € según la contabilidad? En este ejemplo, no. Los pedidos sin facturar ya comprometen 12.000 €. Solo quedan 7.000 € para nuevas compras.',
      questions: ['¿Cómo se calcula el presupuesto disponible?', '¿Cómo llevar el control presupuestario en Excel?', '¿Quién puede autorizar la compra?', '¿Qué conviene revisar al cierre del mes?'],
      start: 'El control presupuestario mensual compara el presupuesto aprobado con el gasto real y los compromisos pendientes de facturar. Reste ambos conceptos para el mismo periodo y con el mismo tratamiento de impuestos. Este ejemplo ficticio muestra la revisión mensual de un equipo comercial con presupuesto trimestral.',
      actions: ['Presupuesto trimestral aprobado: 50.000 €.', 'Gastos contabilizados en el trimestre: 31.000 €.', 'Pedidos pendientes de facturar en el periodo: 12.000 €.'],
      incident: <>Quedan 7.000 € disponibles. Pegue la tabla en A1. La fórmula <code>=B2-C2-D2</code> de E2 descuenta el gasto y los pedidos pendientes. En F2, introduzca el importe facturado de estos pedidos (entre 0 y 12.000 €) para comprobar cómo pasa de los pedidos al gasto sin reducir dos veces el saldo disponible. Guarde el número de cada pedido en otra hoja para justificar el saldo en una reunión.</>,
      demo: 'Probar un presupuesto de 9.000 € y otro de 6.000 € en el LAB IA',
      trap: 'En este ejemplo, dirección ha delegado 5.000 € por compra. Tener saldo disponible y tener autorización para firmar son dos cuestiones distintas.',
      checklist: ['Con 9.000 € faltan 2.000 €. El responsable del presupuesto debe reasignar fondos o renegociar la compra.', 'Con 6.000 € hay presupuesto, pero la compra aún requiere autorización de dirección.', 'Con 4.500 € el responsable del equipo puede firmar. Quedarán 2.500 € disponibles.'],
      finish: 'Al recibir una factura de 3.000 € de un pedido ya reservado, el gasto contabilizado sube a 34.000 € y los compromisos abiertos bajan a 9.000 €. Quedan los mismos 7.000 €. Si el saldo baja a 4.000 €, compruebe que se haya descontado la factura del pedido pendiente. Consulte aparte la previsión de tesorería para decidir cuándo pagar.',
      source: 'Cálculo del presupuesto disponible en Microsoft Dynamics 365',
      related: 'Organizar el control de gestión con Iter',
    },
  },
};

export default function LabArticle({topic, locale}: {topic: LabTopic; locale: Locale}) {
  const a = labArticles[topic];
  const slug = a.paths[locale].split('/').pop()!;
  const post = getBlogPost(locale, slug)!;
  const t = copy[topic][locale];
  const toc = t.questions.map((label, i) => ({id: 'q' + (i + 1), label}));
  if (topic === 'budget') toc.push(cloudBudgetHeading(locale));
  const language = {fr:'fr-fr', en:'en-us', es:'es-es'}[locale];
  const doc = topic === 'erp' ? 'guidance/implementation-guide/prepare-go-live-checklist' : 'finance/budgeting/budget-control-overview-configuration';
  const related = topic === 'erp' ? '/ressources/cas-clients/opti-digital-structuration-financement' : '/services/controle-de-gestion-externalise';
  return <BlogPostPageRefonte locale={locale} slug={slug} breadcrumbs={post.breadcrumbs}
    category={post.category!} title={post.h1} dek={t.dek} author={{name:'Iter Advisors', url:parityHref('/a-propos', locale)}}
    readingTime={post.readingMinutes!} datePublished={LAB_DATE} dateModified={post.updatedDate ?? LAB_DATE} metaDescription={post.meta.description} toc={toc}>
    <h2 id="q1">{t.questions[0]}</h2>
    <p>{t.start}</p>
    <ol>{t.actions.map(s => <li key={s}>{s}</li>)}</ol>
    <h2 id="q2">{t.questions[1]}</h2>
    <p>{t.incident}</p>
    {topic === 'budget' && <BudgetExample locale={locale} />}
    <p><Link href={parityHref('/ressources/ia-finance', locale) + '#' + a.demo}>{t.demo}</Link></p>
    <h2 id="q3">{t.questions[2]}</h2>
    <p>{t.trap}</p>
    <ul>{t.checklist.map(s => <li key={s}>{s}</li>)}</ul>
    <h2 id="q4">{t.questions[3]}</h2>
    <p>{t.finish}</p>
    {topic === 'budget' && <CloudBudgetExample locale={locale} />}
    <p><Link href={parityHref(related, locale)}>{t.related}</Link></p>
    <p><a href={'https://learn.microsoft.com/' + language + '/dynamics365/' + doc}>{t.source}</a></p>
  </BlogPostPageRefonte>;
}
