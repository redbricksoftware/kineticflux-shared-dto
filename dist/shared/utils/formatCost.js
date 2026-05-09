"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatCostCeil2 = formatCostCeil2;
const CURRENCY_SYMBOL = {
    USD: '$',
};
/**
 * Formats a USD cost value with ceil-to-cent rounding ($0.00001 → $0.01).
 * Storage stays at full precision (numeric(12,6)); this formatter is presentation-only.
 *
 * Throws on negative, NaN, or non-finite input.
 */
function formatCostCeil2(cost, currency = 'USD') {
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
