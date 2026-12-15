import InvoiceApprovalPage, { invoiceApprovalMetadata } from '@/components/pages/InvoiceApprovalPage';

export const metadata = invoiceApprovalMetadata('fr');

export default function Page() {
  return <InvoiceApprovalPage locale="fr" />;
}
