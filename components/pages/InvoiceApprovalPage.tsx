import Link from 'next/link';
import BlogPostPageRefonte from './BlogPostPageRefonte';
import { buildMetadata } from '@/lib/metadata';
import { parityHref } from '@/lib/locale-route-map';
import { INVOICE_DATE, INVOICE_INSIGHT as item } from '@/lib/content/invoice-approval';
import { INSIGHT_COPY, withInsightImage } from '@/lib/content/insights';
import type { Locale } from '@/lib/i18n';

export function invoiceApprovalMetadata(locale: Locale) {
  const path = item.paths[locale];
  return withInsightImage(buildMetadata({
    locale, path, localizedPaths: item.paths,
    title: item.title[locale], description: item.excerpt[locale],
  }), path, locale);
}

const copy = {
  fr: {
    dek: 'Oui, si vous avez autorisé la validation automatique. Mais approuver une facture et déclencher le virement sont deux décisions distinctes. L’IA lit « 100 chaises ». Qui vérifie combien sont descendues du camion ?',
    titles: ['Qui donne le bon à payer ?', 'Les 20 chaises qui manquent', 'Quand faut-il suspendre la validation ?', 'Le test à faire avant d’activer l’automatisation'],
    news: 'En décembre 2026, Payhawk a annoncé le déploiement progressif d’un agent capable d’approuver certaines dépenses conformes aux règles de l’entreprise. Son',
    release: 'annonce Winter ’26',
    nuance: 'porte notamment sur les justificatifs de frais. Pour une facture fournisseur, il faut regarder de plus près ce que votre équipe a délégué.',
    stages: [
      ['Lire la facture', 'L’outil relève le fournisseur, le numéro, les quantités et le montant. Il peut recopier sans erreur un montant que le fournisseur a mal calculé.'],
      ['Approuver la dépense', 'Votre entreprise fixe les conditions qui permettent de poursuivre sans nouveau clic et désigne la personne qui tranche en cas d’écart.'],
      ['Autoriser le virement', 'C’est une décision distincte. Vérifiez qui peut transmettre l’ordre à la banque et avec quels droits.'],
    ],
    workflow: 'Les circuits de validation documentés par Payhawk',
    workflowEnd: 'illustrent cette séparation. Suivez une facture dans votre propre outil jusqu’à la banque pour voir où s’arrête réellement la délégation.',
    example: 'Exemple fictif. Vous équipez vos nouveaux bureaux. Le contrat prévoit de régler les quantités livrées. Le bon de commande et la facture affichent le même total, inférieur au seuil de 5 000 € que vous envisagez pour la validation automatique.',
    amounts: [['Commande et facture', '100 × 48 € HT = 4 800 € HT'], ['Réception signée', '80 × 48 € HT = 3 840 € HT'], ['Écart à justifier', '20 × 48 € HT = 960 € HT']],
    match: 'Le rapprochement à trois voies',
    explanation: 'ajoute à la commande et à la facture la quantité effectivement réceptionnée. Ici, le montant passe sous le seuil et le prix unitaire est exact. Seul le bon de réception permet de repérer les 20 chaises manquantes.',
    hold: 'Nous suspendrions la validation de la facture entière.',
    decision: 'L’écart de 960 € HT suffit à bloquer les 4 800 € HT. Appelez la personne qui a signé le bon de réception. Les 3 840 € HT correspondent aux chaises reçues. Un paiement partiel demanderait un accord distinct.',
    exceptions: [
      ['Les 20 chaises sont restées chez le fournisseur.', 'L’acheteur demande une facture rectifiée ou convient d’une seconde livraison et documente la suite.'],
      ['Elles sont dans un autre bureau.', 'La personne qui les a reçues joint le second bon. La comptabilité relance alors le contrôle.'],
      ['Le contrat prévoit un acompte.', 'Le responsable des achats vérifie l’échéancier prévu au contrat. Appliquer la règle des quantités livrées à un acompte bloquerait une facture potentiellement légitime.'],
    ],
    test: 'Dans un environnement sans connexion bancaire active, faites passer trois variantes de la même commande. Utilisez une copie vierge pour chaque essai.',
    trials: ['100 chaises reçues. La facture suit le circuit prévu pour une livraison conforme.', '80 chaises reçues. La facture reste en attente chez un responsable identifié.', '100 chaises reçues, puis la même facture envoyée une deuxième fois. Le doublon est signalé avant tout second paiement.'],
    end: 'Demandez à un collègue de retrouver dans le journal le bon de réception et la règle qui a bloqué la facture de 4 800 €. S’il ne peut pas identifier qui a le droit de la débloquer, gardez la validation manuelle.',
    more: 'Pour aller plus loin', agents: 'Les tâches à confier aux agents IA en finance', tool: 'Notre analyse de Payhawk',
  },
  en: {
    dek: 'Yes, if you have enabled automatic approval. Approving an invoice and releasing a payment are separate decisions. AI reads “100 chairs”. Who checks how many came off the lorry?',
    titles: ['Who signs off on the invoice?', 'The case of the 20 missing chairs', 'When should you put an invoice on hold?', 'Three tests to run before going live'],
    news: 'In December 2026, Payhawk announced a phased rollout of an agent that can approve certain expenses within company policy. Its',
    release: 'Winter ’26 release notes',
    nuance: 'describe how this works for receipts. For supplier invoices, it pays to trace exactly what your finance team has delegated.',
    stages: [
      ['Read the invoice', 'The software captures the supplier, invoice number, quantities and amount. Every field can be read correctly even when the supplier has made a mistake.'],
      ['Approve the expense', 'Your business sets the conditions for an invoice to go through without another click and names the person who handles exceptions.'],
      ['Release the payment', 'This is a separate decision. Check who can send the instruction to the bank and what permissions they have.'],
    ],
    workflow: 'Payhawk’s approval workflows',
    workflowEnd: 'illustrate the distinction. Follow an invoice through your own system all the way to the bank to see where delegated authority ends.',
    example: 'Fictional example. You are furnishing a new office. The contract says you pay for items delivered. The invoice matches the purchase order to the cent. Both come in below the €5,000 limit you are considering for automatic approval.',
    amounts: [['Order and invoice', '100 × €48 = €4,800 excl. VAT'], ['Signed goods receipt', '80 × €48 = €3,840 excl. VAT'], ['Unexplained difference', '20 × €48 = €960 excl. VAT']],
    match: 'A three-way match',
    explanation: 'checks the quantity received alongside the purchase order and invoice. The price per chair is right and the total falls within the limit. Only the goods receipt reveals that 20 chairs are missing.',
    hold: 'We would put the entire invoice on hold.',
    decision: 'The €960 discrepancy stops the full €4,800 from going through. Call whoever signed the delivery note. The €3,840 covers the chairs received. A partial payment would need separate approval.',
    exceptions: [
      ['The supplier still has the chairs.', 'The buyer requests a corrected invoice or agrees a second delivery and records the arrangement.'],
      ['They went to another office.', 'The colleague who took delivery attaches the second goods receipt. Accounts payable can now rerun the match.'],
      ['The contract requires a deposit.', 'The buyer checks the agreed payment schedule. A blanket rule requiring delivery first could block a legitimate deposit invoice.'],
    ],
    test: 'In a test environment disconnected from the bank, try three versions of the same order. Start with a clean copy each time.',
    trials: ['All 100 chairs arrive. The invoice follows the agreed approval route for a complete delivery.', 'Only 80 arrive. The invoice goes on hold and is assigned to a named reviewer.', 'All 100 arrive and the supplier sends the invoice twice. The system flags the duplicate before a second payment can go through.'],
    end: 'Ask a colleague to find the delivery note and the rule that stopped the €4,800 invoice in the audit trail. If they cannot tell who can release it, keep manual approval in place.',
    more: 'Further reading', agents: 'Which finance tasks can you delegate to AI agents?', tool: 'Our review of Payhawk',
  },
  es: {
    dek: 'Sí, si ha activado la aprobación automática. Aprobar la factura y ordenar la transferencia son decisiones distintas. La IA lee «100 sillas». ¿Quién comprueba cuántas se descargaron del camión?',
    titles: ['¿Quién da el visto bueno a la factura?', 'Las 20 sillas que faltan', '¿Cuándo conviene detener el pago?', 'Tres pruebas antes de activar la automatización'],
    news: 'En diciembre de 2026, Payhawk anunció el despliegue gradual de un agente capaz de aprobar ciertos gastos que cumplen la política de la empresa. En las',
    release: 'novedades de su edición de invierno',
    nuance: 'explica cómo funciona con los justificantes de gastos. En el caso de las facturas de proveedores, conviene comprobar qué decisiones ha delegado el equipo financiero.',
    stages: [
      ['Leer la factura', 'La herramienta extrae el proveedor, el número de factura, las cantidades y el importe. Puede leer todos los datos correctamente aunque el proveedor se haya equivocado.'],
      ['Aprobar el gasto', 'La empresa establece en qué casos la factura sigue su curso sin una nueva intervención y quién resuelve las discrepancias.'],
      ['Autorizar la transferencia', 'Es una decisión independiente. Compruebe quién puede cursar la orden al banco y con qué permisos.'],
    ],
    workflow: 'Los circuitos de aprobación de Payhawk',
    workflowEnd: 'ilustran esta distinción. Siga una factura en su propio sistema hasta que la orden llegue al banco para ver dónde acaba la delegación.',
    example: 'Ejemplo ficticio. Su empresa amuebla una oficina nueva. El contrato establece que se paga por unidades entregadas. El importe de la factura coincide con el del pedido y queda por debajo de los 5.000 € que se plantea fijar como límite para la aprobación automática.',
    amounts: [['Pedido y factura', '100 × 48 € = 4.800 € sin IVA'], ['Albarán firmado', '80 × 48 € = 3.840 € sin IVA'], ['Diferencia por aclarar', '20 × 48 € = 960 € sin IVA']],
    match: 'El cotejo a tres bandas',
    explanation: 'compara el pedido y la factura con la cantidad recibida. Aquí el precio unitario es correcto y el importe queda por debajo del límite. Solo el albarán permite detectar que faltan 20 sillas.',
    hold: 'Dejaríamos en suspenso la aprobación de toda la factura.',
    decision: 'La diferencia de 960 € basta para bloquear los 4.800 €. Llame a quien firmó el albarán. Los 3.840 € corresponden a las sillas recibidas. Un pago parcial requeriría una autorización aparte.',
    exceptions: [
      ['Las sillas siguen en el almacén del proveedor.', 'Compras solicita una factura rectificativa o acuerda una segunda entrega y deja constancia del acuerdo.'],
      ['Llegaron a otra oficina.', 'Quien recibió las sillas adjunta el segundo albarán. Contabilidad vuelve a cotejar los documentos.'],
      ['El contrato contempla un anticipo.', 'Compras revisa el calendario de pagos acordado. Exigir siempre una entrega previa podría bloquear una factura de anticipo legítima.'],
    ],
    test: 'En un entorno de pruebas sin conexión bancaria activa, ensaye tres variantes del mismo pedido. Utilice una copia limpia en cada prueba.',
    trials: ['Llegan las 100 sillas. La factura sigue el circuito previsto para una entrega completa.', 'Llegan 80. La factura queda pendiente de revisión y se asigna a una persona concreta.', 'Llegan las 100 y el proveedor envía dos veces la misma factura. El sistema detecta el duplicado antes de que se pague por segunda vez.'],
    end: 'Pida a un compañero que busque en el historial el albarán y la regla que bloqueó la factura de 4.800 €. Si no puede identificar quién está autorizado a desbloquearla, mantenga la aprobación manual.',
    more: 'Lecturas relacionadas', agents: 'Qué tareas financieras delegar en agentes de IA', tool: 'Nuestro análisis de Payhawk',
  },
};

