import 'reflect-metadata';
import { getMetadataArgsStorage } from 'typeorm';
import { SecretRef } from '../../src/secrets/secretRef.entity.js';

// We assert the @Check metadata is present on the SecretRef entity. shared-dto
// is a DTO/entity package with no DB-backed test harness, so the *runtime*
// enforcement (a PHASE2 row with NULL wrappedDek/kekVersion being rejected by
// Postgres) is validated downstream by Lane S's migration rehearsal. Here we
// only guarantee the entity declares the constraint TypeORM will emit.
describe('SecretRef PHASE2 envelope @Check constraint', () => {
  const checks = getMetadataArgsStorage().checks.filter(
    (c) => c.target === SecretRef,
  );

  it('declares exactly one check constraint on SecretRef', () => {
    expect(checks.length).toBe(1);
  });

  it('names the constraint and guards PHASE2 against NULL envelope columns', () => {
    const check = checks[0];
    expect(check.name).toBe('CK_secret_refs_phase2_envelope');
    const expression =
      typeof check.expression === 'string' ? check.expression : '';
    expect(expression).toContain('PHASE2');
    expect(expression).toContain('"wrappedDek" IS NOT NULL');
    expect(expression).toContain('"kekVersion" IS NOT NULL');
  });
});
