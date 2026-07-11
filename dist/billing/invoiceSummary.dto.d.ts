export interface InvoiceSummaryDTO {
    id: string;
    number: string | null;
    status: string;
    amountDueCents: string;
    currency: string;
    createdAt: string;
    hostedInvoiceUrl: string | null;
    invoicePdf: string | null;
}
export interface InvoiceListDTO {
    items: InvoiceSummaryDTO[];
    nextCursor: string | null;
}
