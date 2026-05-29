var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty } from '@nestjs/swagger';
import { EdgeKindENUM } from '../shared/enums/edgeKind.enum.js';
import { NodeTypeENUM } from '../shared/enums/nodeType.enum.js';
import { FlowDependencyEdge } from './flowDependencyEdge.entity.js';
export class GraphNodeDTO {
    id;
    type;
    name;
}
__decorate([
    ApiProperty({ type: String }),
    __metadata("design:type", String)
], GraphNodeDTO.prototype, "id", void 0);
__decorate([
    ApiProperty({ enum: NodeTypeENUM, enumName: 'NodeTypeENUM' }),
    __metadata("design:type", String)
], GraphNodeDTO.prototype, "type", void 0);
__decorate([
    ApiProperty({ type: String, nullable: true, description: 'Display name resolved from the source entity table (Flow.name, ConnectorInstance.name, SecretRef.name). Null if the entity was deleted but edges still exist.' }),
    __metadata("design:type", Object)
], GraphNodeDTO.prototype, "name", void 0);
export class EdgesWithNamesDTO {
    edges;
    nodeNames;
}
__decorate([
    ApiProperty({ type: [FlowDependencyEdge] }),
    __metadata("design:type", Array)
], EdgesWithNamesDTO.prototype, "edges", void 0);
__decorate([
    ApiProperty({
        type: 'object',
        additionalProperties: { type: 'string', nullable: true },
        description: 'Map of node id → display name covering every distinct source/target id in `edges`. Null when the entity was deleted but edges still exist.',
    }),
    __metadata("design:type", Object)
], EdgesWithNamesDTO.prototype, "nodeNames", void 0);
export class GraphEdgeDTO {
    id;
    source;
    target;
    kind;
}
__decorate([
    ApiProperty({ type: String }),
    __metadata("design:type", String)
], GraphEdgeDTO.prototype, "id", void 0);
__decorate([
    ApiProperty({ type: String }),
    __metadata("design:type", String)
], GraphEdgeDTO.prototype, "source", void 0);
__decorate([
    ApiProperty({ type: String }),
    __metadata("design:type", String)
], GraphEdgeDTO.prototype, "target", void 0);
__decorate([
    ApiProperty({ enum: EdgeKindENUM, enumName: 'EdgeKindENUM' }),
    __metadata("design:type", String)
], GraphEdgeDTO.prototype, "kind", void 0);
export class AtlasPageDTO {
    nodes;
    edges;
    nextCursor;
}
__decorate([
    ApiProperty({ type: [GraphNodeDTO] }),
    __metadata("design:type", Array)
], AtlasPageDTO.prototype, "nodes", void 0);
__decorate([
    ApiProperty({ type: [GraphEdgeDTO] }),
    __metadata("design:type", Array)
], AtlasPageDTO.prototype, "edges", void 0);
__decorate([
    ApiProperty({ type: String, nullable: true }),
    __metadata("design:type", Object)
], AtlasPageDTO.prototype, "nextCursor", void 0);
export class ReconcileResultDTO {
    flowsScanned;
    edgesAdded;
    edgesRemoved;
    driftDetected;
}
__decorate([
    ApiProperty(),
    __metadata("design:type", Number)
], ReconcileResultDTO.prototype, "flowsScanned", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Number)
], ReconcileResultDTO.prototype, "edgesAdded", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Number)
], ReconcileResultDTO.prototype, "edgesRemoved", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Boolean)
], ReconcileResultDTO.prototype, "driftDetected", void 0);
export class DependentFlowDTO {
    flowId;
    vertexId;
    componentName;
    inputName;
}
__decorate([
    ApiProperty({ type: String, format: 'uuid' }),
    __metadata("design:type", String)
], DependentFlowDTO.prototype, "flowId", void 0);
__decorate([
    ApiProperty({ type: String }),
    __metadata("design:type", String)
], DependentFlowDTO.prototype, "vertexId", void 0);
__decorate([
    ApiProperty({ type: String }),
    __metadata("design:type", String)
], DependentFlowDTO.prototype, "componentName", void 0);
__decorate([
    ApiProperty({ type: String }),
    __metadata("design:type", String)
], DependentFlowDTO.prototype, "inputName", void 0);
