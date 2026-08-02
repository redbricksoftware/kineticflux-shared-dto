import { getMetadataArgsStorage } from 'typeorm';
import { FlowSecretBinding } from '../../src/secrets/flowSecretBinding.entity.js';

/**
 * DTO-ARCH-002 — the schema root of the HIGH SVC-BUG-289. These assertions pin
 * the version-scoped identity so a future edit cannot silently collapse the
 * published and draft graphs back into one per-flow namespace (which is what
 * let a draft edit delete the published version's binding — and with it the
 * ON DELETE RESTRICT delete-protection for a secret a running flow still used).
 */
describe('FlowSecretBinding entity — version-scoped identity', () => {
  it('maps to the flow_secret_bindings table', () => {
    const table = getMetadataArgsStorage().tables.find((t) => t.target === FlowSecretBinding);
    expect(table?.name).toBe('flow_secret_bindings');
  });

  it('declares a non-nullable flowVersionId column', () => {
    const col = getMetadataArgsStorage().columns.find((c) => c.target === FlowSecretBinding && c.propertyName === 'flowVersionId');
    expect(col).toBeDefined();
    expect(col?.options.type).toBe('uuid');
    // nullable is either explicitly false or absent (TypeORM default = NOT NULL)
    expect(col?.options.nullable ?? false).toBe(false);
  });

  it('keys uniqueness on (flowId, flowVersionId, nodeId, fieldPath)', () => {
    const uq = getMetadataArgsStorage().uniques.find((u) => u.target === FlowSecretBinding);
    expect(uq?.name).toBe('UQ_flow_secret_bindings_flow_version_node_field');
    expect(uq?.columns).toEqual(['flowId', 'flowVersionId', 'nodeId', 'fieldPath']);
  });

  it('indexes flowVersionId on its own (the FK has no prefix in the flowId-first unique key)', () => {
    const idx = getMetadataArgsStorage().indices.filter((i) => i.target === FlowSecretBinding);
    const byVersion = idx.find((i) => i.name === 'IX_flow_secret_bindings_flowVersion');
    expect(byVersion?.columns).toEqual(['flowVersionId']);
  });

  it('cascades the binding when its FlowVersion goes away, and RESTRICTs the secret it protects', () => {
    const rels = getMetadataArgsStorage().relations.filter((r) => r.target === FlowSecretBinding);
    expect(rels.find((r) => r.propertyName === 'flowVersion')?.options.onDelete).toBe('CASCADE');
    // The delete-protection this table exists for — asserted here so a schema
    // edit that drops it fails in-bundle rather than in a prod secret delete.
    expect(rels.find((r) => r.propertyName === 'secretRef')?.options.onDelete).toBe('RESTRICT');
  });
});
