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

  // DTO-BUG-004/005: `Math.ceil(n * 100) / 100` over-rounds exact-cent values
  // by a full penny because of IEEE-754 noise (e.g. 0.07 * 100 ===
  // 7.000000000000001). Each of these is an EXACT cent value and must render
  // as itself, not one cent higher.
  it.each([
    [0.07, '$0.07'],
    [0.14, '$0.14'],
    [0.28, '$0.28'],
    [0.55, '$0.55'],
    [0.56, '$0.56'],
    [1.1, '$1.10'],
    [2.2, '$2.20'],
  ])('renders the exact-cent value %s as %s, not a penny higher', (input, expected) => {
    expect(formatCostCeil2(input)).toBe(expected);
  });

  it('still ceils a genuine sub-cent value up (not masked by the noise fix)', () => {
    expect(formatCostCeil2(0.071)).toBe('$0.08');
  });
});
