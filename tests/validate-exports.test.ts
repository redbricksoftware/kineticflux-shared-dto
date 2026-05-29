// shared-dto/tests/validate-exports.test.ts
import { translateSpecifier } from '../scripts/translate-specifier.js';

describe('translateSpecifier', () => {
  it('leaves the root barrel unchanged', () => {
    expect(translateSpecifier('@kineticflux/shared-dto')).toBe('@kineticflux/shared-dto');
  });

  it('strips /dist/ from a feature subpath', () => {
    expect(translateSpecifier('@kineticflux/shared-dto/dist/cost/cost-estimate.dto'))
      .toBe('@kineticflux/shared-dto/cost/cost-estimate.dto');
  });

  it('strips /dist/shared/ from enums', () => {
    expect(translateSpecifier('@kineticflux/shared-dto/dist/shared/enums/connectorAuthType.enum.js'))
      .toBe('@kineticflux/shared-dto/enums/connectorAuthType.enum');
  });

  it('strips /dist/shared/ from errors', () => {
    expect(translateSpecifier('@kineticflux/shared-dto/dist/shared/errors/connector-error.js'))
      .toBe('@kineticflux/shared-dto/errors/connector-error');
  });

  it('strips /dist/shared/ from utils', () => {
    expect(translateSpecifier('@kineticflux/shared-dto/dist/shared/utils/formatCost'))
      .toBe('@kineticflux/shared-dto/utils/formatCost');
  });

  it('rewrites bare-directory shared/enums to /index', () => {
    expect(translateSpecifier('@kineticflux/shared-dto/dist/shared/enums'))
      .toBe('@kineticflux/shared-dto/enums/index');
  });

  it('rewrites bare-directory token-svc to /index', () => {
    expect(translateSpecifier('@kineticflux/shared-dto/dist/token-svc'))
      .toBe('@kineticflux/shared-dto/token-svc/index');
  });

  it('drops trailing .js extension', () => {
    expect(translateSpecifier('@kineticflux/shared-dto/dist/runs/runEvent.dto.js'))
      .toBe('@kineticflux/shared-dto/runs/runEvent.dto');
  });

  it('preserves nested subdirs like components/data-mapper', () => {
    expect(translateSpecifier('@kineticflux/shared-dto/dist/components/data-mapper/transform-step.dto'))
      .toBe('@kineticflux/shared-dto/components/data-mapper/transform-step.dto');
  });

  it('is idempotent (running on an already-new specifier returns it unchanged)', () => {
    const already = '@kineticflux/shared-dto/enums/connectorAuthType.enum';
    expect(translateSpecifier(already)).toBe(already);
  });
});
