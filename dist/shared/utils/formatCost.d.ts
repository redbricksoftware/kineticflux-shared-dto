export type CurrencyCode = 'USD';
/**
 * Formats a USD cost value with ceil-to-cent rounding ($0.00001 → $0.01).
 * Storage stays at full precision (numeric(12,6)); this formatter is presentation-only.
 *
 * Throws on negative, NaN, or non-finite input.
 */
export declare function formatCostCeil2(cost: number | string, currency?: CurrencyCode): string;
