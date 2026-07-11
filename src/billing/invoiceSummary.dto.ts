export interface InvoiceSummaryDTO {
  id: string;
  number: string | null;
  status: string; // Stripe invoice status
  amountDueCents: string; // bigint-string
  currency: string; // 'usd'
  createdAt: string; // ISO
  hostedInvoiceUrl: string | null;
  invoicePdf: string | null;
}
export interface InvoiceListDTO {
  items: InvoiceSummaryDTO[];
  nextCursor: string | null;
}
