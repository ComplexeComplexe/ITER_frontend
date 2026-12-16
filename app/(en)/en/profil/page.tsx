import { CLIENTS_ACCOMPAGNES, trustfolioScore } from "@/lib/content/facts";
import { Metadata } from "next";
import LeadGenPage from "@/components/pages/LeadGenPage";
import { getCmsNavigation } from "@/lib/static-content";

export const metadata: Metadata = {
  title: "Free Financial Diagnostic | Iter Advisors – Fractional CFO",
  description:
    "Assess your financial needs in 2 minutes. Discover how a Fractional CFO can structure your growth: forecasting, fundraising, reporting, cash-flow management.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Free Financial Diagnostic | Iter Advisors",
    description:
      `Assess your needs in 2 min and get a personalized diagnostic. ${CLIENTS_ACCOMPAGNES} companies supported, ${trustfolioScore("en")} Trustfolio.`,
    type: "website",
  },
};

export default async function Page() {
  const cmsNavigation = await getCmsNavigation("en");
  return <LeadGenPage locale="en" cmsNavigation={cmsNavigation} />;
}
