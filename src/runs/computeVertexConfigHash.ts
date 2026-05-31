import { createHash } from 'node:crypto';

const UI_ONLY_FIELDS = new Set(['position', 'selected', 'width', 'height', 'dragging', 'positionAbsolute']);

interface VertexInput {
  componentId: string;
  manifestVersion: string;
  data: Record<string, unknown>;
}

interface IncomingEdge {
  fromVertexId: string;
  fromOutputName: string;
  toInputName: string;
}

/**
 * Stable, locally-scoped hash for a vertex's configuration. Used by the
 * partial-run reuse cache to decide whether a vertex's prior output is
 * still semantically valid.
 *
 * Hash inputs:
 * - componentId
 * - manifestVersion
 * - vertex.data with UI-only fields stripped, deeply key-sorted
 * - incoming edges sorted by (toInputName, fromVertexId, fromOutputName)
 *
 * Local hash only — transitive invalidation (an upstream config change
 * forcing this vertex to re-execute) is computed at lookup time by the
 * caller, not by recursive hashing.
 *
 * Pure. No IO. Identical input → identical output across processes.
 */
export function computeVertexConfigHash(vertex: VertexInput, incomingEdges: readonly IncomingEdge[]): string {
  const cleanData = stripUiFields(vertex.data);
  const sortedEdges = [...incomingEdges].sort((a, b) => {
    if (a.toInputName !== b.toInputName) return a.toInputName.localeCompare(b.toInputName);
    if (a.fromVertexId !== b.fromVertexId) return a.fromVertexId.localeCompare(b.fromVertexId);
    return a.fromOutputName.localeCompare(b.fromOutputName);
  });
  const payload = stableStringify({
    componentId: vertex.componentId,
    manifestVersion: vertex.manifestVersion,
    data: cleanData,
    incomingEdges: sortedEdges,
  });
  return createHash('sha256').update(payload).digest('hex');
}

function stripUiFields(data: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const k of Object.keys(data)) {
    if (UI_ONLY_FIELDS.has(k)) continue;
    out[k] = data[k];
  }
  return out;
}

function stableStringify(value: unknown): string {
  if (value === null || typeof value !== 'object') return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map(stableStringify).join(',')}]`;
  const keys = Object.keys(value as Record<string, unknown>).sort();
  return `{${keys.map((k) => `${JSON.stringify(k)}:${stableStringify((value as Record<string, unknown>)[k])}`).join(',')}}`;
}
