import { INVOICE_DATE, INVOICE_INSIGHT } from './invoice-approval';
import type { Metadata } from 'next';
import type { Locale } from '@/lib/i18n';

/** An editorial selection, not a second copy of the blog or a Discover submission. */
export const INSIGHT_PATHS: Record<Locale, string> = {
  fr: '/ressources/decryptages',
  en: '/en/resources/insights',
  es: '/es/recursos/analisis',
};
export const INSIGHTS_MODIFIED = INVOICE_DATE;

export const INSIGHT_COPY = {
  fr: {
    label: 'Décryptages', resources: 'Ressources', resourcesPath: '/ressources',
    title: 'Décryptages finance et vie d’entreprise | Iter Advisors',
    description: 'IA et factures, cash burn, BFR et rémunération. Les décryptages d’Iter Advisors pour décider à partir de vos chiffres.',
    h1: 'Décryptages finance et IA pour dirigeants',
    intro: 'Vous avez huit mois de trésorerie. Pouvez-vous payer les salaires vendredi si votre client règle lundi ? Chaque article part d’une décision de ce genre et vous montre comment faire le calcul.',
    selection: 'À lire', read: 'Lire le décryptage', published: 'Publié le', updated: 'Mis à jour le',
    method: 'Comment lire les exemples',
    methodText: 'Les exemples fictifs servent à refaire les calculs avec vos propres chiffres. Quand nous citons une mission, nous renvoyons à son étude de cas.',
    all: 'Tous les articles', blog: '/ressources/blog',
    teaser: 'Facture à payer, client en retard, salaire à revoir. Les calculs qui changent la décision.',
  },
  en: {
    label: 'Insights', resources: 'Resources', resourcesPath: '/en/resources',
    title: 'Finance and business insights | Iter Advisors',
    description: 'AI and invoice approval, cash burn, working capital and director pay. Iter Advisors explains how to work through the numbers.',
    h1: 'Finance and AI insights for business owners',
    intro: 'You have eight months of runway. Can you still make payroll on Friday if a customer pays on Monday? Each article takes a decision like this and walks you through the figures.',
    selection: 'Selected reads', read: 'Read the insight', published: 'Published', updated: 'Updated',
    method: 'How to read the examples',
    methodText: 'Use the fictional examples to run the calculations with your own figures. Where we discuss client work, we link to the case study.',
    all: 'All articles', blog: '/en/resources/blog',
    teaser: 'An invoice to approve, a late payment, a pay rise. See how the numbers change the decision.',
  },
  es: {
    label: 'Análisis', resources: 'Recursos', resourcesPath: '/es/recursos',
    title: 'Análisis de finanzas y empresa | Iter Advisors',
    description: 'IA y facturas, consumo de caja, circulante y remuneración. Análisis de Iter Advisors con ejemplos para hacer sus propios cálculos.',
    h1: 'Finanzas e IA para directivos',
    intro: 'Tiene caja para ocho meses. Si un cliente paga el lunes, ¿podrá abonar las nóminas el viernes anterior? En cada artículo encontrará un caso y los cálculos para tomar una decisión.',
    selection: 'Lecturas seleccionadas', read: 'Leer el análisis', published: 'Publicado el', updated: 'Actualizado el',
    method: 'Cómo interpretar los ejemplos',
    methodText: 'Sustituya los importes de los ejemplos ficticios por sus propias cifras. Cuando hablamos de un proyecto real, enlazamos al caso correspondiente.',
    all: 'Todos los artículos', blog: '/es/recursos/blog',
    teaser: 'Una factura pendiente, un retraso en el cobro o una subida de sueldo. Qué cambia al hacer las cuentas.',
  },
} satisfies Record<Locale, Record<string, string>>;

interface Insight {
  source: string;
  paths: Record<Locale, string>;
  image: { src: string; width: number; height: number; alt: Record<Locale, string> };
  category: Record<Locale, string>;
  title: Record<Locale, string>;
  excerpt: Record<Locale, string>;
}

