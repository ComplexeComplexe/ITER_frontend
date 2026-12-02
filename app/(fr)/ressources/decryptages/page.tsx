import InsightsPage, { insightsMetadata } from '@/components/pages/InsightsPage';
import { getCmsNavigation } from '@/lib/static-content';
export const metadata = insightsMetadata('fr');
export default async function Page() { return <InsightsPage locale="fr" cmsNavigation={await getCmsNavigation('fr')} />; }
