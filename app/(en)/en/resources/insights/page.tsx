import InsightsPage, { insightsMetadata } from '@/components/pages/InsightsPage';
import { getCmsNavigation } from '@/lib/static-content';
export const metadata = insightsMetadata('en');
export default async function Page() { return <InsightsPage locale="en" cmsNavigation={await getCmsNavigation('en')} />; }
