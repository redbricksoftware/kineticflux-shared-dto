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
import { type EffectiveSample, type SampleCapableManifest, type VertexOutputSampleDTO } from '../../components/component-sample.dto.js';
import { type JsonShapeNode } from './sampleShape.js';
/**
 * Lenient read for display paths: returns only the well-formed entries and
 * silently drops the rest. Use `validateVertexSamples` on write paths, where
 * the caller must be told exactly what is wrong.
 */
export declare function readVertexSamples(nodeData: Record<string, unknown> | undefined): VertexOutputSampleDTO[];
export type VertexSampleValidation = {
    ok: true;
    samples: VertexOutputSampleDTO[];
} | {
    ok: false;
    code: 'NOT_ARRAY' | 'TOO_MANY' | 'MALFORMED' | 'SAMPLE_TOO_LARGE';
    index?: number;
    bytes?: number;
};
/** Strict validation for write paths (samples tab, Assist set_field_value). */
export declare function validateVertexSamples(value: unknown): VertexSampleValidation;
/**
 * The one resolution rule (spec §3.4). Shared by web and svc — do not fork it.
 *
 * The returned wrappers are fresh, but each `data` is the caller's own object
 * BY REFERENCE (for SYSTEM samples, the manifest's process-wide static). The
 * result is READ-ONLY — see `EffectiveSample`.
 */
export declare function effectiveSamples(nodeData: Record<string, unknown> | undefined, manifest: SampleCapableManifest | undefined): EffectiveSample[];
/**
 * A sample with no explicit `outputName` belongs to the component's primary
 * output — the FIRST declared output. (svc appends the synthetic `__error__`
 * port at the END of ACTION manifests, so index 0 is always the real one.)
 */
export declare function primarySampleOutputName(outputs: ReadonlyArray<{
    name: string;
}> | undefined): string | undefined;
/**
 * Group samples by output handle name and merge each group into one superset
 * shape. Keyed by output name because the template grammar's first path
 * segment is the handle name (`{{nodeId.output_data.worker…}}`).
 */
export declare function mergedShapesByOutput(samples: ReadonlyArray<EffectiveSample>, defaultOutputName: string | undefined): Record<string, JsonShapeNode>;
