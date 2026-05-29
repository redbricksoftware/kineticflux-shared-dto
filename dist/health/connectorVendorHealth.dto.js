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
import { IsArray, IsIn, IsInt, IsNumber, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { VertexResultStatusENUM } from '../shared/enums/flowRunVertexResult.enum.js';
export class VendorKpiDTO {
    totalCalls;
    totalErrors;
    errorRate;
}
__decorate([
    ApiProperty(),
    IsInt(),
    __metadata("design:type", Number)
], VendorKpiDTO.prototype, "totalCalls", void 0);
__decorate([
    ApiProperty(),
    IsInt(),
    __metadata("design:type", Number)
], VendorKpiDTO.prototype, "totalErrors", void 0);
__decorate([
    ApiProperty({ description: '0..1, two-decimal precision.' }),
    IsNumber(),
    __metadata("design:type", Number)
], VendorKpiDTO.prototype, "errorRate", void 0);
export class ConnectorVendorRowDTO {
    vendor;
    total;
    succeeded;
    failed;
    failedHandled;
    timedOut;
    errorRate;
    topErrorCode;
}
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], ConnectorVendorRowDTO.prototype, "vendor", void 0);
__decorate([
    ApiProperty(),
    IsInt(),
    __metadata("design:type", Number)
], ConnectorVendorRowDTO.prototype, "total", void 0);
__decorate([
    ApiProperty(),
    IsInt(),
    __metadata("design:type", Number)
], ConnectorVendorRowDTO.prototype, "succeeded", void 0);
__decorate([
    ApiProperty(),
    IsInt(),
    __metadata("design:type", Number)
], ConnectorVendorRowDTO.prototype, "failed", void 0);
__decorate([
    ApiProperty(),
    IsInt(),
    __metadata("design:type", Number)
], ConnectorVendorRowDTO.prototype, "failedHandled", void 0);
__decorate([
    ApiProperty(),
    IsInt(),
    __metadata("design:type", Number)
], ConnectorVendorRowDTO.prototype, "timedOut", void 0);
__decorate([
    ApiProperty({ description: '0..1.' }),
    IsNumber(),
    __metadata("design:type", Number)
], ConnectorVendorRowDTO.prototype, "errorRate", void 0);
__decorate([
    ApiProperty({ nullable: true, description: 'error.code with errorType fallback; null when no errors.' }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], ConnectorVendorRowDTO.prototype, "topErrorCode", void 0);
export class VendorFailureRowDTO {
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
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], VendorFailureRowDTO.prototype, "flowRunVertexResultId", void 0);
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], VendorFailureRowDTO.prototype, "organizationId", void 0);
__decorate([
    ApiProperty({ nullable: true }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], VendorFailureRowDTO.prototype, "organizationName", void 0);
__decorate([
    ApiProperty({ nullable: true }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], VendorFailureRowDTO.prototype, "flowId", void 0);
__decorate([
    ApiProperty({ nullable: true }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], VendorFailureRowDTO.prototype, "flowName", void 0);
__decorate([
    ApiProperty({ nullable: true }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], VendorFailureRowDTO.prototype, "flowRunId", void 0);
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], VendorFailureRowDTO.prototype, "vendor", void 0);
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], VendorFailureRowDTO.prototype, "componentId", void 0);
__decorate([
    ApiProperty({ enum: VertexResultStatusENUM }),
    IsIn(Object.values(VertexResultStatusENUM)),
    __metadata("design:type", String)
], VendorFailureRowDTO.prototype, "status", void 0);
__decorate([
    ApiProperty({ nullable: true }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], VendorFailureRowDTO.prototype, "errorCode", void 0);
__decorate([
    ApiProperty({ nullable: true }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], VendorFailureRowDTO.prototype, "errorType", void 0);
__decorate([
    ApiProperty({ nullable: true }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], VendorFailureRowDTO.prototype, "errorMessage", void 0);
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], VendorFailureRowDTO.prototype, "createdAt", void 0);
export class ConnectorVendorHealthSnapshotDTO {
    kpi;
    vendors;
    recentFailures;
    snapshotAt;
}
__decorate([
    ApiProperty({ type: VendorKpiDTO }),
    ValidateNested(),
    Type(() => VendorKpiDTO),
    __metadata("design:type", VendorKpiDTO)
], ConnectorVendorHealthSnapshotDTO.prototype, "kpi", void 0);
__decorate([
    ApiProperty({ type: [ConnectorVendorRowDTO] }),
    IsArray(),
    ValidateNested({ each: true }),
    Type(() => ConnectorVendorRowDTO),
    __metadata("design:type", Array)
], ConnectorVendorHealthSnapshotDTO.prototype, "vendors", void 0);
__decorate([
    ApiProperty({ type: [VendorFailureRowDTO] }),
    IsArray(),
    ValidateNested({ each: true }),
    Type(() => VendorFailureRowDTO),
    __metadata("design:type", Array)
], ConnectorVendorHealthSnapshotDTO.prototype, "recentFailures", void 0);
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], ConnectorVendorHealthSnapshotDTO.prototype, "snapshotAt", void 0);
