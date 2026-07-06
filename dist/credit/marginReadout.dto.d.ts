/** Per-token-type cost, in micro-cents, of buying exactly 1 credit at the current rate + peg. */
export declare class CostPerCreditMicroCentsDTO {
    input: number;
    output: number;
    cacheRead: number;
    cacheWrite: number;
}
/** Per-token-type margin, in basis points, of the current rate vs. the peg. */
export declare class PerTypeMarginBpsDTO {
    input: number;
    output: number;
    cacheRead: number;
    cacheWrite: number;
}
/**
 * Margin readout for a tier rate card — works both pre- and post-publish.
 * When `hasPrice` is false (no model price on file yet), every numeric field
 * is zeroed rather than the endpoint throwing.
 */
export declare class MarginReadoutDTO {
    costPerCreditMicroCents: CostPerCreditMicroCentsDTO;
    perTypeMarginBps: PerTypeMarginBpsDTO;
    blendedMarginBps: number;
    hasPrice: boolean;
}
