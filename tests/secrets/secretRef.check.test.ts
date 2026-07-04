import 'reflect-metadata';
import { getMetadataArgsStorage } from 'typeorm';
import { SecretRef } from '../../src/secrets/secretRef.entity.js';

// We assert the @Check metadata is present on the SecretRef entity. shared-dto
// is a DTO/entity package with no DB-backed test harness, so the *runtime*
// enforcement (a PHASE2 row with NULL wrappedDek/kekVersion being rejected by
// Postgres) is validated downstream by Lane S's migration rehearsal. Here we
// only guarantee the entity declares the constraint TypeORM will emit.
describe('SecretRef @Check constraints', () => {
  const checks = getMetadataArgsStorage().checks.filter(
    (c) => c.target === SecretRef,
  );
  const byName = (name: string) => checks.find((c) => c.name === name);
  const expressionOf = (name: string): string => {
    const check = byName(name);
    return typeof check?.expression === 'string' ? check.expression : '';
  };

  it('declares exactly two check constraints on SecretRef', () => {
    expect(checks.length).toBe(2);
  });

  it('guards PHASE2 against NULL envelope columns', () => {
    expect(byName('CK_secret_refs_phase2_envelope')).toBeDefined();
    const expression = expressionOf('CK_secret_refs_phase2_envelope');
    expect(expression).toContain('PHASE2');
    expect(expression).toContain('"wrappedDek" IS NOT NULL');
    expect(expression).toContain('"kekVersion" IS NOT NULL');
  });

  it('restricts a pending KV destroy marker to PHASE2 rows', () => {
    expect(byName('CK_secret_refs_pending_destroy_phase2')).toBeDefined();
    const expression = expressionOf('CK_secret_refs_pending_destroy_phase2');
    expect(expression).toContain('"pendingKvDestroyVersion" IS NULL');
    expect(expression).toContain('PHASE2');
  });
});
