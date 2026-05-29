import type { FlowNodeData } from '../runs/flow.entity.js';
/** xyflow `node.type` discriminator for component-era vertices. */
export declare const COMPONENT_NODE_TYPE: "component";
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
}
