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
exports.WebhookDeliverabilitySnapshotDTO = exports.OutboundDlqRowDTO = exports.VendorRowDTO = exports.InboundKpiDTO = exports.InboundRollupBucketDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const trigger_enum_1 = require("../shared/enums/trigger.enum");
class InboundRollupBucketDTO {
    hourStart;
    accepted;
    rejected;
}
exports.InboundRollupBucketDTO = InboundRollupBucketDTO;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], InboundRollupBucketDTO.prototype, "hourStart", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], InboundRollupBucketDTO.prototype, "accepted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], InboundRollupBucketDTO.prototype, "rejected", void 0);
class InboundKpiDTO {
    total;
    accepted;
    rejected;
}
exports.InboundKpiDTO = InboundKpiDTO;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], InboundKpiDTO.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], InboundKpiDTO.prototype, "accepted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], InboundKpiDTO.prototype, "rejected", void 0);
class VendorRowDTO {
    vendor;
    total;
    accepted;
    rejected;
    topRejectReason;
}
exports.VendorRowDTO = VendorRowDTO;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], VendorRowDTO.prototype, "vendor", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], VendorRowDTO.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], VendorRowDTO.prototype, "accepted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], VendorRowDTO.prototype, "rejected", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: trigger_enum_1.WebhookDeliveryResultENUM, nullable: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(Object.values(trigger_enum_1.WebhookDeliveryResultENUM)),
    __metadata("design:type", Object)
], VendorRowDTO.prototype, "topRejectReason", void 0);
class OutboundDlqRowDTO {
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
exports.OutboundDlqRowDTO = OutboundDlqRowDTO;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], OutboundDlqRowDTO.prototype, "webhookDeliveryId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], OutboundDlqRowDTO.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], OutboundDlqRowDTO.prototype, "organizationName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], OutboundDlqRowDTO.prototype, "flowId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], OutboundDlqRowDTO.prototype, "flowName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], OutboundDlqRowDTO.prototype, "flowRunId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], OutboundDlqRowDTO.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: trigger_enum_1.WebhookDeliveryResultENUM }),
    (0, class_validator_1.IsIn)(Object.values(trigger_enum_1.WebhookDeliveryResultENUM)),
    __metadata("design:type", String)
], OutboundDlqRowDTO.prototype, "result", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], OutboundDlqRowDTO.prototype, "errorMessage", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], OutboundDlqRowDTO.prototype, "receivedAt", void 0);
class WebhookDeliverabilitySnapshotDTO {
    inboundKpi;
    inboundHourly;
    vendors;
    outboundDlq;
    snapshotAt;
}
exports.WebhookDeliverabilitySnapshotDTO = WebhookDeliverabilitySnapshotDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: InboundKpiDTO }),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => InboundKpiDTO),
    __metadata("design:type", InboundKpiDTO)
], WebhookDeliverabilitySnapshotDTO.prototype, "inboundKpi", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [InboundRollupBucketDTO] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => InboundRollupBucketDTO),
    __metadata("design:type", Array)
], WebhookDeliverabilitySnapshotDTO.prototype, "inboundHourly", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [VendorRowDTO] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => VendorRowDTO),
    __metadata("design:type", Array)
], WebhookDeliverabilitySnapshotDTO.prototype, "vendors", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [OutboundDlqRowDTO] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => OutboundDlqRowDTO),
    __metadata("design:type", Array)
], WebhookDeliverabilitySnapshotDTO.prototype, "outboundDlq", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], WebhookDeliverabilitySnapshotDTO.prototype, "snapshotAt", void 0);
