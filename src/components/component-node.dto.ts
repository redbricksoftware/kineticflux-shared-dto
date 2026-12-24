import type { FlowNodeData } from '../runs/flow.entity.js';
import { VERTEX_SAMPLE_OUTPUTS_KEY } from './component-sample.dto.js';

/** xyflow `node.type` discriminator for component-era vertices. */
export const COMPONENT_NODE_TYPE = 'component' as const;

/**
 * Keys on `node.data` that belong to the step and not to an input of its component. Updating the
 * component must keep them, and the check for unknown inputs must skip them. A name that the live
 * manifest has as an input is an input all the same (the Data Mapper has one called `config`).
 * Not the list for templates: that is RESERVED_NODE_DATA_KEYS, which leaves the samples out on purpose.
 */
export const STEP_DATA_KEYS: ReadonlySet<string> = new Set(['componentId', 'componentVersion', 'errorPolicy', 'config', VERTEX_SAMPLE_OUTPUTS_KEY]);

/**
 * Shape of `node.data` for an xyflow component vertex.
 *
 * Spec: docs/superpowers/specs/2026-05-15-component-lifecycle-versioning-and-update-modal-design.md §3.4
 */
export interface ComponentNodeData extends FlowNodeData {
  componentId: string;
  /**
   * Manifest version this vertex was authored or last upgraded against.
   * Optional for back-compat with legacy rows; absent on read is treated
   * as 1. Newly-written vertices must stamp the field.
   */
  componentVersion?: number;
  /** Optional per-vertex error policy (retry + continue-on-error). */
  errorPolicy?: VertexErrorPolicyDTO;
}

/**
 * Per-vertex error policy, stored on `node.data.errorPolicy`. All fields are
 * author-optional; the ENGINE is the enforcement point (parse + clamp in
 * runner/src/engine/error-policy.ts — maxTries 2-5 default 3, waitBetweenTriesMs
 * 0-5000 default 1000, onError default 'stop'). svc validates structure at save
 * time but does NOT clamp, so a hand-crafted out-of-range value degrades to the
 * clamped value at run time rather than failing the save.
 *
 * `onError: 'continue'` = the vertex becomes FAILED_HANDLED on failure even
 * with no error edge wired: the run does not halt, its DATA-edge dependents are
 * SKIPPED (upstream-failed), any wired ERROR-edge consumer still receives the
 * packaged RunError. There is no n8n-style 'continueRegularOutput' mode — typed
 * output ports make "re-emit something on the main output" unsound here; the
 * deliberate deviation is documented in the P0 findings (Axis (b)).
 */
export interface VertexErrorPolicyDTO {
  retryOnFail?: boolean;
  maxTries?: number;
  waitBetweenTriesMs?: number;
  onError?: 'stop' | 'continue';
}
