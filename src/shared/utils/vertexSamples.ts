/**
 * Vertex-sample reading, validation, and the single effective-sample
 * resolution rule shared by web and svc.
 *
 *   effectiveSamples(vertex, manifest):
 *     SYSTEM_ONLY  → manifest.sampleOutputs ?? []
 *     otherwise    → non-empty vertex samples ?? manifest.sampleOutputs ?? []
 *
 * Spec: docs/superpowers/specs/2026-07-25-component-settings-icon-and-sample-data-design.md §3.4
 */
import {
  EffectiveSampleSourceENUM,
  MAX_VERTEX_SAMPLES,
  MAX_VERTEX_SAMPLE_BYTES,
  SamplePolicyENUM,
  VERTEX_SAMPLE_OUTPUTS_KEY,
  VertexSampleSourceENUM,
  type EffectiveSample,
  type SampleCapableManifest,
  type VertexOutputSampleDTO,
} from '../../components/component-sample.dto.js';
import { inferJsonShape, mergeJsonShapes, type JsonShapeNode } from './sampleShape.js';

function isVertexSample(entry: unknown): entry is VertexOutputSampleDTO {
  if (entry === null || typeof entry !== 'object' || Array.isArray(entry)) return false;
  const e = entry as Record<string, unknown>;
  if (typeof e.label !== 'string' || e.label.length === 0) return false;
  if (typeof e.source !== 'string') return false;
  if (!(Object.values(VertexSampleSourceENUM) as string[]).includes(e.source)) return false;
  if (e.outputName !== undefined && typeof e.outputName !== 'string') return false;
  if (e.capturedFromRunId !== undefined && typeof e.capturedFromRunId !== 'string') return false;
  if (e.capturedAt !== undefined && typeof e.capturedAt !== 'string') return false;
  return true;
}

/** Byte size of one serialized sample; Infinity when it cannot be serialized. */
function sampleBytes(entry: unknown): number {
  try {
    const json = JSON.stringify(entry);
    if (typeof json !== 'string') return Number.POSITIVE_INFINITY;
    // Buffer is available in Node; in the browser fall back to TextEncoder.
    return typeof Buffer !== 'undefined'
      ? Buffer.byteLength(json, 'utf8')
      : new TextEncoder().encode(json).length;
  } catch {
    return Number.POSITIVE_INFINITY;
  }
}

/**
 * Lenient read for display paths: returns only the well-formed entries and
 * silently drops the rest. Use `validateVertexSamples` on write paths, where
 * the caller must be told exactly what is wrong.
 */
export function readVertexSamples(nodeData: Record<string, unknown> | undefined): VertexOutputSampleDTO[] {
  const raw = nodeData?.[VERTEX_SAMPLE_OUTPUTS_KEY];
  if (!Array.isArray(raw)) return [];
  return raw.filter(isVertexSample).slice(0, MAX_VERTEX_SAMPLES);
}

export type VertexSampleValidation =
  | { ok: true; samples: VertexOutputSampleDTO[] }
  | { ok: false; code: 'NOT_ARRAY' | 'TOO_MANY' | 'MALFORMED' | 'SAMPLE_TOO_LARGE'; index?: number; bytes?: number };

/** Strict validation for write paths (samples tab, Assist set_field_value). */
export function validateVertexSamples(value: unknown): VertexSampleValidation {
  if (!Array.isArray(value)) return { ok: false, code: 'NOT_ARRAY' };
  if (value.length > MAX_VERTEX_SAMPLES) return { ok: false, code: 'TOO_MANY' };
  for (let i = 0; i < value.length; i++) {
    const entry = value[i];
    if (!isVertexSample(entry)) return { ok: false, code: 'MALFORMED', index: i };
    const bytes = sampleBytes(entry);
    if (bytes > MAX_VERTEX_SAMPLE_BYTES) return { ok: false, code: 'SAMPLE_TOO_LARGE', index: i, bytes };
  }
  return { ok: true, samples: value as VertexOutputSampleDTO[] };
}

function toEffectiveSource(source: VertexSampleSourceENUM): EffectiveSampleSourceENUM {
  return source === VertexSampleSourceENUM.CAPTURED_RUN
    ? EffectiveSampleSourceENUM.CAPTURED_RUN
    : EffectiveSampleSourceENUM.USER_PASTED;
}

/**
 * The one resolution rule (spec §3.4). Shared by web and svc — do not fork it.
 *
 * The returned wrappers are fresh, but each `data` is the caller's own object
 * BY REFERENCE (for SYSTEM samples, the manifest's process-wide static). The
 * result is READ-ONLY — see `EffectiveSample`.
 */
export function effectiveSamples(
  nodeData: Record<string, unknown> | undefined,
  manifest: SampleCapableManifest | undefined,
): EffectiveSample[] {
  const systemSamples: EffectiveSample[] = (manifest?.sampleOutputs ?? []).map((s) => ({
    label: s.label,
    ...(s.description !== undefined ? { description: s.description } : {}),
    ...(s.outputName !== undefined ? { outputName: s.outputName } : {}),
    data: s.data,
    source: EffectiveSampleSourceENUM.SYSTEM,
  }));

  if (manifest?.samplePolicy === SamplePolicyENUM.SYSTEM_ONLY) return systemSamples;

  const vertex = readVertexSamples(nodeData);
  if (vertex.length === 0) return systemSamples;

  return vertex.map((s) => ({
    label: s.label,
    ...(s.outputName !== undefined ? { outputName: s.outputName } : {}),
    data: s.data,
    source: toEffectiveSource(s.source),
    ...(s.capturedFromRunId !== undefined ? { capturedFromRunId: s.capturedFromRunId } : {}),
    ...(s.capturedAt !== undefined ? { capturedAt: s.capturedAt } : {}),
  }));
}

/**
 * A sample with no explicit `outputName` belongs to the component's primary
 * output — the FIRST declared output. (svc appends the synthetic `__error__`
 * port at the END of ACTION manifests, so index 0 is always the real one.)
 */
export function primarySampleOutputName(
  outputs: ReadonlyArray<{ name: string }> | undefined,
): string | undefined {
  return outputs?.[0]?.name;
}

/**
 * Group samples by output handle name and merge each group into one superset
 * shape. Keyed by output name because the template grammar's first path
 * segment is the handle name (`{{nodeId.output_data.worker…}}`).
 */
export function mergedShapesByOutput(
  samples: ReadonlyArray<EffectiveSample>,
  defaultOutputName: string | undefined,
): Record<string, JsonShapeNode> {
  const byOutput = new Map<string, JsonShapeNode[]>();
  for (const s of samples) {
    const name = s.outputName ?? defaultOutputName;
    if (name === undefined) continue;
    const list = byOutput.get(name) ?? [];
    list.push(inferJsonShape(s.data));
    byOutput.set(name, list);
  }
  // Null-prototype for the same reason the shape maps are (see sampleShape.ts):
  // `outputName` is user-controlled, so `__proto__` can reach this key slot.
  const out = Object.create(null) as Record<string, JsonShapeNode>;
  for (const [name, shapes] of byOutput) out[name] = mergeJsonShapes(shapes);
  return out;
}