/** Only published, translated articles. Dates and authors remain owned by the articles. */
export const INSIGHTS: Insight[] = [
  INVOICE_INSIGHT,
  {
    source: '/ressources/blog/cash-burn-calculer-runway-anticiper-levee',
    paths: {
      fr: '/ressources/blog/cash-burn-calculer-runway-anticiper-levee',
      en: '/en/resources/blog/cash-burn-runway-fundraising',
      es: '/es/recursos/blog/cash-burn-runway-financiacion',
    },
    image: {
      src: '/images/blog/illustrations/cash-burn-calculer-runway-anticiper-levee.webp', width: 1200, height: 630,
      alt: {
        fr: 'Illustration : deux personnes examinent une courbe de trésorerie décroissante.',
        en: 'Illustration: two people examine a declining cash balance chart.',
        es: 'Ilustración: dos personas examinan una curva descendente de tesorería.',
      },
    },
    category: { fr: 'Trésorerie', en: 'Cash flow', es: 'Tesorería' },
    title: {
      fr: 'Cash burn et runway : combien de mois vous reste-t-il ?',
      en: 'How long will your cash last?',
      es: '¿Para cuántos meses tiene caja?',
    },
    excerpt: {
      fr: 'Vous payez les salaires vendredi et le client règle lundi. Pourquoi huit mois de trésorerie sur le papier ne suffisent pas à écarter un découvert.',
      en: 'Payroll is due on Friday and the customer pays on Monday. Even with eight months of runway, you could go overdrawn.',
      es: 'Las nóminas se pagan el viernes y el cliente paga el lunes. Incluso con ocho meses de caja, la cuenta puede quedar en descubierto.',
    },
  },
  {
    source: '/ressources/blog/reduire-bfr-7-leviers-actionnables',
    paths: {
      fr: '/ressources/blog/reduire-bfr-7-leviers-actionnables',
      en: '/en/resources/blog/reduce-working-capital-requirements',
      es: '/es/recursos/blog/reducir-necesidades-capital-circulante',
    },
    image: {
      src: '/images/blog/illustrations/reduire-bfr-7-leviers-actionnables.webp', width: 1200, height: 630,
      alt: {
        fr: 'Illustration : une équipe examine le cycle des achats, des stocks et des encaissements.',
        en: 'Illustration: a team reviews the purchasing, inventory and collection cycle.',
        es: 'Ilustración: un equipo revisa el ciclo de compras, existencias y cobros.',
      },
    },
    category: { fr: 'Financement du quotidien', en: 'Working capital', es: 'Capital circulante' },
    title: {
      fr: 'Sept pistes pour réduire votre BFR',
      en: 'Seven ways to reduce working capital needs',
      es: 'Siete formas de reducir las necesidades de circulante',
    },
    excerpt: {
      fr: 'Les marchandises sont parties il y a quinze jours. La facture, elle, est toujours chez vous. Où chercher les autres décalages ?',
      en: 'The goods left your warehouse two weeks ago. The invoice is still on your desk. Where else is cash getting tied up?',
      es: 'La mercancía salió hace quince días. La factura sigue en su mesa. ¿Dónde más se está quedando el dinero?',
    },
  },
  {
    source: '/ressources/blog/remuneration-dirigeant-tresorerie-pme',
    paths: {
      fr: '/ressources/blog/remuneration-dirigeant-tresorerie-pme',
      en: '/en/resources/blog/director-remuneration-sme-cash-flow',
      es: '/es/recursos/blog/remuneracion-directivo-tesoreria-pyme',
    },
    image: {
      src: '/images/blog/remuneration-dirigeant-tresorerie-pme.webp', width: 1200, height: 630,
      alt: {
        fr: 'Illustration : un budget réparti entre le dirigeant, l’entreprise et une réserve de trésorerie.',
        en: 'Illustration: a budget shared between the director, the business and a cash reserve.',
        es: 'Ilustración: un presupuesto repartido entre el directivo, la empresa y una reserva de tesorería.',
      },
    },
    category: { fr: 'Vie du dirigeant', en: 'Director decisions', es: 'Decisiones del directivo' },
    title: {
      fr: 'Combien pouvez-vous vous verser ce mois-ci ?',
      en: 'How much can you pay yourself this month?',
      es: '¿Cuánto puede pagarse este mes?',
    },
    excerpt: {
      fr: 'Dans cette PME française fictive, un retard client fait passer le solde de 12 000 € à −3 000 €. La hausse de salaire peut-elle attendre ?',
      en: 'One late payment takes a fictional French company from €12,000 in the bank to €3,000 overdrawn. Can the pay rise wait?',
      es: 'En esta pyme francesa ficticia, un retraso en el cobro reduce el saldo de 12.000 € a −3.000 €. ¿Puede esperar la subida?',
    },
  },
];

export function insightForPath(path: string) {
  const clean = path.replace(/^https:\/\/www\.iteradvisors\.com/, '').split(/[?#]/)[0];
  // Shared translations can still pass the original FR slug into the template.
  return INSIGHTS.find(item => Object.values(item.paths).includes(clean) || clean.endsWith(`/blog/${item.source.split('/').pop()}`));
}

/** Bind the same verified image to social previews and the visible article. */
export function withInsightImage(metadata: Metadata, path: string, locale: Locale): Metadata {
  const item = insightForPath(path);
  if (!item) return metadata;
  const url = `https://www.iteradvisors.com${item.image.src}`;
  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      type: 'article',
      images: [{ url, width: item.image.width, height: item.image.height, alt: item.image.alt[locale] }],
    },
    twitter: { ...metadata.twitter, card: 'summary_large_image', images: [{ url, alt: item.image.alt[locale] }] },
  };
}
