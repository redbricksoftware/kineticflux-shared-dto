import type { FlowEdgeKindENUM } from '../shared/enums/flowEdgeKind.enum.js';
export interface VertexData {
    id: string;
    componentType: string;
    config?: Record<string, unknown>;
}
export interface EdgeData {
    fromVertexId: string;
    fromOutput: string;
    toVertexId: string;
    toInput: string;
    kind?: FlowEdgeKindENUM | undefined;
}
export interface GraphData {
    vertices: VertexData[];
    edges: EdgeData[];
}
