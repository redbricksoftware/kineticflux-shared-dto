// shared-dto/tests/validate-exports.test.ts
import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { translateSpecifier } from '../scripts/translate-specifier.js';
import { assertModuleLoads } from '../scripts/assert-module-loads.js';

const tmpDir = join(fileURLToPath(new URL('..', import.meta.url)), 'tmp-test-modules');

beforeAll(() => {
  mkdirSync(tmpDir, { recursive: true });
  writeFileSync(join(tmpDir, 'valid.js'), 'export const x = 1;\n');
  writeFileSync(join(tmpDir, 'empty.js'), 'export {};\n');
  writeFileSync(join(tmpDir, 'broken.js'), 'throw new Error("load error");\n');
});

afterAll(() => {
  if (existsSync(tmpDir)) rmSync(tmpDir, { recursive: true });
});

describe('assertModuleLoads', () => {
  it('returns null for a valid JS module with exports', async () => {
    const result = await assertModuleLoads(join(tmpDir, 'valid.js'));
    expect(result).toBeNull();
  });

  it('returns null for a type-only module (export {})', async () => {
    const result = await assertModuleLoads(join(tmpDir, 'empty.js'));
    expect(result).toBeNull();
  });

  it('returns an error string when the module throws on import', async () => {
    const result = await assertModuleLoads(join(tmpDir, 'broken.js'));
    expect(result).not.toBeNull();
    expect(result).toContain('dynamic import failed');
    expect(result).toContain('load error');
  });

  it('returns null for non-.js files (skipped)', async () => {
    const result = await assertModuleLoads('/some/path/types.d.ts');
    expect(result).toBeNull();
  });
});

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
