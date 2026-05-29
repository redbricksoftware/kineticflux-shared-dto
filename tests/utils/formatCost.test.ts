import { formatCostCeil2 } from '../../src/shared/utils/formatCost.js';

describe('formatCostCeil2', () => {
  it('renders zero as $0.00', () => {
    expect(formatCostCeil2(0)).toBe('$0.00');
  });

  it('rounds sub-cent numbers up to one cent', () => {
    expect(formatCostCeil2(0.00001)).toBe('$0.01');
  });

  it('rounds sub-cent strings up to one cent', () => {
    expect(formatCostCeil2('0.000123')).toBe('$0.01');
  });

  it('preserves an exact cent', () => {
    expect(formatCostCeil2(0.01)).toBe('$0.01');
  });

  it('rounds just-over a cent up to two cents', () => {
    expect(formatCostCeil2(0.011)).toBe('$0.02');
  });

  it('rounds multi-dollar values to two decimals', () => {
    expect(formatCostCeil2(1.234567)).toBe('$1.24');
  });

  it('parses numeric(12,6)-shaped strings', () => {
    expect(formatCostCeil2('12.345600')).toBe('$12.35');
  });

  it('accepts an explicit USD currency arg', () => {
    expect(formatCostCeil2(0.5, 'USD')).toBe('$0.50');
  });

  it('throws on negative values', () => {
    expect(() => formatCostCeil2(-0.01)).toThrow(/cannot be negative/);
  });

  it('throws on non-numeric strings', () => {
    expect(() => formatCostCeil2('abc')).toThrow(/not a finite number/);
  });

  it('throws on Infinity', () => {
    expect(() => formatCostCeil2(Number.POSITIVE_INFINITY)).toThrow(/not a finite number/);
  });
});
