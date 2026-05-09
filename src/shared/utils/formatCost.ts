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
  const rounded = Math.ceil(n * 100) / 100;
  return `${CURRENCY_SYMBOL[currency]}${rounded.toFixed(2)}`;
}
