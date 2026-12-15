import type { Locale } from '../i18n';
import type { BlogPostData } from './blog-posts';

export const REMUNERATION_SLUGS: Record<Locale, string> = {
  fr: 'remuneration-dirigeant-tresorerie-pme',
  en: 'director-remuneration-sme-cash-flow',
  es: 'remuneracion-directivo-tesoreria-pyme',
};
export const REMUNERATION_IMAGE = '/images/blog/remuneration-dirigeant-tresorerie-pme.webp';
export const REMUNERATION_ALTS: Record<Locale, string> = {
  fr: 'Illustration du budget partagé entre rémunération du dirigeant, entreprise et réserve de trésorerie, avec un calendrier de paiement.',
  en: 'Illustration of a budget allocated between director remuneration, the business and a cash reserve, alongside a payment calendar.',
  es: 'Ilustración del presupuesto repartido entre la remuneración del directivo, la empresa y una reserva de tesorería, junto a un calendario de pagos.',
};

const common = { publishedDate: '2026-10-21', updatedDate: '2026-12-15', author: 'Iter Advisors', content: [] };

export const REMUNERATION_GUIDE: Record<Locale, BlogPostData> = {
  fr: {
    ...common,
    meta: {
      title: 'Rémunération du dirigeant et trésorerie | Iter Advisors',
      description: 'Votre PME peut-elle financer une hausse de rémunération si un client paie en retard ? Exemple chiffré et points à vérifier pour une société française.',
    },
    h1: 'Rémunération du dirigeant : combien verser sans fragiliser la trésorerie de sa PME ?',
    category: 'Gestion financière',
    breadcrumbs: { resourcesLabel: 'Ressources', resourcesHref: '/ressources', blogLabel: 'Blog', blogHref: '/ressources/blog' },
    htmlContent: `
<p>Vous aimeriez augmenter votre rémunération dès janvier. Sur l’année, le budget le permet. Mais que reste-t-il sur le compte le lendemain de la paie si votre principal client règle avec deux semaines de retard ?</p>
<p>Commencez par inscrire deux montants côte à côte. Combien voulez-vous recevoir chaque mois ? Combien la société devra-t-elle décaisser pour vous verser cette somme, et à quelles dates ?</p>
<p>Les exemples juridiques et fiscaux concernent une société française. Si votre entreprise est établie ailleurs, refaites les calculs avec les règles locales.</p>
<h2 id="revenu">Quel revenu personnel faut-il financer ?</h2>
<p>Notez si le montant que vous visez correspond à votre revenu avant ou après impôt personnel.</p>
<p>De quelle somme avez-vous besoin tous les mois, même en basse saison ? Quelle part pourrait attendre la clôture des comptes ?</p>
<p>Comparez ensuite les options sur la même période et sur la même base. Additionner douze salaires nets et les comparer à un dividende brut laisserait de côté une partie du calcul.</p>
<h2 id="cout-complet">Comment calculer le coût complet pour l’entreprise ?</h2>
<p>Le budget doit faire apparaître tous les flux associés à l’option étudiée, ainsi que leurs échéances. Le montant reçu sur le compte personnel du dirigeant ne représente pas nécessairement la totalité des décaissements de la société.</p>
<p>Pour chaque scénario, préparez une fiche simple :</p>
<table><thead><tr><th scope="col">Élément à préciser</th><th scope="col">Question à résoudre</th></tr></thead><tbody>
<tr><th scope="row">Revenu du dirigeant</th><td>Quel montant reste disponible, avant et après impôt personnel ?</td></tr>
<tr><th scope="row">Coût pour la société</th><td>Quels versements, cotisations, frais et autres coûts faut-il financer ?</td></tr>
<tr><th scope="row">Calendrier</th><td>À quelles dates chaque sortie intervient-elle ?</td></tr>
<tr><th scope="row">Conditions</th><td>Quelles validations et formalités sont nécessaires ?</td></tr>
<tr><th scope="row">Conséquences</th><td>Quels effets sur la protection sociale, la trésorerie et les projets ?</td></tr>
</tbody></table>
<p>Les hypothèses fiscales et sociales doivent être préparées ou validées par les professionnels compétents. Le DAF les intègre ensuite au budget et au prévisionnel.</p>
<h2 id="dividendes-redevance">Quelle place donner aux dividendes et à la redevance de marque ?</h2>
<p>Les dividendes s’examinent en fonction des droits des associés, de la situation de la société et des conditions de distribution. Leur fiscalité dépend également du bénéficiaire. La fiche de <a href="https://entreprendre.service-public.gouv.fr/vosdroits/F32963">Service Public sur les dividendes</a> constitue un point de départ pour préparer cette analyse.</p>
<p>La redevance de marque relève d’une autre logique : elle rémunère un droit d’exploitation. Elle suppose notamment d’examiner la propriété de la marque, sa valeur économique, son utilisation et les conditions du contrat. Elle ne doit pas être traitée comme une simple ligne de rémunération interchangeable avec un salaire.</p>
<p>Le <a href="https://remup.fr/blog/redevance-de-marque-2026/">guide de RemUp sur la redevance de marque</a> présente l’approche de ce spécialiste. Pour le DAF, l’étape suivante consiste à intégrer les hypothèses du projet dans les comptes prévisionnels et le calendrier des paiements. La qualification et les conséquences juridiques, fiscales et sociales restent à valider avec les conseils compétents.</p>
<p>Une économie d’impôt estimée ne suffit pas à démontrer qu’un dispositif convient à l’entreprise. Il faut aussi examiner les frais, les obligations et les sorties de trésorerie qu’il entraîne.</p>
<p>Pour étudier ce flux en détail, notre contribution invitée explique <a href="/ressources/blog/budgeter-redevance-marque-tresorerie">comment budgéter une redevance de marque dans la trésorerie d’une PME</a>. Elle complète les points sur la <a href="/ressources/blog/marque-actif-immateriel-pme">valorisation et la propriété de la marque</a>, avant toute décision contractuelle.</p>
<h2 id="previsionnel">Comment intégrer la rémunération au prévisionnel de trésorerie ?</h2>
<p>Le budget annuel montre le coût global. Le prévisionnel de trésorerie révèle les moments où l’entreprise devra effectivement mobiliser l’argent.</p>
<p>Les versements au dirigeant doivent y apparaître aux côtés des salaires, fournisseurs, impôts, remboursements d’emprunts et investissements. Les encaissements clients doivent être positionnés à leur date probable de règlement.</p>
<p>Notre guide sur les <a href="/ressources/blog/flux-de-tresorerie">flux de trésorerie et leur prévision</a> détaille cette distinction entre résultat et mouvements d’argent.</p>
<p>Exemple fictif. Votre point bas de trésorerie est de 12 000 € après rémunération. Il comprend un règlement client de 15 000 €. Si ce règlement arrive après la date critique, le solde de ce jour tombe à −3 000 €. Refaites le calcul avec la rémunération actuelle pour isoler l’effet de la hausse.</p>
<h2 id="arbitrage">Que faire si le budget ne permet pas le revenu souhaité ?</h2>
<p>Dans cet exemple, une première question à poser au client serait de savoir si la facture a bien été approuvée et à quelle date il prévoit de la régler.</p>
<p>Séparez ce qui peut encore bouger dans le calendrier des échéances déjà engagées. Vérifiez avec vos conseils les conditions à respecter avant de modifier un versement.</p>
<p>Il faut également comprendre l’origine de l’écart. Une tension liée à un retard client appelle un traitement différent d’une activité durablement insuffisamment rentable. Financer systématiquement une rémunération par de nouveaux emprunts ne résout pas un déséquilibre d’exploitation.</p>
<h2 id="documents">Quels documents préparer pour décider ?</h2>
<p>Pour refaire le calcul avec votre équipe, réunissez ces documents.</p>
<ul><li>Les derniers comptes et une situation comptable récente.</li><li>Le détail des rémunérations et versements actuels.</li><li>Les créances clients et les dettes fournisseurs avec leurs échéances.</li><li>Le calendrier des impôts, cotisations et emprunts.</li><li>Le budget des recrutements et investissements.</li><li>Les simulations des conseils, avec leur date et leurs hypothèses.</li><li>Les contrats et justificatifs propres aux dispositifs envisagés.</li></ul>
<p>Fixez une date pour refaire le point avec votre DAF. Avancez-la si vous recrutez, si un gros client reporte son règlement ou si votre besoin de revenu évolue.</p>
<p>Chez Iter Advisors, les missions de <a href="/daf-externalise">DAF externalisé</a> associent budget, prévisions de trésorerie et préparation des décisions. Le périmètre est défini selon les données disponibles et les besoins de l’entreprise.</p>
<p><a href="/contact">Échanger sur mon besoin de pilotage financier</a></p>`,
  },
  en: {
    ...common,
    meta: { title: 'Director remuneration and cash flow | Iter Advisors', description: 'Can your business afford a pay rise if a customer pays late? A cash flow example and a checklist for directors of French companies.' },
    h1: 'Director remuneration: how much can your SME afford to pay?',
    category: 'Financial management',
    breadcrumbs: { resourcesLabel: 'Resources', resourcesHref: '/en/resources', blogLabel: 'Blog', blogHref: '/en/resources/blog' },
    htmlContent: `
<p>You want to give yourself a pay rise in January. The annual budget has room for it. How much will be left in the bank the day after payroll if your biggest customer pays two weeks late?</p>
<p>Write down the monthly amount you want to take home. Next to it, put the full cost to the business and the dates the money will leave its account.</p>
<p>This guide covers a French company. If your business is based elsewhere, check the local tax and legal rules before using the figures.</p>
<h2 id="revenu">What personal income needs to be funded?</h2>
<p>Specify whether your target is before or after personal income tax.</p>
<p>How much do you need every month, even in the quiet season? How much could wait until the year-end accounts are ready?</p>
<p>Compare the options over the same period and on the same basis. Comparing twelve months of net salary with a gross dividend leaves part of the calculation out.</p>
<h2 id="cout-complet">How do you calculate the full cost to the company?</h2>
<p>The budget should show every cash flow associated with the option being considered, together with its payment date. The amount reaching the director’s personal bank account does not necessarily represent the company’s total cash outflow.</p>
<p>Prepare a short assessment for each scenario:</p>
<table><thead><tr><th scope="col">Item to establish</th><th scope="col">Question to answer</th></tr></thead><tbody>
<tr><th scope="row">Director’s income</th><td>What amount remains available before and after personal income tax?</td></tr>
<tr><th scope="row">Company cost</th><td>Which payments, social contributions, fees and other costs need funding?</td></tr>
<tr><th scope="row">Timing</th><td>When does each cash outflow occur?</td></tr>
<tr><th scope="row">Conditions</th><td>Which approvals and formalities are required?</td></tr>
<tr><th scope="row">Consequences</th><td>What are the implications for social protection, cash flow and business plans?</td></tr>
</tbody></table>
<p>Tax and social contribution assumptions should be prepared or validated by the relevant advisers. The CFO then incorporates those assumptions into the budget and forecast.</p>
<h2 id="dividendes-redevance">How do dividends and trademark royalties fit into the decision?</h2>
<p>Dividends need to be assessed against shareholders’ rights, the company’s position and the conditions for a distribution. Their tax treatment also depends on the recipient. The French government’s <a href="https://entreprendre.service-public.gouv.fr/vosdroits/F32963">Service Public guidance on dividends (in French)</a> provides a starting point for that discussion.</p>
<p>A trademark royalty serves a different purpose: it pays for the right to use a trademark. An assessment must consider ownership, economic value, actual use and the terms of the licence. A royalty should not be treated as a remuneration item that can simply replace a salary.</p>
<p>The <a href="https://remup.fr/blog/redevance-de-marque-2026/">RemUp guide to trademark royalties (in French)</a> explains this specialist’s approach. The CFO’s next step is to incorporate the project’s assumptions into the forecast accounts and payment schedule. The legal classification and legal, tax and social contribution implications still require validation by the appropriate advisers.</p>
<p>An estimated tax saving alone does not establish that an arrangement suits the company. Its fees, obligations and cash outflows also need to be examined.</p>
<p>Our guest articles in French explain how to <a href="/ressources/blog/budgeter-redevance-marque-tresorerie" hreflang="fr">budget for a trademark royalty</a> and what to check about <a href="/ressources/blog/marque-actif-immateriel-pme" hreflang="fr">trademark ownership and valuation</a> before signing.</p>
<h2 id="previsionnel">How should remuneration enter the cash flow forecast?</h2>
<p>The annual budget shows the overall cost. The cash flow forecast shows when the company will actually need the funds.</p>
<p>Payments to the director should appear alongside payroll, supplier payments, taxes, loan repayments and investment. Customer receipts should be scheduled for the dates on which payment is realistically expected.</p>
<p>Our guide to <a href="/en/resources/blog/cash-flow-statement">cash flow and forecasting</a> explains the distinction between accounting profit and cash movements.</p>
<p>In a fictional example, your lowest projected balance after paying yourself is €12,000. That includes €15,000 due from a customer. If the money arrives after that date, the balance that day falls to −€3,000. Run the numbers again at your current pay to isolate the effect of the rise.</p>
<h2 id="arbitrage">What if the budget cannot support the desired income?</h2>
<p>In this example, ask the customer whether the invoice has been approved and when they expect to pay.</p>
<p>Separate the dates you can still move from commitments you have already made. Check the conditions with your advisers before changing a payment.</p>
<p>The cause of the gap matters too. A delayed customer payment calls for a different response from an operation that remains insufficiently profitable. Repeatedly borrowing to fund remuneration does not resolve an operating imbalance.</p>
<h2 id="documents">Which documents help support the decision?</h2>
<p>Gather these documents to run the numbers with your team.</p>
<ul><li>The latest annual accounts and recent management accounts.</li><li>A breakdown of current remuneration and payments.</li><li>Customer receivables and supplier payables, including due dates.</li><li>The schedule of taxes, social contributions and loan payments.</li><li>The recruitment and investment budget.</li><li>Advisers’ calculations, with their dates and assumptions.</li><li>The contracts and supporting documents for any arrangements under consideration.</li></ul>
<p>Set a date to review the figures with your CFO. Bring it forward if you hire someone, a major customer delays payment or your income needs change.</p>
<p>At Iter Advisors, <a href="/en/fractional-cfo">fractional CFO services</a> combine budgeting, cash flow forecasting and decision support. The scope is defined around the available data and the company’s needs.</p>
<p><a href="/en/contact">Discuss my financial management needs</a></p>`,
  },
  es: {
    ...common,
    meta: { title: 'Remuneración y tesorería de la pyme | Iter Advisors', description: '¿Puede subirse el sueldo si un cliente se retrasa en el pago? Un ejemplo de tesorería y las comprobaciones para una sociedad francesa.' },
    h1: 'Remuneración del directivo: ¿cuánto puede pagar su pyme sin comprometer su tesorería?',
    category: 'Gestión financiera',
    breadcrumbs: { resourcesLabel: 'Recursos', resourcesHref: '/es/recursos', blogLabel: 'Blog', blogHref: '/es/recursos/blog' },
    htmlContent: `
<p>Quiere subirse el sueldo en enero. Según el presupuesto anual, puede hacerlo. ¿Cuánto quedará en la cuenta al día siguiente de pagar las nóminas si su principal cliente se retrasa dos semanas?</p>
<p>Anote cuánto quiere recibir cada mes en su cuenta. Al lado, apunte el coste total para la empresa y las fechas en que saldrá el dinero.</p>
<p>Los criterios fiscales y jurídicos de esta guía se refieren a una sociedad francesa. Si su empresa está en España, deberá adaptar los cálculos a la normativa española.</p>
<h2 id="revenu">¿Qué ingresos personales hay que financiar?</h2>
<p>Indique si el importe que desea recibir es anterior o posterior al impuesto sobre la renta.</p>
<p>¿Cuánto necesita cada mes, incluso en temporada baja? ¿Qué parte podría esperar al cierre de las cuentas?</p>
<p>Compare las opciones para el mismo periodo y con el mismo criterio. Si compara doce sueldos netos con un dividendo bruto, le faltará parte del cálculo.</p>
<h2 id="cout-complet">¿Cómo calcular el coste total para la empresa?</h2>
<p>El presupuesto debe recoger todos los flujos asociados a la opción estudiada y sus vencimientos. El importe que llega a la cuenta personal del directivo no representa necesariamente la totalidad de las salidas de caja de la sociedad.</p>
<p>Para cada escenario, prepare una ficha sencilla:</p>
<table><thead><tr><th scope="col">Elemento que debe concretarse</th><th scope="col">Pregunta que debe resolverse</th></tr></thead><tbody>
<tr><th scope="row">Ingresos del directivo</th><td>¿Qué importe queda disponible antes y después de los impuestos personales?</td></tr>
<tr><th scope="row">Coste para la sociedad</th><td>¿Qué pagos, cotizaciones, honorarios y otros costes hay que financiar?</td></tr>
<tr><th scope="row">Calendario</th><td>¿En qué fechas se produce cada salida de caja?</td></tr>
<tr><th scope="row">Condiciones</th><td>¿Qué validaciones y trámites se necesitan?</td></tr>
<tr><th scope="row">Consecuencias</th><td>¿Qué efectos tiene sobre la protección social, la tesorería y los proyectos?</td></tr>
</tbody></table>
<p>Las hipótesis fiscales y de cotización deben prepararlas o validarlas los profesionales competentes. El CFO las incorpora después al presupuesto y a la previsión de tesorería.</p>
<h2 id="dividendes-redevance">¿Qué papel tienen los dividendos y los cánones de marca?</h2>
<p>Los dividendos se analizan teniendo en cuenta los derechos de los socios, la situación de la sociedad y las condiciones del reparto. Su fiscalidad también depende del beneficiario. La ficha oficial de <a href="https://entreprendre.service-public.gouv.fr/vosdroits/F32963">Service Public sobre dividendos en Francia (en francés)</a> sirve como punto de partida para preparar ese análisis.</p>
<p>El canon de marca responde a otra lógica: remunera un derecho de uso. Exige examinar, entre otras cuestiones, la titularidad de la marca, su valor económico, su utilización y las condiciones del contrato. No debe tratarse como una partida de remuneración que pueda sustituir sin más a un salario.</p>
<p>La <a href="https://remup.fr/blog/redevance-de-marque-2026/">guía de RemUp sobre cánones de marca (en francés)</a> presenta el enfoque de este especialista. Para el CFO, el siguiente paso consiste en integrar las hipótesis del proyecto en las cuentas previsionales y en el calendario de pagos. La calificación y las consecuencias jurídicas, fiscales y de cotización deben validarse con los asesores competentes.</p>
<p>Un ahorro fiscal estimado no basta para demostrar que un mecanismo sea adecuado para la empresa. También deben examinarse sus costes, obligaciones y salidas de tesorería.</p>
<p>Dos artículos de nuestro autor invitado, en francés, explican cómo <a href="/ressources/blog/budgeter-redevance-marque-tresorerie" hreflang="fr">presupuestar un canon de marca</a> y qué comprobar sobre la <a href="/ressources/blog/marque-actif-immateriel-pme" hreflang="fr">titularidad y valoración de la marca</a> antes de firmar.</p>
<h2 id="previsionnel">¿Cómo integrar la remuneración en la previsión de tesorería?</h2>
<p>El presupuesto anual muestra el coste global. La previsión de tesorería señala cuándo necesitará la empresa disponer del dinero.</p>
<p>Los pagos al directivo deben figurar junto a las nóminas, los proveedores, los impuestos, las cuotas de préstamos y las inversiones. Los cobros de clientes deben situarse en la fecha en la que razonablemente se espera recibirlos.</p>
<p>Nuestra guía sobre <a href="/es/recursos/blog/flujo-de-caja">flujos de caja y previsiones</a> explica esta diferencia entre el resultado contable y los movimientos de dinero.</p>
<p>Ejemplo ficticio. El saldo mínimo previsto tras pagarse el sueldo es de 12.000 €. Incluye un cobro de 15.000 €. Si el cliente paga después de esa fecha, el saldo de ese día baja a −3.000 €. Repita el cálculo con su sueldo actual para aislar el efecto de la subida.</p>
<h2 id="arbitrage">¿Qué hacer si el presupuesto no permite alcanzar los ingresos deseados?</h2>
<p>En este caso, pregunte al cliente si ha aprobado la factura y en qué fecha tiene previsto pagarla.</p>
<p>Separe las fechas que aún puede modificar de los compromisos ya adquiridos. Consulte con sus asesores las condiciones antes de cambiar un pago.</p>
<p>También hay que comprender el origen de la diferencia. Una tensión causada por el retraso de un cliente requiere una respuesta distinta de una actividad que no es suficientemente rentable de forma continuada. Financiar sistemáticamente la remuneración con nuevos préstamos no resuelve un desequilibrio operativo.</p>
<h2 id="documents">¿Qué documentos conviene preparar para decidir?</h2>
<p>Reúna estos documentos para hacer el cálculo con su equipo.</p>
<ul><li>Las últimas cuentas anuales y una situación contable reciente.</li><li>El detalle de las remuneraciones y los pagos actuales.</li><li>Las cuentas a cobrar y a pagar, con sus vencimientos.</li><li>El calendario de impuestos, cotizaciones y préstamos.</li><li>El presupuesto de contratación e inversiones.</li><li>Las simulaciones de los asesores, con sus fechas e hipótesis.</li><li>Los contratos y justificantes de los mecanismos previstos.</li></ul>
<p>Fije una fecha para revisar las cifras con su director financiero. Adelántela si contrata a alguien, un cliente importante aplaza el pago o cambian sus necesidades personales.</p>
<p>En Iter Advisors, los servicios de <a href="/es/externalizacion-daf">CFO externo</a> combinan presupuesto, previsiones de tesorería y apoyo a las decisiones. El alcance se define según los datos disponibles y las necesidades de la empresa.</p>
<p><a href="/es/contacto">Consultar mis necesidades de gestión financiera</a></p>`,
  },
};
