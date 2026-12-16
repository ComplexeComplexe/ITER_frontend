import LabArticle, { labMetadata } from '@/components/pages/LabArticle';

export const metadata = labMetadata('budget', 'en');
export default function Page() { return <LabArticle topic="budget" locale="en" />; }
