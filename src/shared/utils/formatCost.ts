export type CurrencyCode = 'USD';

const CURRENCY_SYMBOL: Record<CurrencyCode, string> = {
  USD: '$',
};

/**
 * Formats a USD cost value with ceil-to-cent rounding ($0.00001 → $0.01).
 * Storage stays at full precision (numeric(12,6)); this formatter is presentation-only.
 *
 * Throws on negative, NaN, or non-finite input.
 */
export function formatCostCeil2(cost: number | string, currency: CurrencyCode = 'USD'): string {
  const n = typeof cost === 'number' ? cost : Number(cost);
  if (!Number.isFinite(n)) {
    throw new Error(`formatCostCeil2: cost is not a finite number: ${String(cost)}`);
  }
  if (n < 0) {
    throw new Error(`formatCostCeil2: cost cannot be negative: ${String(cost)}`);
  }
  // DTO-BUG-004/005: `Math.ceil(n * 100) / 100` amplifies IEEE-754 noise —
  // e.g. 0.07 * 100 === 7.000000000000001, so Math.ceil rounds an EXACT-cent
  // input up a full cent too far ($0.08 instead of $0.07). The storage column
  // is numeric(12,6), so n*100 has at most 4 real decimal digits of cents
  // precision; rounding to 6 decimals first absorbs float noise without
  // discarding any genuine sub-cent value that should still round UP.
  const cents = Math.ceil(Number((n * 100).toFixed(6)));
  const rounded = cents / 100;
  return `${CURRENCY_SYMBOL[currency]}${rounded.toFixed(2)}`;
}
