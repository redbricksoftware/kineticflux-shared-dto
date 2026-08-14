import type { FlowEdge, FlowNode } from '../runs/flow.entity.js';
export declare const GRAPH_PAYLOAD_MAX_NODES = 500;
export declare const GRAPH_PAYLOAD_MAX_EDGES = 1000;
/**
 * Whole-graph serialized-JSON ceiling, shared by every graph-bearing DTO
 * (flow `data`, template `graph`). Aligned to svc's GLOBAL_JSON_BODY_LIMIT
 * ('1mb'): those routes are NOT in WEBHOOK_INGRESS_PREFIXES, so a >1 MB body
 * 413s at the express parser BEFORE class-validator runs — any higher value
 * here is dead and would only advertise a ceiling that can never be honored.
 * Single source of truth so flow and template caps stay in lockstep; lives in
 * this shared leaf (imported as a value by both flow.entity and template.entity)
 * to avoid a runtime import cycle. flow.entity re-exports it for back-compat.
 */
export declare const GRAPH_PAYLOAD_MAX_JSON_BYTES: number;
export declare class GraphPayloadDTO {
    nodes: FlowNode[];
    edges: FlowEdge[];
}
