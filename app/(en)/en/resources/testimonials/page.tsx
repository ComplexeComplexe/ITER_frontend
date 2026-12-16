import { trustfolioScore } from "@/lib/content/facts";
import { Metadata } from "next";
import TestimonialsListingPage from "@/components/pages/TestimonialsListingPage";
import { buildMetadata } from "@/lib/metadata";
import { getCmsNavigation } from "@/lib/static-content";

export const metadata: Metadata = buildMetadata({
  locale: "en",
  title: "Fractional CFO case studies - Client results | Iter Advisors",
  description: `Read how SMEs and startups work with a fractional CFO at Iter Advisors. Clients rate us ${trustfolioScore("en")} on Trustfolio.`,
  path: "/ressources/testimonials",
});

export default async function Page() {
  const cmsNavigation = await getCmsNavigation("en");
  return <TestimonialsListingPage locale="en" cmsNavigation={cmsNavigation} />;
}
