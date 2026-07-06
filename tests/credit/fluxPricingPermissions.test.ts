import { PermissionENUM } from '../../src/shared/enums/permission.enum.js';

describe('PermissionENUM — FLUX_PRICING_* (Task 17a)', () => {
  it('exposes FLUX_PRICING_CONFIGURE as a string-valued member', () => {
    expect(PermissionENUM.FLUX_PRICING_CONFIGURE).toBe('FLUX_PRICING_CONFIGURE');
  });

  it('exposes FLUX_PRICING_VIEW as a string-valued member', () => {
    expect(PermissionENUM.FLUX_PRICING_VIEW).toBe('FLUX_PRICING_VIEW');
  });
});
