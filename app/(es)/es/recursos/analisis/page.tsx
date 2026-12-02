import InsightsPage, { insightsMetadata } from '@/components/pages/InsightsPage';
import { getCmsNavigation } from '@/lib/static-content';
export const metadata = insightsMetadata('es');
export default async function Page() { return <InsightsPage locale="es" cmsNavigation={await getCmsNavigation('es')} />; }
