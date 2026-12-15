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
    description: 'Trésorerie, rémunération et décisions de dirigeant : des décryptages concrets pour comprendre les chiffres et préparer la suite.',
    h1: 'Les chiffres derrière vos décisions.',
    intro: 'Trésorerie, rémunération, croissance : nos décryptages pour comprendre ce qui se joue dans la vie d’une entreprise.',
    selection: 'À lire', read: 'Lire le décryptage', published: 'Publié le', updated: 'Mis à jour le',
    method: 'Du contexte, des exemples et leurs limites.',
    methodText: 'Des contenus de l’équipe Iter, avec des exemples pédagogiques identifiés et un périmètre explicite. Les questions fiscales et sociales dépendent du pays et de votre situation.',
    all: 'Tous les articles', blog: '/ressources/blog',
    teaser: 'Comprendre les décisions qui engagent votre entreprise : trésorerie, rémunération et croissance.',
  },
  en: {
    label: 'Insights', resources: 'Resources', resourcesPath: '/en/resources',
    title: 'Finance and business insights | Iter Advisors',
    description: 'Cash flow, director remuneration and business decisions: practical insights to understand the numbers and plan your next steps.',
    h1: 'The numbers behind your decisions.',
    intro: 'Cash flow, remuneration and growth: insights into the decisions that shape a business.',
    selection: 'Selected reads', read: 'Read the insight', published: 'Published', updated: 'Updated',
    method: 'Context, examples and their limits.',
    methodText: 'Content from the Iter team, with clearly identified educational examples and an explicit scope. Tax and employment matters depend on the country and your circumstances.',
    all: 'All articles', blog: '/en/resources/blog',
    teaser: 'Understand the decisions that shape your business: cash flow, remuneration and growth.',
  },
  es: {
    label: 'Análisis', resources: 'Recursos', resourcesPath: '/es/recursos',
    title: 'Análisis de finanzas y empresa | Iter Advisors',
    description: 'Tesorería, remuneración y decisiones empresariales: análisis prácticos para entender las cifras y preparar los próximos pasos.',
    h1: 'Las cifras detrás de sus decisiones.',
    intro: 'Tesorería, remuneración y crecimiento: análisis para entender las decisiones que marcan la vida de una empresa.',
    selection: 'Lecturas seleccionadas', read: 'Leer el análisis', published: 'Publicado el', updated: 'Actualizado el',
    method: 'Contexto, ejemplos y sus límites.',
    methodText: 'Contenidos del equipo Iter, con ejemplos educativos identificados y un alcance explícito. Las cuestiones fiscales y laborales dependen del país y de su situación.',
    all: 'Todos los artículos', blog: '/es/recursos/blog',
    teaser: 'Entienda las decisiones que afectan a su empresa: tesorería, remuneración y crecimiento.',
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
      fr: 'Cash burn et runway : ce que le ratio dit, et ce qu’il ne dit pas',
      en: 'Cash burn and runway: what the ratio can and cannot tell you',
      es: 'Cash burn y runway: qué indica el ratio y cuáles son sus límites',
    },
    excerpt: {
      fr: 'Un solde bancaire et un burn mensuel ne suffisent pas à prévoir la suite. Comment calculer ce repère et tester ses hypothèses.',
      en: 'A bank balance and monthly burn are not enough to predict what comes next. How to calculate the ratio and test its assumptions.',
      es: 'El saldo bancario y el consumo mensual no bastan para prever el futuro. Cómo calcular el ratio y contrastar sus hipótesis.',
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
      fr: 'Factures, stocks, paiements : où votre BFR mobilise du cash',
      en: 'Invoices, inventory, payments: where working capital ties up cash',
      es: 'Facturas, existencias y pagos: dónde se inmoviliza su tesorería',
    },
    excerpt: {
      fr: 'Sept leviers à examiner pour comprendre le décalage entre les ventes, les dépenses et les encaissements.',
      en: 'Seven levers to examine the gap between sales, spending and cash collection.',
      es: 'Siete palancas para analizar el desfase entre las ventas, los gastos y los cobros.',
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
      fr: 'Combien vous verser sans fragiliser votre entreprise ?',
      en: 'How much can you pay yourself without weakening your business?',
      es: '¿Cuánto puede pagarse sin debilitar su empresa?',
    },
    excerpt: {
      fr: 'Partir du revenu personnel souhaité, puis vérifier le coût complet et le calendrier des sorties de trésorerie. Cadre juridique français.',
      en: 'Start with the personal income you need, then check total business cost and payment dates. French legal framework.',
      es: 'Partir de la renta personal deseada y comprobar el coste total y el calendario de pagos. Marco jurídico francés.',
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
