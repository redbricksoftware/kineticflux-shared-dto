/**
 * A single realized-margin reconciliation row: revenue (credits actually
 * charged, valued at the peg) vs. actual provider cost, for one grouping key
 * (tier / org / period). The admin recon endpoint returns a bare ARRAY of
 * these rows (no `items` wrapper) — see admin-credit-recon.controller.ts.
 */
export declare class CreditReconciliationRowDTO {
    key: string;
    creditsMicro: string;
    costCents: string;
    revenueMicroCents: string;
    realizedMarginBps: number;
    unknownCostEventCount?: number;
}
