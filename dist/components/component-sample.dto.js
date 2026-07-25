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
export var SamplePolicyENUM;
(function (SamplePolicyENUM) {
    /** Default — users may add/override vertex samples. */
    SamplePolicyENUM["USER_ALLOWED"] = "USER_ALLOWED";
    /** Only component-shipped samples apply; the samples tab is read-only. */
    SamplePolicyENUM["SYSTEM_ONLY"] = "SYSTEM_ONLY";
})(SamplePolicyENUM || (SamplePolicyENUM = {}));
/** Provenance of a per-vertex sample stored in the flow graph. */
export var VertexSampleSourceENUM;
(function (VertexSampleSourceENUM) {
    VertexSampleSourceENUM["USER_PASTED"] = "USER_PASTED";
    VertexSampleSourceENUM["CAPTURED_RUN"] = "CAPTURED_RUN";
})(VertexSampleSourceENUM || (VertexSampleSourceENUM = {}));
/**
 * Provenance of a RESOLVED sample — the vertex sources plus SYSTEM for a
 * manifest-shipped sample. Deliberately a distinct enum: `effectiveSamples()`
 * merges both origins into one list and TypeScript will not widen a
 * `VertexSampleSourceENUM` member into another enum without an explicit map.
 */
export var EffectiveSampleSourceENUM;
(function (EffectiveSampleSourceENUM) {
    EffectiveSampleSourceENUM["SYSTEM"] = "SYSTEM";
    EffectiveSampleSourceENUM["USER_PASTED"] = "USER_PASTED";
    EffectiveSampleSourceENUM["CAPTURED_RUN"] = "CAPTURED_RUN";
})(EffectiveSampleSourceENUM || (EffectiveSampleSourceENUM = {}));
/**
 * Reserved `node.data` key holding `VertexOutputSampleDTO[]`.
 *
 * Reserved-key convention: double-underscore prefix. Web input renderers skip
 * keys absent from `inputDefinitions`, and svc's FlowGraphValidator exempts
 * this key from its UNKNOWN_INPUT check (see flowGraph.validator.ts).
 */
export const VERTEX_SAMPLE_OUTPUTS_KEY = '__sampleOutputs';
/** Max vertex samples per node. Enforced in the editor AND by IsBoundedFlowGraph. */
export const MAX_VERTEX_SAMPLES = 10;
/**
 * Max serialized bytes for ONE vertex sample. 10 × 16 KB = 160 KB, comfortably
 * under GRAPH_PAYLOAD_MAX_NODE_DATA_BYTES (256 KB), leaving room for real config.
 */
export const MAX_VERTEX_SAMPLE_BYTES = 16 * 1024;
