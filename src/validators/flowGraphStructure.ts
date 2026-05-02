import type { NodeTypeDef, NodeFieldDef, FieldKind } from '../nodes/types';
import type { FlowGraph } from '../runs/flow.entity';
import type { ValidationError } from './types';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function expectedDescription(field: FieldKind): string {
  switch (field.kind) {
    case 'text': return 'text';
    case 'number': return 'number';
    case 'boolean': return 'boolean';
    case 'json': return 'json';
    case 'enum': return `enum:${field.values.join('|')}`;
    case 'secret': return 'secret:uuid';
  }
}

function valueMatchesField(value: unknown, field: FieldKind): boolean {
  switch (field.kind) {
    case 'text': return typeof value === 'string';
    case 'number': return typeof value === 'number' && Number.isFinite(value);
    case 'boolean': return typeof value === 'boolean';
    case 'json': return value !== undefined;
    case 'enum': return typeof value === 'string' && field.values.includes(value);
    case 'secret': return typeof value === 'string' && UUID_RE.test(value);
  }
}

function validateNode(
  node: FlowGraph['nodes'][number],
  def: NodeTypeDef,
): ValidationError[] {
  const errors: ValidationError[] = [];
  const data = (node.data ?? {}) as Record<string, unknown>;
  const declared = new Map<string, NodeFieldDef>(def.fields.map(f => [f.name, f]));

  for (const fieldDef of def.fields) {
    const present = Object.prototype.hasOwnProperty.call(data, fieldDef.name);
    if (!present) {
      if (fieldDef.required) {
        errors.push({ code: 'MISSING_REQUIRED_FIELD', nodeId: node.id, fieldName: fieldDef.name });
      }
      continue;
    }
    if (!valueMatchesField(data[fieldDef.name], fieldDef.field)) {
      errors.push({
        code: 'INVALID_FIELD_VALUE',
        nodeId: node.id,
        fieldName: fieldDef.name,
        expected: expectedDescription(fieldDef.field),
      });
    }
  }

  for (const key of Object.keys(data)) {
    if (!declared.has(key)) {
      errors.push({ code: 'UNKNOWN_FIELD', nodeId: node.id, fieldName: key });
    }
  }

  return errors;
}

export function validateFlowGraphStructure(
  graph: FlowGraph,
  registry: Readonly<Record<string, NodeTypeDef>>,
): ValidationError[] {
  const errors: ValidationError[] = [];
  const nodeIds = new Set<string>();

  for (const node of graph.nodes) {
    if (nodeIds.has(node.id)) {
      errors.push({ code: 'DUPLICATE_NODE_ID', nodeId: node.id });
      continue;
    }
    nodeIds.add(node.id);

    const typeId = node.type;
    if (!typeId || !registry[typeId]) {
      errors.push({ code: 'UNKNOWN_NODE_TYPE', nodeId: node.id, typeId: typeId ?? '' });
      continue;
    }
    errors.push(...validateNode(node, registry[typeId]));
  }

  const edgeIds = new Set<string>();
  for (const edge of graph.edges) {
    if (edgeIds.has(edge.id)) {
      errors.push({ code: 'DUPLICATE_EDGE_ID', edgeId: edge.id });
      continue;
    }
    edgeIds.add(edge.id);
    if (!nodeIds.has(edge.source)) {
      errors.push({ code: 'EDGE_DANGLING_SOURCE', edgeId: edge.id, nodeId: edge.source });
    }
    if (!nodeIds.has(edge.target)) {
      errors.push({ code: 'EDGE_DANGLING_TARGET', edgeId: edge.id, nodeId: edge.target });
    }
  }

  return errors;
}
