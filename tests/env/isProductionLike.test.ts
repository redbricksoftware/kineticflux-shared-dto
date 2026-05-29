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

  it('is case-sensitive — PRODUCTION is not production-like', () => {
    expect(isProductionLike('PRODUCTION')).toBe(false);
    expect(isProductionLike('Staging')).toBe(false);
  });

  it('treats empty string as not production-like', () => {
    expect(isProductionLike('')).toBe(false);
  });
});
