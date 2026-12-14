import { getCompanyGeography } from "@/lib/company-facts";
import { contractContent } from "./contract-copy";
import { PEOPLE, resolveCompanyCopy } from "@/lib/company-facts";
import { CLIENTS_ACCOMPAGNES } from "./facts";
import type { Locale } from "@/lib/i18n";
import { dafPillar, type DafPillarContent } from "./daf-pillar";
import en from "./locales/daf-pillar.en.json";
import es from "./locales/daf-pillar.es.json";
import { PILLAR_DECISIONS } from "./pillar-decisions";

const content: Record<Locale, DafPillarContent> = { fr: dafPillar, en, es };
export function getDafPillarContent(locale: Locale): DafPillarContent {
  const page = contractContent(resolveCompanyCopy(content[locale], locale), locale);
  return {
    ...page,
    faq: locale === "fr" ? page.faq : [...page.faq, PILLAR_DECISIONS[locale].financeCoverage],
    hero: {
      ...page.hero,
      landmarks: locale === "fr" ? page.hero.landmarks : page.hero.landmarks.slice(0, 2),
      proofs: page.hero.proofs.map((proof) =>
        proof.replace("{{clients}}", String(CLIENTS_ACCOMPAGNES)),
      ),
    },
  };
}

export const pillarInterface = {
  fr: {
    eyebrow: "Iter Advisors · Direction financière",
    pricing: "Voir les tarifs",
    proof: "Lire les missions clients et le témoignage d’Opti Digital",
    deliverable: "Votre livrable",
    decision: "Pour décider",
    caption: "Trame illustrative de revue mensuelle, sans données client",
    headers: ["Constat", "Question à examiner", "Action à suivre"],
    cities: [...getCompanyGeography("fr").cities],
    cityPrefix: "DAF externalisé à",
    linkedIn: "Profil LinkedIn de",
    ai: "Notre approche de l’IA en finance",
    faq: "Questions fréquentes sur le DAF externalisé",
    sectors: "Accompagnements sectoriels",
    explore: "Approfondir selon votre activité",
    industry: "Industrie",
    service: "DAF externalisé",
    spain: "Espagne",
    founder: PEOPLE.sebastien.roles.fr,
    partner: PEOPLE.florent.roles.fr,
    expertise: [
      "DAF externalisé",
      "direction financière externalisée",
      "levée de fonds",
      "reporting financier",
      "budget prévisionnel",
    ],
    florentExpertise: [
      "DAF externalisé",
      "finance startups",
      "tableau de bord financier",
      "contrôle de gestion",
    ],
  },
  en: {
    eyebrow: "Iter Advisors · Finance leadership",
    pricing: "View pricing",
    proof: "Read the client engagements and Opti Digital testimonial",
    deliverable: "Your deliverable",
    decision: "Decisions it supports",
    caption: "Illustrative monthly review without client data",
    headers: ["Finding", "Question to examine", "Action to follow"],
    cities: [...getCompanyGeography("en").cities],
    cityPrefix: "Fractional CFO in",
    linkedIn: "LinkedIn profile of",
    ai: "Our approach to AI in finance",
    faq: "Frequently asked questions about fractional CFO services",
    sectors: "Sector-specific support",
    explore: "Explore support for your business",
    industry: "Industry",
    service: "Fractional CFO",
    spain: "Spain",
    founder: PEOPLE.sebastien.roles.en,
    partner: PEOPLE.florent.roles.en,
    expertise: [
      "Fractional CFO",
      "Financial management",
      "Fundraising",
      "Financial reporting",
      "Budget forecasting",
    ],
    florentExpertise: [
      "Fractional CFO",
      "Startup finance",
      "Financial dashboards",
      "Management control",
    ],
  },
  es: {
    eyebrow: "Iter Advisors · Dirección financiera",
    pricing: "Ver precios",
    proof: "Leer las misiones y el testimonio de Opti Digital",
    deliverable: "Su entregable",
    decision: "Para decidir",
    caption: "Ejemplo de revisión mensual sin datos de clientes",
    headers: ["Observación", "Pregunta a examinar", "Acción a seguir"],
    cities: [...getCompanyGeography("es").cities],
    cityPrefix: "CFO externo en",
    linkedIn: "Perfil de LinkedIn de",
    ai: "Nuestro enfoque de IA en finanzas",
    faq: "Preguntas frecuentes sobre el CFO externo",
    sectors: "Acompañamiento por sectores",
    explore: "Conozca el acompañamiento para su actividad",
    industry: "Industria",
    service: "CFO externo",
    spain: "España",
    founder: PEOPLE.sebastien.roles.es,
    partner: PEOPLE.florent.roles.es,
    expertise: [
      "CFO externo",
      "Dirección financiera",
      "Rondas de financiación",
      "Reporting financiero",
      "Previsión presupuestaria",
    ],
    florentExpertise: [
      "CFO externo",
      "Finanzas de startups",
      "Cuadros de mando financieros",
      "Control de gestión",
    ],
  },
} satisfies Record<Locale, { [key: string]: string | string[] }>;
