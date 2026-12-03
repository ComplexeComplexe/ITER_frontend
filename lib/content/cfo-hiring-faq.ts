import type { Locale } from '@/lib/i18n';
import { getDafOffer } from './daf-offer';
export function cfoHiringFaq(locale: Locale): { question: string; answer: string }[] {
  const price = getDafOffer(locale).price;
  return {
    fr: [
      { question: 'Comment engager un DAF externalisé pour une PME ou une startup ?', answer: `Listez les décisions à préparer, les livrables manquants et la disponibilité nécessaire. Le devis précise le périmètre, les interlocuteurs et les responsabilités. Les formules récurrentes Iter ont pour fourchette indicative ${price}. La production comptable et les déclarations ne sont pas incluses automatiquement.` },
      { question: 'Où sont vos équipes et intervenez-vous à distance ?', answer: 'Nos équipes sont à Paris, Barcelone et Toulouse. Nous accompagnons aussi des entreprises ailleurs en France et en Espagne, à distance et avec les réunions ou déplacements convenus dans la proposition. Nous n’avons pas de bureau à Madrid.' },
    ],
    en: [
      { question: 'How do you hire a fractional CFO for an SME or startup?', answer: `List the decisions to prepare, missing deliverables and availability needed. The quote defines scope, contacts and responsibilities. Iter’s recurring packages range from ${price}. Accounting production and tax filings are not automatically included.` },
      { question: 'Where are your teams and can you work remotely?', answer: 'Our teams are in Paris, Barcelona and Toulouse. We also support companies elsewhere in France and Spain remotely, with meetings and travel agreed in the proposal. We do not have a Madrid office.' },
    ],
    es: [
      { question: '¿Cómo contratar un CFO externo para una pyme o startup?', answer: `Defina decisiones, entregables y disponibilidad necesarios. El presupuesto precisa alcance, interlocutores y responsabilidades. Los planes recurrentes de Iter se sitúan en ${price}. La producción contable y las declaraciones no quedan incluidas automáticamente.` },
      { question: '¿Trabajan con empresas de Madrid y del resto de España?', answer: 'Tenemos equipos en Barcelona, París y Toulouse. No tenemos oficina en Madrid. El acompañamiento a empresas de otras ciudades se organiza a distancia, con las reuniones y desplazamientos acordados en la propuesta.' },
    ],
  }[locale];
}
