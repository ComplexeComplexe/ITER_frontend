import type { ExternalReference } from "@/lib/content/references";

/** Sources lues le 5 septembre 2026 ; sources Anthropic et Claude lues le 28 novembre 2026. Les cas éditeur ne sont pas des missions Iter. */
export const IA_SOURCES = {
  usVenture: { title: "U.S. Venture : rapprochements avec Copilot for Finance", source: "Microsoft Customer Stories", url: "https://www.microsoft.com/en/customers/story/20600-us-venture-microsoft-365-copilot-for-finance", date: "28 janvier 2025 ; consulté le 5 septembre 2026" },
  armanino: { title: "Armanino : assistance à la rédaction des demandes de pièces", source: "Anthropic / Claude", url: "https://claude.com/customers/armanino", date: "consulté le 5 septembre 2026" },
  hebbia: { title: "Hebbia : analyse de dossiers financiers avec Claude", source: "Anthropic / Claude", url: "https://claude.com/customers/hebbia", date: "consulté le 5 septembre 2026" },
  dataAnalysis: { title: "Analyse de données avec ChatGPT", source: "OpenAI Help Center", url: "https://help.openai.com/en/articles/8437071-data-analysis-with-chatgpt", date: "consulté le 5 septembre 2026" },
  openaiData: { title: "Protection des données des offres professionnelles", source: "OpenAI", url: "https://openai.com/business-data/", date: "consulté le 5 septembre 2026" },
  anthropicData: { title: "Utilisation des données pour l’entraînement", source: "Anthropic Privacy Center", url: "https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training", date: "consulté le 5 septembre 2026" },
  powerBi: { title: "Tarification et licences Power BI", source: "Microsoft", url: "https://www.microsoft.com/fr-fr/power-platform/products/power-bi/pricing", date: "consulté le 5 septembre 2026" },
  pennylane: { title: "Introduction aux API Pennylane", source: "Pennylane", url: "https://pennylane.readme.io/docs/getting-started", date: "consulté le 5 septembre 2026" },
  googleBi: { title: "Fonctions de Data Studio Pro (anciennement Looker Studio)", source: "Google Cloud", url: "https://docs.cloud.google.com/data-studio/about-pro", date: "consulté le 5 septembre 2026" },
  cnil: { title: "Fiches pratiques sur le développement des systèmes d’IA", source: "CNIL", url: "https://www.cnil.fr/fr/les-fiches-pratiques-ia", date: "consulté le 5 septembre 2026" },
  anthropicFinanceAgents: { title: "Agents pour les services financiers", source: "Anthropic", url: "https://www.anthropic.com/news/finance-agents", date: "5 mai 2026 ; consulté le 28 novembre 2026" },
  claudeFinancialServices: { title: "Claude pour les services financiers", source: "Anthropic / Claude", url: "https://claude.com/fr/solutions/financial-services", date: "consulté le 28 novembre 2026" },
  claudeProjects: { title: "Qu’est-ce qu’un projet Claude ?", source: "Claude Help Center", url: "https://support.claude.com/en/articles/9517075-what-are-projects", date: "consulté le 28 novembre 2026" },
  claudeSkills: { title: "Qu’est-ce qu’une skill ?", source: "Claude Help Center", url: "https://support.claude.com/en/articles/12512176-what-are-skills", date: "consulté le 28 novembre 2026" },
  anthropicCommercialTerms: { title: "Conditions commerciales d’Anthropic", source: "Anthropic", url: "https://www.anthropic.com/legal/commercial-terms", date: "en vigueur le 17 juin 2025 ; consulté le 28 novembre 2026" },
  openaiPricing: { title: "Forfaits et tarifs ChatGPT", source: "OpenAI", url: "https://chatgpt.com/fr-FR/pricing/", date: "consulté le 28 novembre 2026" },
  claudePricing: { title: "Plans et tarifs Claude", source: "Anthropic", url: "https://claude.com/fr/pricing", date: "consulté le 28 novembre 2026" },
  copilotBusiness: { title: "Microsoft Copilot pour les PME", source: "Microsoft", url: "https://www.microsoft.com/fr-fr/copilot/solutions/business", date: "consulté le 28 novembre 2026" },
  workspacePricing: { title: "Tarifs Google Workspace", source: "Google", url: "https://workspace.google.com/intl/fr/pricing", date: "consulté le 28 novembre 2026" },
  openaiFinancialServices: { title: "Présentation de ChatGPT for Financial Services", source: "OpenAI", url: "https://openai.com/fr-FR/index/introducing-chatgpt-financial-services/", date: "10 septembre 2026 ; consulté le 28 novembre 2026" },
  openaiSpreadsheets: { title: "ChatGPT pour Excel et Google Sheets", source: "OpenAI", url: "https://chatgpt.com/fr-FR/apps/spreadsheets/", date: "consulté le 28 novembre 2026" },
  openaiFinancesHelp: { title: "Finances dans ChatGPT", source: "OpenAI Help Center", url: "https://help.openai.com/fr-fr/articles/20001222-finances-in-chatgpt", date: "consulté le 28 novembre 2026" },
  mistralPricing: { title: "Tarifs Mistral : offres Vibe, API et Entreprise", source: "Mistral AI", url: "https://mistral.ai/fr/pricing", date: "consulté le 28 novembre 2026" },
} satisfies Record<string, ExternalReference>;
export type IaSourceKey = keyof typeof IA_SOURCES;
export const IA_FINANCE_HUB = { label: "IA & Finance", href: "/ressources/ia-finance" } as const;
export const IA_FINANCE_AUTHOR = { name: "Benjamin Ziza", url: "/a-propos/benjamin-ziza" } as const;
