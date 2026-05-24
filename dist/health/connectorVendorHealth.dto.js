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
exports.ConnectorVendorHealthSnapshotDTO = exports.VendorFailureRowDTO = exports.ConnectorVendorRowDTO = exports.VendorKpiDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const flowRunVertexResult_enum_1 = require("../shared/enums/flowRunVertexResult.enum");
class VendorKpiDTO {
    totalCalls;
    totalErrors;
    errorRate;
}
exports.VendorKpiDTO = VendorKpiDTO;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], VendorKpiDTO.prototype, "totalCalls", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], VendorKpiDTO.prototype, "totalErrors", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: '0..1, two-decimal precision.' }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], VendorKpiDTO.prototype, "errorRate", void 0);
class ConnectorVendorRowDTO {
    vendor;
    total;
    succeeded;
    failed;
    failedHandled;
    timedOut;
    errorRate;
    topErrorCode;
}
exports.ConnectorVendorRowDTO = ConnectorVendorRowDTO;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ConnectorVendorRowDTO.prototype, "vendor", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], ConnectorVendorRowDTO.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], ConnectorVendorRowDTO.prototype, "succeeded", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], ConnectorVendorRowDTO.prototype, "failed", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], ConnectorVendorRowDTO.prototype, "failedHandled", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], ConnectorVendorRowDTO.prototype, "timedOut", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: '0..1.' }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], ConnectorVendorRowDTO.prototype, "errorRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true, description: 'error.code with errorType fallback; null when no errors.' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], ConnectorVendorRowDTO.prototype, "topErrorCode", void 0);
class VendorFailureRowDTO {
    flowRunVertexResultId;
    organizationId;
    organizationName;
    flowId;
    flowName;
    flowRunId;
    vendor;
    componentId;
    status;
    errorCode;
    errorType;
    errorMessage;
    createdAt;
}
exports.VendorFailureRowDTO = VendorFailureRowDTO;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], VendorFailureRowDTO.prototype, "flowRunVertexResultId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], VendorFailureRowDTO.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], VendorFailureRowDTO.prototype, "organizationName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], VendorFailureRowDTO.prototype, "flowId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], VendorFailureRowDTO.prototype, "flowName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], VendorFailureRowDTO.prototype, "flowRunId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], VendorFailureRowDTO.prototype, "vendor", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], VendorFailureRowDTO.prototype, "componentId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: flowRunVertexResult_enum_1.VertexResultStatusENUM }),
    (0, class_validator_1.IsIn)(Object.values(flowRunVertexResult_enum_1.VertexResultStatusENUM)),
    __metadata("design:type", String)
], VendorFailureRowDTO.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], VendorFailureRowDTO.prototype, "errorCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], VendorFailureRowDTO.prototype, "errorType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], VendorFailureRowDTO.prototype, "errorMessage", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], VendorFailureRowDTO.prototype, "createdAt", void 0);
class ConnectorVendorHealthSnapshotDTO {
    kpi;
    vendors;
    recentFailures;
    snapshotAt;
}
exports.ConnectorVendorHealthSnapshotDTO = ConnectorVendorHealthSnapshotDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: VendorKpiDTO }),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => VendorKpiDTO),
    __metadata("design:type", VendorKpiDTO)
], ConnectorVendorHealthSnapshotDTO.prototype, "kpi", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [ConnectorVendorRowDTO] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => ConnectorVendorRowDTO),
    __metadata("design:type", Array)
], ConnectorVendorHealthSnapshotDTO.prototype, "vendors", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [VendorFailureRowDTO] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => VendorFailureRowDTO),
    __metadata("design:type", Array)
], ConnectorVendorHealthSnapshotDTO.prototype, "recentFailures", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ConnectorVendorHealthSnapshotDTO.prototype, "snapshotAt", void 0);
