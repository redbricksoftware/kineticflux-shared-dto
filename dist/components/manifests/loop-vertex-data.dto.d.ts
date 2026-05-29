import type { FlowNodeData } from '../../runs/flow.entity.js';
/**
 * Typed sub-shape for the `data` field on a Loop vertex (componentId
 * `core.loop`). The editor writes these fields on palette drop; the svc
 * flow-save validator reads them; the runner reads them via the engine
 * Graph's vertex.config.
 *
 * `endVertexId` MUST point at the matching `core.loop-end` vertex's id.
 *
 * See: meta/docs/superpowers/specs/2026-05-08-loop-component-design.md §6
 */
export interface LoopVertexData extends FlowNodeData {
    endVertexId: string;
    itemsPath?: string;
    concurrency?: number;
    errorMode?: 'fail-fast' | 'continue';
}
/**
 * Typed sub-shape for the `data` field on a LoopEnd vertex (componentId
 * `core.loop-end`).
 *
 * `loopId` MUST point back at the matching `core.loop` vertex's id.
 *
 * See: meta/docs/superpowers/specs/2026-05-08-loop-component-design.md §6
 */
export interface LoopEndVertexData extends FlowNodeData {
    loopId: string;
}
