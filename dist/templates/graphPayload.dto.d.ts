import type { FlowEdge, FlowNode } from '../runs/flow.entity.js';
export declare const GRAPH_PAYLOAD_MAX_NODES = 500;
export declare const GRAPH_PAYLOAD_MAX_EDGES = 1000;
export declare class GraphPayloadDTO {
    nodes: FlowNode[];
    edges: FlowEdge[];
}
