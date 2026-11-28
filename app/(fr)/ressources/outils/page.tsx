import { Metadata } from "next";
import HubPage from "@/components/Outils/HubPage";
import { buildMetadata } from "@/lib/metadata";
import { getCmsNavigation } from "@/lib/static-content";

export const metadata: Metadata = buildMetadata({
  locale: "fr",
  // P2-03: Shortened from 74 chars to 55 chars to prevent SERP truncation
  title: "Outils financiers 2026 : avis de DAF et prix publics",
  description:
    "Comparez 20 outils de comptabilité, trésorerie, dépenses, paie et reporting : avis de DAF, prix publics relevés le 28 novembre 2026 et critères pour préparer vos devis.",
  path: "/ressources/outils",
  localizedPaths: {
    fr: "/ressources/outils",
    en: "/en/resources/tools",
    es: "/es/recursos/herramientas",
  },
});

export default async function Page() {
  const cmsNavigation = await getCmsNavigation("fr");
  return <HubPage locale="fr" cmsNavigation={cmsNavigation} />;
}
