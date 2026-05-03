import type { NodeTypeDef } from '../nodes/types';
import type { FlowGraph } from '../runs/flow.entity';
import type { SecretRefRow, ValidationError } from './types';

function collectSecretRefs(
  graph: FlowGraph,
  registry: Readonly<Record<string, NodeTypeDef>>,
): { nodeId: string; fieldName: string; secretRefId: string }[] {
  const refs: { nodeId: string; fieldName: string; secretRefId: string }[] = [];
  for (const node of graph.nodes) {
    const def = node.type ? registry[node.type] : undefined;
    if (!def) continue;
    const data = (node.data ?? {}) as Record<string, unknown>;
    for (const field of def.fields) {
      if (field.field.kind !== 'secret') continue;
      const value = data[field.name];
      if (typeof value !== 'string') continue;
      refs.push({ nodeId: node.id, fieldName: field.name, secretRefId: value });
    }
  }
  return refs;
}

export function validateSecretRefBindings(
  graph: FlowGraph,
  registry: Readonly<Record<string, NodeTypeDef>>,
  fetched: readonly SecretRefRow[],
  expectedOrgId: string,
): ValidationError[] {
  const lookup = new Map(fetched.map(r => [r.secretRefId, r]));
  const errors: ValidationError[] = [];

  for (const ref of collectSecretRefs(graph, registry)) {
    const row = lookup.get(ref.secretRefId);
    if (!row) {
      errors.push({ code: 'SECRET_REF_NOT_FOUND', ...ref });
      continue;
    }
    if (row.organizationId !== expectedOrgId) {
      errors.push({ code: 'SECRET_REF_WRONG_ORG', ...ref });
      continue;
    }
    if (!row.isActive) {
      errors.push({ code: 'SECRET_REF_INACTIVE', ...ref });
    }
  }

  return errors;
}

export { collectSecretRefs };
