import LabArticle, { labMetadata } from '@/components/pages/LabArticle';

export const metadata = labMetadata('budget', 'fr');
export default function Page() { return <LabArticle topic="budget" locale="fr" />; }
