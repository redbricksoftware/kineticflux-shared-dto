import { EdgeKindENUM } from '../shared/enums/edgeKind.enum';
import { NodeTypeENUM } from '../shared/enums/nodeType.enum';
import { FlowDependencyEdge } from './flowDependencyEdge.entity';
export declare class GraphNodeDTO {
    id: string;
    type: NodeTypeENUM;
    name: string | null;
}
export declare class EdgesWithNamesDTO {
    edges: FlowDependencyEdge[];
    nodeNames: Record<string, string | null>;
}
export declare class GraphEdgeDTO {
    id: string;
    source: string;
    target: string;
    kind: EdgeKindENUM;
}
export declare class AtlasPageDTO {
    nodes: GraphNodeDTO[];
    edges: GraphEdgeDTO[];
    nextCursor: string | null;
}
export declare class ReconcileResultDTO {
    flowsScanned: number;
    edgesAdded: number;
    edgesRemoved: number;
    driftDetected: boolean;
}
export declare class DependentFlowDTO {
    flowId: string;
    vertexId: string;
    componentName: string;
    inputName: string;
}
