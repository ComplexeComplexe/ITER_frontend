import LabArticle, { labMetadata } from '@/components/pages/LabArticle';

export const metadata = labMetadata('erp', 'en');
export default function Page() { return <LabArticle topic="erp" locale="en" />; }
