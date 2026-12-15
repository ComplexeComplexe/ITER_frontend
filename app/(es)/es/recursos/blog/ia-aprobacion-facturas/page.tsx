import InvoiceApprovalPage, { invoiceApprovalMetadata } from '@/components/pages/InvoiceApprovalPage';

export const metadata = invoiceApprovalMetadata('es');

export default function Page() {
  return <InvoiceApprovalPage locale="es" />;
}
