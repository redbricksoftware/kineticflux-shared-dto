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
exports.ConnectorInstanceUsageDTO = exports.ConnectorInstanceUsageFlowDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
class ConnectorInstanceUsageFlowDTO {
    flowId;
    flowName;
    vertexNames;
}
exports.ConnectorInstanceUsageFlowDTO = ConnectorInstanceUsageFlowDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Flow id referencing this connector instance.',
        example: '11111111-2222-3333-4444-555555555555',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], ConnectorInstanceUsageFlowDTO.prototype, "flowId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Display name of the flow at the time of the usage query.',
        example: 'Daily report exports',
        type: String,
    }),
    __metadata("design:type", String)
], ConnectorInstanceUsageFlowDTO.prototype, "flowName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Vertex display names within the flow that reference this connector instance.',
        type: [String],
        example: ['Compress and upload', 'Generate signed URL'],
    }),
    __metadata("design:type", Array)
], ConnectorInstanceUsageFlowDTO.prototype, "vertexNames", void 0);
class ConnectorInstanceUsageDTO {
    connectorInstanceId;
    flowCount;
    flows;
}
exports.ConnectorInstanceUsageDTO = ConnectorInstanceUsageDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Connector instance the usage entry describes.',
        example: '6f1e2d3c-4b5a-4c6d-8e7f-0a1b2c3d4e5f',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], ConnectorInstanceUsageDTO.prototype, "connectorInstanceId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Number of distinct flows referencing this instance (across draft + published versions).',
        type: Number,
        example: 3,
    }),
    __metadata("design:type", Number)
], ConnectorInstanceUsageDTO.prototype, "flowCount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Per-flow detail. Empty array when flowCount is 0.',
        type: [ConnectorInstanceUsageFlowDTO],
    }),
    __metadata("design:type", Array)
], ConnectorInstanceUsageDTO.prototype, "flows", void 0);
