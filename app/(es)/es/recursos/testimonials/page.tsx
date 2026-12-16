import { TRUSTFOLIO_REVIEW_COUNT, trustfolioScore } from "@/lib/content/facts";
import { Metadata } from "next";
import TestimonialsListingPage from "@/components/pages/TestimonialsListingPage";
import { buildMetadata } from "@/lib/metadata";
import { getCmsNavigation } from "@/lib/static-content";

export const metadata: Metadata = buildMetadata({
  locale: "es",
  title: "Casos Clientes CFO | Iter Advisors",
  description: `Testimonios de pymes y startups que han trabajado con un CFO externo de Iter Advisors. ${trustfolioScore("es")} en Trustfolio con ${TRUSTFOLIO_REVIEW_COUNT} opiniones verificadas.`,
  path: "/ressources/testimonials",
});

export default async function Page() {
  const cmsNavigation = await getCmsNavigation("es");
  return (
    <TestimonialsListingPage
      locale="es"
      cmsNavigation={cmsNavigation}
    />
  );
}
