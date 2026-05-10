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
exports.OrgWebhooksDTO = exports.UpdateOrgWebhooksDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class UpdateOrgWebhooksDTO {
    alertWebhookUrl;
    alertWebhookSecret;
    billingWebhookUrl;
    billingWebhookSecret;
    emailRecipients;
    billingExportDayOfMonth;
}
exports.UpdateOrgWebhooksDTO = UpdateOrgWebhooksDTO;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Alert webhook URL (HTTPS).', example: 'https://hooks.example.com/alerts', type: String }),
    (0, class_validator_1.IsUrl)({ require_protocol: true, protocols: ['https'] }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateOrgWebhooksDTO.prototype, "alertWebhookUrl", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'HMAC-SHA256 secret for alert webhook (32–256 chars).', type: String, minLength: 32, maxLength: 256 }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MinLength)(32),
    (0, class_validator_1.MaxLength)(256),
    __metadata("design:type", String)
], UpdateOrgWebhooksDTO.prototype, "alertWebhookSecret", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Billing-export webhook URL (HTTPS).', example: 'https://hooks.example.com/billing', type: String }),
    (0, class_validator_1.IsUrl)({ require_protocol: true, protocols: ['https'] }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateOrgWebhooksDTO.prototype, "billingWebhookUrl", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'HMAC-SHA256 secret for billing webhook (32–256 chars).', type: String, minLength: 32, maxLength: 256 }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MinLength)(32),
    (0, class_validator_1.MaxLength)(256),
    __metadata("design:type", String)
], UpdateOrgWebhooksDTO.prototype, "billingWebhookSecret", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Recipients for cap alerts and billing-export emails.', type: [String], example: ['ops@acme.com'] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEmail)({}, { each: true }),
    __metadata("design:type", Array)
], UpdateOrgWebhooksDTO.prototype, "emailRecipients", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Day of month for the monthly billing export (1-28).', example: 1, type: Number, minimum: 1, maximum: 28 }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(28),
    __metadata("design:type", Number)
], UpdateOrgWebhooksDTO.prototype, "billingExportDayOfMonth", void 0);
class OrgWebhooksDTO {
    orgId;
    alertWebhookUrl;
    alertWebhookConfigured;
    billingWebhookUrl;
    billingWebhookConfigured;
    emailRecipients;
    billingExportDayOfMonth;
}
exports.OrgWebhooksDTO = OrgWebhooksDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Owning org id.', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], OrgWebhooksDTO.prototype, "orgId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Alert webhook URL.', type: String, nullable: true }),
    __metadata("design:type", Object)
], OrgWebhooksDTO.prototype, "alertWebhookUrl", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'True when an alert-webhook secret has been set (the secret itself is never returned).', type: Boolean }),
    __metadata("design:type", Boolean)
], OrgWebhooksDTO.prototype, "alertWebhookConfigured", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Billing-export webhook URL.', type: String, nullable: true }),
    __metadata("design:type", Object)
], OrgWebhooksDTO.prototype, "billingWebhookUrl", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'True when a billing-webhook secret has been set.', type: Boolean }),
    __metadata("design:type", Boolean)
], OrgWebhooksDTO.prototype, "billingWebhookConfigured", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Recipients for cap alerts and billing-export emails.', type: [String], example: ['ops@acme.com'] }),
    __metadata("design:type", Array)
], OrgWebhooksDTO.prototype, "emailRecipients", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Day of month for the monthly billing export.', example: 1, type: Number }),
    __metadata("design:type", Number)
], OrgWebhooksDTO.prototype, "billingExportDayOfMonth", void 0);
