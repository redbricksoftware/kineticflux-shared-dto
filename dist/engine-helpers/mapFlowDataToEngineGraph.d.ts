import type { GraphData } from './graphTypes.js';
export type EngineGraph = GraphData;
/**
 * Minimal structural view of a ReactFlow node as consumed by the engine.
 *
 * The canonical `FlowGraph` type in shared-dto is
 * `ReactFlowJsonObject<FlowNode, FlowEdge>` from `@xyflow/react`, but
 * `@xyflow/react` is a frontend-only dependency that the headless engine must
 * not import. We declare only the fields the mapper reads — the runtime shape
 * is structurally compatible with the xyflow `Node`/`Edge` types web persists.
 */
export interface FlowGraphNodeInput {
    id: string;
    type?: string;
    data?: Record<string, unknown>;
}
/** Minimal structural view of a ReactFlow edge as consumed by the engine. */
export interface FlowGraphEdgeInput {
    source: string;
    sourceHandle?: string | null;
    target: string;
    targetHandle?: string | null;
    data?: Record<string, unknown>;
}
/** Minimal structural view of `Flow.data` as consumed by the engine mapper. */
export interface FlowGraphInput {
    nodes: FlowGraphNodeInput[];
    edges: FlowGraphEdgeInput[];
}
/**
 * Translate a `Flow.data` (ReactFlow `{nodes, edges, viewport}`) into the
 * engine-internal `GraphData` (`{vertices, edges}` with engine vocabulary).
 *
 * Component-era only (Spec C.5 retired all legacy node types). Throws on
 * non-component node types.
 *
 * Field renames:
 * - `node.data.componentId` → `vertex.componentType`
 * - `node.data` (minus componentId) → `vertex.config`
 * - `edge.source/target` → `edge.fromVertexId/toVertexId`
 * - `edge.sourceHandle/targetHandle` → `edge.fromOutput/toInput`
 */
export declare function mapFlowDataToEngineGraph(flow: FlowGraphInput): GraphData;
