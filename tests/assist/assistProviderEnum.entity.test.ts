/**
 * DTO-ARCH-007: AssistOrgConfig.provider and AssistPlatformConfig.provider
 * used to have no explicit `enumName`, so TypeORM minted a separate per-table
 * Postgres enum type for each (plus a third for the svc-local
 * AssistUserConfig entity) — extending AssistProviderENUM would have required
 * three coordinated ALTER TYPE statements. Pins the shared enumName so this
 * can't silently regress to per-table types.
 */
import 'reflect-metadata';
import { getMetadataArgsStorage } from 'typeorm';
import { AssistOrgConfig } from '../../src/assist/assistOrgConfig.entity.js';
import { AssistPlatformConfig } from '../../src/assist/assistPlatformConfig.entity.js';

function enumNameFor(target: unknown, propertyName: string): string | undefined {
  const col = getMetadataArgsStorage().columns.find(
    (c) => c.target === target && c.propertyName === propertyName,
  );
  return (col?.options as { enumName?: string } | undefined)?.enumName;
}

describe('Assist provider columns share one Postgres enum type (DTO-ARCH-007)', () => {
  it('AssistOrgConfig.provider pins enumName assist_provider_enum', () => {
    expect(enumNameFor(AssistOrgConfig, 'provider')).toBe('assist_provider_enum');
  });

  it('AssistPlatformConfig.provider pins enumName assist_provider_enum', () => {
    expect(enumNameFor(AssistPlatformConfig, 'provider')).toBe('assist_provider_enum');
  });
});