const release = {
  fr: 'https://payhawk.com/fr/blog/payhawk-agents-ia-4-millions-relances',
  en: 'https://payhawk.com/help/winter-26-edition',
  es: 'https://payhawk.com/help/es/winter-26-edition',
};

export default function InvoiceApprovalPage({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const hub = INSIGHT_COPY[locale];
  const toc = t.titles.map((label, index) => ({ id: ['approval', 'delivery', 'exceptions', 'test'][index], label }));
  const language = { fr: 'fr-fr', en: 'en-us', es: 'es-es' }[locale];
  const matching = `https://learn.microsoft.com/${language}/dynamics365/finance/accounts-payable/accounts-payable-invoice-matching`;
  const workflow = `https://payhawk.com/help/${locale === 'en' ? '' : locale + '/'}setting-approval-workflows-for-expense-types`;
  return <BlogPostPageRefonte
    locale={locale} slug={item.paths[locale].split('/').pop()}
    breadcrumbs={{ resourcesLabel: hub.resources, resourcesHref: hub.resourcesPath, blogLabel: 'Blog', blogHref: hub.blog }}
    category={item.category[locale]} title={item.title[locale]} dek={t.dek}
    author={{ name: 'Iter Advisors', url: parityHref('/a-propos', locale) }} readingTime={3} toc={toc}
    datePublished={INVOICE_DATE} dateModified={INVOICE_DATE} metaDescription={item.excerpt[locale]}>
    <h2 id={toc[0].id}>{toc[0].label}</h2>
    <p>{t.news} <a href={release[locale]}>{t.release}</a> {t.nuance}</p>
    <ol>{t.stages.map(([label, detail]) => <li key={label}><strong>{label}.</strong> {detail}</li>)}</ol>
    <p><a href={workflow}>{t.workflow}</a> {t.workflowEnd}</p>
    <h2 id={toc[1].id}>{toc[1].label}</h2>
    <p>{t.example}</p>
    <dl className="my-6 rounded-2xl border border-border p-5">
      {t.amounts.map(([label, total], i) => <div key={label} className="flex flex-wrap justify-between gap-x-3 py-2 last:border-t last:border-border last:font-bold">
        <dt>{label}</dt><dd className={i === 2 ? 'font-bold tabular-nums' : 'tabular-nums'}>{total}</dd>
      </div>)}
    </dl>
    <p><a href={matching}>{t.match}</a> {t.explanation}</p>
    <h2 id={toc[2].id}>{toc[2].label}</h2>
    <p><strong>{t.hold}</strong> {t.decision}</p>
    <ul>{t.exceptions.map(([label, detail]) => <li key={label}>{label} {detail}</li>)}</ul>
    <h2 id={toc[3].id}>{toc[3].label}</h2>
    <p>{t.test}</p>
    <ol>{t.trials.map(trial => <li key={trial}>{trial}</li>)}</ol>
    <p>{t.end}</p>
    <h3>{t.more}</h3>
    <ul>
      <li><Link href={parityHref('/ressources/ia-finance/agents-ia-finance', locale)}>{t.agents}</Link></li>
      <li><Link href={parityHref('/ressources/outils/payhawk', locale)}>{t.tool}</Link></li>
    </ul>
  </BlogPostPageRefonte>;
}
