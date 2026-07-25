/**
 * Sample-output contracts — the authoring-aid layer that gives downstream
 * mapping and Assist a concrete shape for outputs whose schema is `unknown`
 * at the payload level (webhook `body`, ADP `output_data`).
 *
 * Samples are NEVER used for runtime validation (spec §2 D6). This module is
 * intentionally dependency-free so the browser bundle can import it directly.
 *
 * Spec: docs/superpowers/specs/2026-07-25-component-settings-icon-and-sample-data-design.md §3
 */
/** Whether users may attach their own samples to a vertex of this component. */
export declare enum SamplePolicyENUM {
    /** Default — users may add/override vertex samples. */
    USER_ALLOWED = "USER_ALLOWED",
    /** Only component-shipped samples apply; the samples tab is read-only. */
    SYSTEM_ONLY = "SYSTEM_ONLY"
}
/** Provenance of a per-vertex sample stored in the flow graph. */
export declare enum VertexSampleSourceENUM {
    USER_PASTED = "USER_PASTED",
    CAPTURED_RUN = "CAPTURED_RUN"
}
/**
 * Provenance of a RESOLVED sample — the vertex sources plus SYSTEM for a
 * manifest-shipped sample. Deliberately a distinct enum: `effectiveSamples()`
 * merges both origins into one list and TypeScript will not widen a
 * `VertexSampleSourceENUM` member into another enum without an explicit map.
 */
export declare enum EffectiveSampleSourceENUM {
    SYSTEM = "SYSTEM",
    USER_PASTED = "USER_PASTED",
    CAPTURED_RUN = "CAPTURED_RUN"
}
/** A sample payload shipped with the component manifest. */
export interface ComponentOutputSampleDTO {
    /** Short human label, e.g. 'New Hire'. */
    label: string;
    description?: string;
    /** Which output this samples. Undefined ⇒ the component's primary (first) output. */
    outputName?: string;
    /** The sample payload as the output emits it. */
    data: unknown;
}
/** A sample payload attached to one vertex, stored at `node.data.__sampleOutputs`. */
export interface VertexOutputSampleDTO {
    label: string;
    outputName?: string;
    data: unknown;
    source: VertexSampleSourceENUM;
    /** CAPTURED_RUN only — the flowRunId the payload came from. */
    capturedFromRunId?: string;
    /** CAPTURED_RUN only — ISO 8601. */
    capturedAt?: string;
}
/**
 * A sample after component/vertex resolution (see `effectiveSamples`).
 *
 * READ-ONLY. `effectiveSamples` builds a fresh wrapper object but passes
 * `data` through BY REFERENCE — for a SYSTEM-sourced sample that reference is
 * the component manifest's literal, which in svc is a process-wide static
 * shared across every request and every org. Mutating `data` (or anything
 * under it) would corrupt the manifest for the whole process. Clone before
 * editing; the samples editor writes a new `VertexOutputSampleDTO` instead.
 */
export interface EffectiveSample {
    label: string;
    description?: string;
    outputName?: string;
    /** Shared reference — never mutate. See the interface doc. */
    data: unknown;
    source: EffectiveSampleSourceENUM;
    capturedFromRunId?: string;
    capturedAt?: string;
}
/**
 * Structural view of the manifest fields the sample resolver needs. Any
 * `ComponentManifestDTO` satisfies it; keeping the resolver on this narrow
 * type is what lets the util stay dependency-free.
 */
export interface SampleCapableManifest {
    sampleOutputs?: ReadonlyArray<ComponentOutputSampleDTO>;
    samplePolicy?: SamplePolicyENUM;
}
/**
 * Reserved `node.data` key holding `VertexOutputSampleDTO[]`.
 *
 * Reserved-key convention: double-underscore prefix. Web input renderers skip
 * keys absent from `inputDefinitions`, and svc's FlowGraphValidator exempts
 * this key from its UNKNOWN_INPUT check (see flowGraph.validator.ts).
 */
export declare const VERTEX_SAMPLE_OUTPUTS_KEY = "__sampleOutputs";
/** Max vertex samples per node. Enforced in the editor AND by IsBoundedFlowGraph. */
export declare const MAX_VERTEX_SAMPLES = 10;
/**
 * Max serialized bytes for ONE vertex sample. 10 × 16 KB = 160 KB, comfortably
 * under GRAPH_PAYLOAD_MAX_NODE_DATA_BYTES (256 KB), leaving room for real config.
 */
export declare const MAX_VERTEX_SAMPLE_BYTES: number;
