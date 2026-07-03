import { isProductionLike } from '../../src/env/isProductionLike.js';

describe('isProductionLike', () => {
  it('treats production and staging as production-like, dev as not', () => {
    expect(isProductionLike('production')).toBe(true);
    expect(isProductionLike('staging')).toBe(true);
    expect(isProductionLike('development')).toBe(false);
    expect(isProductionLike(undefined)).toBe(false);
  });

  it('treats test as not production-like', () => {
    expect(isProductionLike('test')).toBe(false);
  });

  // DTO-SEC-006: casing/whitespace must not fail OPEN. Every value below must
  // still be treated as production-like, or a deploy typo silently disables
  // every security control gated on this function.
  it('is case-insensitive — PRODUCTION/Staging are still production-like', () => {
    expect(isProductionLike('PRODUCTION')).toBe(true);
    expect(isProductionLike('Staging')).toBe(true);
    expect(isProductionLike('PrOdUcTiOn')).toBe(true);
  });

  it('trims surrounding whitespace before comparing', () => {
    expect(isProductionLike(' production')).toBe(true);
    expect(isProductionLike('staging ')).toBe(true);
    expect(isProductionLike('\tproduction\n')).toBe(true);
  });

  it('treats empty string as not production-like', () => {
    expect(isProductionLike('')).toBe(false);
  });

  it('treats whitespace-only string as not production-like', () => {
    expect(isProductionLike('   ')).toBe(false);
  });
});
