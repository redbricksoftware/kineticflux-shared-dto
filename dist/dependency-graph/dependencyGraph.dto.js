"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DependentFlowDTO = exports.ReconcileResultDTO = exports.AtlasPageDTO = exports.GraphEdgeDTO = exports.EdgesWithNamesDTO = exports.GraphNodeDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const edgeKind_enum_1 = require("../shared/enums/edgeKind.enum");
const nodeType_enum_1 = require("../shared/enums/nodeType.enum");
const flowDependencyEdge_entity_1 = require("./flowDependencyEdge.entity");
class GraphNodeDTO {
    id;
    type;
    name;
}
exports.GraphNodeDTO = GraphNodeDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: String }),
    __metadata("design:type", String)
], GraphNodeDTO.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: nodeType_enum_1.NodeTypeENUM, enumName: 'NodeTypeENUM' }),
    __metadata("design:type", String)
], GraphNodeDTO.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, nullable: true, description: 'Display name resolved from the source entity table (Flow.name, ConnectorInstance.name, SecretRef.name). Null if the entity was deleted but edges still exist.' }),
    __metadata("design:type", Object)
], GraphNodeDTO.prototype, "name", void 0);
class EdgesWithNamesDTO {
    edges;
    nodeNames;
}
exports.EdgesWithNamesDTO = EdgesWithNamesDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [flowDependencyEdge_entity_1.FlowDependencyEdge] }),
    __metadata("design:type", Array)
], EdgesWithNamesDTO.prototype, "edges", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        type: 'object',
        additionalProperties: { type: 'string', nullable: true },
        description: 'Map of node id → display name covering every distinct source/target id in `edges`. Null when the entity was deleted but edges still exist.',
    }),
    __metadata("design:type", Object)
], EdgesWithNamesDTO.prototype, "nodeNames", void 0);
class GraphEdgeDTO {
    id;
    source;
    target;
    kind;
}
exports.GraphEdgeDTO = GraphEdgeDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: String }),
    __metadata("design:type", String)
], GraphEdgeDTO.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String }),
    __metadata("design:type", String)
], GraphEdgeDTO.prototype, "source", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String }),
    __metadata("design:type", String)
], GraphEdgeDTO.prototype, "target", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: edgeKind_enum_1.EdgeKindENUM, enumName: 'EdgeKindENUM' }),
    __metadata("design:type", String)
], GraphEdgeDTO.prototype, "kind", void 0);
class AtlasPageDTO {
    nodes;
    edges;
    nextCursor;
}
exports.AtlasPageDTO = AtlasPageDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [GraphNodeDTO] }),
    __metadata("design:type", Array)
], AtlasPageDTO.prototype, "nodes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [GraphEdgeDTO] }),
    __metadata("design:type", Array)
], AtlasPageDTO.prototype, "edges", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, nullable: true }),
    __metadata("design:type", Object)
], AtlasPageDTO.prototype, "nextCursor", void 0);
class ReconcileResultDTO {
    flowsScanned;
    edgesAdded;
    edgesRemoved;
    driftDetected;
}
exports.ReconcileResultDTO = ReconcileResultDTO;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], ReconcileResultDTO.prototype, "flowsScanned", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], ReconcileResultDTO.prototype, "edgesAdded", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], ReconcileResultDTO.prototype, "edgesRemoved", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Boolean)
], ReconcileResultDTO.prototype, "driftDetected", void 0);
class DependentFlowDTO {
    flowId;
    vertexId;
    componentName;
    inputName;
}
exports.DependentFlowDTO = DependentFlowDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: 'uuid' }),
    __metadata("design:type", String)
], DependentFlowDTO.prototype, "flowId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String }),
    __metadata("design:type", String)
], DependentFlowDTO.prototype, "vertexId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String }),
    __metadata("design:type", String)
], DependentFlowDTO.prototype, "componentName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String }),
    __metadata("design:type", String)
], DependentFlowDTO.prototype, "inputName", void 0);
