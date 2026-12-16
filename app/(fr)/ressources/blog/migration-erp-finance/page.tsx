import LabArticle, { labMetadata } from '@/components/pages/LabArticle';

export const metadata = labMetadata('erp', 'fr');
export default function Page() { return <LabArticle topic="erp" locale="fr" />; }
