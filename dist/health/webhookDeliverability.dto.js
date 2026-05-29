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
import { IsArray, IsIn, IsInt, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { WebhookDeliveryResultENUM } from '../shared/enums/trigger.enum.js';
export class InboundRollupBucketDTO {
    hourStart;
    accepted;
    rejected;
}
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], InboundRollupBucketDTO.prototype, "hourStart", void 0);
__decorate([
    ApiProperty(),
    IsInt(),
    __metadata("design:type", Number)
], InboundRollupBucketDTO.prototype, "accepted", void 0);
__decorate([
    ApiProperty(),
    IsInt(),
    __metadata("design:type", Number)
], InboundRollupBucketDTO.prototype, "rejected", void 0);
export class InboundKpiDTO {
    total;
    accepted;
    rejected;
}
__decorate([
    ApiProperty(),
    IsInt(),
    __metadata("design:type", Number)
], InboundKpiDTO.prototype, "total", void 0);
__decorate([
    ApiProperty(),
    IsInt(),
    __metadata("design:type", Number)
], InboundKpiDTO.prototype, "accepted", void 0);
__decorate([
    ApiProperty(),
    IsInt(),
    __metadata("design:type", Number)
], InboundKpiDTO.prototype, "rejected", void 0);
export class VendorRowDTO {
    vendor;
    total;
    accepted;
    rejected;
    topRejectReason;
}
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], VendorRowDTO.prototype, "vendor", void 0);
__decorate([
    ApiProperty(),
    IsInt(),
    __metadata("design:type", Number)
], VendorRowDTO.prototype, "total", void 0);
__decorate([
    ApiProperty(),
    IsInt(),
    __metadata("design:type", Number)
], VendorRowDTO.prototype, "accepted", void 0);
__decorate([
    ApiProperty(),
    IsInt(),
    __metadata("design:type", Number)
], VendorRowDTO.prototype, "rejected", void 0);
__decorate([
    ApiProperty({ enum: WebhookDeliveryResultENUM, nullable: true }),
    IsOptional(),
    IsIn(Object.values(WebhookDeliveryResultENUM)),
    __metadata("design:type", Object)
], VendorRowDTO.prototype, "topRejectReason", void 0);
export class OutboundDlqRowDTO {
    webhookDeliveryId;
    organizationId;
    organizationName;
    flowId;
    flowName;
    flowRunId;
    status;
    result;
    errorMessage;
    receivedAt;
}
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], OutboundDlqRowDTO.prototype, "webhookDeliveryId", void 0);
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], OutboundDlqRowDTO.prototype, "organizationId", void 0);
__decorate([
    ApiProperty({ nullable: true }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], OutboundDlqRowDTO.prototype, "organizationName", void 0);
__decorate([
    ApiProperty({ nullable: true }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], OutboundDlqRowDTO.prototype, "flowId", void 0);
__decorate([
    ApiProperty({ nullable: true }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], OutboundDlqRowDTO.prototype, "flowName", void 0);
__decorate([
    ApiProperty({ nullable: true }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], OutboundDlqRowDTO.prototype, "flowRunId", void 0);
__decorate([
    ApiProperty(),
    IsInt(),
    __metadata("design:type", Number)
], OutboundDlqRowDTO.prototype, "status", void 0);
__decorate([
    ApiProperty({ enum: WebhookDeliveryResultENUM }),
    IsIn(Object.values(WebhookDeliveryResultENUM)),
    __metadata("design:type", String)
], OutboundDlqRowDTO.prototype, "result", void 0);
__decorate([
    ApiProperty({ nullable: true }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], OutboundDlqRowDTO.prototype, "errorMessage", void 0);
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], OutboundDlqRowDTO.prototype, "receivedAt", void 0);
export class WebhookDeliverabilitySnapshotDTO {
    inboundKpi;
    inboundHourly;
    vendors;
    outboundDlq;
    snapshotAt;
}
__decorate([
    ApiProperty({ type: InboundKpiDTO }),
    ValidateNested(),
    Type(() => InboundKpiDTO),
    __metadata("design:type", InboundKpiDTO)
], WebhookDeliverabilitySnapshotDTO.prototype, "inboundKpi", void 0);
__decorate([
    ApiProperty({ type: [InboundRollupBucketDTO] }),
    IsArray(),
    ValidateNested({ each: true }),
    Type(() => InboundRollupBucketDTO),
    __metadata("design:type", Array)
], WebhookDeliverabilitySnapshotDTO.prototype, "inboundHourly", void 0);
__decorate([
    ApiProperty({ type: [VendorRowDTO] }),
    IsArray(),
    ValidateNested({ each: true }),
    Type(() => VendorRowDTO),
    __metadata("design:type", Array)
], WebhookDeliverabilitySnapshotDTO.prototype, "vendors", void 0);
__decorate([
    ApiProperty({ type: [OutboundDlqRowDTO] }),
    IsArray(),
    ValidateNested({ each: true }),
    Type(() => OutboundDlqRowDTO),
    __metadata("design:type", Array)
], WebhookDeliverabilitySnapshotDTO.prototype, "outboundDlq", void 0);
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], WebhookDeliverabilitySnapshotDTO.prototype, "snapshotAt", void 0);
