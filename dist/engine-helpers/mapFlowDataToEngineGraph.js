import { COMPONENT_NODE_TYPE } from '../components/component-node.dto.js';
import { FlowEdgeKindENUM } from '../shared/enums/flowEdgeKind.enum.js';
import { EngineError, EngineErrorCodeENUM } from './errors.js';
const FLOW_EDGE_KINDS = new Set(Object.values(FlowEdgeKindENUM));
/**
 * Validate a raw `edge.data.kind` against the FlowEdgeKindENUM value set.
 *
 * svc validates edges at save time, so real flows always carry a valid kind (or
 * none — a missing kind is a plain DATA edge). But an unchecked
 * `as FlowEdgeKindENUM` would let a corrupt/hand-crafted Flow.data with an
 * out-of-enum kind string be treated as a non-ERROR (DATA-ish) edge by
 * downstream `e.kind === FlowEdgeKindENUM.ERROR` comparisons, silently
 * mis-routing error-edge fan-out. Throw loudly on a non-empty out-of-enum value
 * (mirroring the null-handle guard); pass through `undefined` for a missing
 * kind (DATA semantics). (runner-42-F2)
 */
function validateEdgeKind(raw, source, target) {
    if (raw === undefined || raw === null)
        return undefined;
    if (typeof raw === 'string' && FLOW_EDGE_KINDS.has(raw)) {
        return raw;
    }
    throw new EngineError(EngineErrorCodeENUM.ENGINE_INVALID_GRAPH, `Edge ${source}→${target} has an invalid kind ${JSON.stringify(raw)}. ` +
        `Expected one of: ${[...FLOW_EDGE_KINDS].join(', ')}.`);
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
export function mapFlowDataToEngineGraph(flow) {
    const vertices = flow.nodes.map(mapNode);
    const edges = flow.edges.map((e) => {
        const fromOutput = String(e.sourceHandle ?? '');
        const toInput = String(e.targetHandle ?? '');
        // Defensive: svc validates edges at save time, so real edges always carry
        // explicit handle names. But if a null/empty handle slips through, wiring
        // to the empty-string port causes a silent mis-wire rather than a clear
        // failure. Fail loudly here so the operator sees the root cause. [RE-7]
        if (!fromOutput || !toInput) {
            throw new EngineError(EngineErrorCodeENUM.ENGINE_INVALID_GRAPH, `Edge ${e.source}→${e.target} has a null/empty handle ` +
                `(sourceHandle=${String(e.sourceHandle)}, targetHandle=${String(e.targetHandle)}). ` +
                'All edges must carry explicit port names.');
        }
        return {
            fromVertexId: e.source,
            fromOutput,
            toVertexId: e.target,
            toInput,
            kind: validateEdgeKind(e.data?.kind, e.source, e.target),
        };
    });
    return { vertices, edges };
}
function mapNode(node) {
    if (node.type !== COMPONENT_NODE_TYPE) {
        throw new EngineError(EngineErrorCodeENUM.ENGINE_INVALID_GRAPH, `Cannot map non-component node type: '${String(node.type)}'. Spec C.5 retired all legacy node types.`);
    }
    const data = (node.data ?? {});
    const { componentId, ...rest } = data;
    return {
        id: node.id,
        componentType: componentId,
        config: rest,
    };
}
