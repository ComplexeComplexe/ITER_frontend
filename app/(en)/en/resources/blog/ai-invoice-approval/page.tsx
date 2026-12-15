import InvoiceApprovalPage, { invoiceApprovalMetadata } from '@/components/pages/InvoiceApprovalPage';

export const metadata = invoiceApprovalMetadata('en');

export default function Page() {
  return <InvoiceApprovalPage locale="en" />;
}
