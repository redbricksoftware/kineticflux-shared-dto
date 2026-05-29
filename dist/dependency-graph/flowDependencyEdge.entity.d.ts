import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { EdgeKindENUM } from '../shared/enums/edgeKind.enum.js';
import { NodeTypeENUM } from '../shared/enums/nodeType.enum.js';
export interface FlowDependencyEdgeSourceLocation {
    vertexId: string;
    inputName: string;
    componentName: string;
    componentVersion: number;
}
export declare class FlowDependencyEdge {
    flowDependencyEdgeId: string;
    organizationId: string;
    organization: Relation<Organization>;
    sourceType: NodeTypeENUM;
    sourceId: string;
    sourceFlowVersionId: string;
    targetType: NodeTypeENUM;
    targetId: string;
    edgeKind: EdgeKindENUM;
    sourceVertexId: string | null;
    sourceLocation: FlowDependencyEdgeSourceLocation;
    computedAt: Date;
}
