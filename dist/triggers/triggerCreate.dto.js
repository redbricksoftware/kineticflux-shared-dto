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
exports.TriggerWithSecretDTO = exports.UpdateTriggerDTO = exports.CreateTriggerDTO = exports.WebhookTriggerConfigDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const trigger_enum_1 = require("../shared/enums/trigger.enum");
/**
 * Create-time DTO. The signing secret is generated server-side (32 random
 * bytes hex), persisted to a SecretRef, and returned plaintext **once** in
 * the response — same contract as langflow's per-flow API key reveal.
 */
class WebhookTriggerConfigDTO {
    signatureStrategy;
    signatureHeader;
    timestampHeader;
    replayWindowSeconds;
    maxBodyBytes;
    vendor;
    captureBody;
}
exports.WebhookTriggerConfigDTO = WebhookTriggerConfigDTO;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ enum: trigger_enum_1.SignatureStrategyENUM, default: trigger_enum_1.SignatureStrategyENUM.HMAC_SHA256 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(trigger_enum_1.SignatureStrategyENUM),
    __metadata("design:type", String)
], WebhookTriggerConfigDTO.prototype, "signatureStrategy", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'HTTP header carrying the signature value', default: 'X-Kf-Signature' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 64),
    __metadata("design:type", String)
], WebhookTriggerConfigDTO.prototype, "signatureHeader", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'HTTP header carrying the request timestamp; null disables replay check', default: 'X-Kf-Timestamp', nullable: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 64),
    __metadata("design:type", Object)
], WebhookTriggerConfigDTO.prototype, "timestampHeader", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Replay window in seconds', default: 300 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(86400),
    __metadata("design:type", Number)
], WebhookTriggerConfigDTO.prototype, "replayWindowSeconds", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Maximum body size in bytes', default: 1_048_576 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(10 * 1_048_576),
    __metadata("design:type", Number)
], WebhookTriggerConfigDTO.prototype, "maxBodyBytes", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Vendor tag (generic | adp | ...)', default: 'generic' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 32),
    __metadata("design:type", String)
], WebhookTriggerConfigDTO.prototype, "vendor", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Capture parsed body into the audit row (Phase 3 feature flag)', default: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], WebhookTriggerConfigDTO.prototype, "captureBody", void 0);
class CreateTriggerDTO {
    vertexId;
    name;
    kind;
    enabled;
    config;
}
exports.CreateTriggerDTO = CreateTriggerDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'In-flow vertex id (matches node.id in Flow.data)' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 128),
    __metadata("design:type", String)
], CreateTriggerDTO.prototype, "vertexId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Human-friendly label' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 255),
    __metadata("design:type", String)
], CreateTriggerDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: trigger_enum_1.TriggerKindENUM }),
    (0, class_validator_1.IsEnum)(trigger_enum_1.TriggerKindENUM),
    __metadata("design:type", String)
], CreateTriggerDTO.prototype, "kind", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Whether the trigger is active (defaults true)' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateTriggerDTO.prototype, "enabled", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Webhook-trigger config (only when kind === WEBHOOK)', type: WebhookTriggerConfigDTO }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => WebhookTriggerConfigDTO),
    __metadata("design:type", WebhookTriggerConfigDTO)
], CreateTriggerDTO.prototype, "config", void 0);
class UpdateTriggerDTO {
    name;
    enabled;
    config;
    rotateSecret;
}
exports.UpdateTriggerDTO = UpdateTriggerDTO;
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 255),
    __metadata("design:type", String)
], UpdateTriggerDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], UpdateTriggerDTO.prototype, "enabled", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: WebhookTriggerConfigDTO }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => WebhookTriggerConfigDTO),
    __metadata("design:type", WebhookTriggerConfigDTO)
], UpdateTriggerDTO.prototype, "config", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'When true, generate a new signing secret and rotate the SecretRef' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], UpdateTriggerDTO.prototype, "rotateSecret", void 0);
/**
 * Response shape for `POST /organizations/:orgId/flows/:flowId/triggers` and
 * for `PATCH ... { rotateSecret: true }`. The `signingSecret` field is the
 * **only** time we return plaintext — clients must capture it immediately.
 */
class TriggerWithSecretDTO {
    triggerId;
    organizationId;
    flowId;
    vertexId;
    kind;
    name;
    enabled;
    config;
    signingSecretRefId;
    signingSecret;
}
exports.TriggerWithSecretDTO = TriggerWithSecretDTO;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], TriggerWithSecretDTO.prototype, "triggerId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], TriggerWithSecretDTO.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], TriggerWithSecretDTO.prototype, "flowId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], TriggerWithSecretDTO.prototype, "vertexId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: trigger_enum_1.TriggerKindENUM }),
    __metadata("design:type", String)
], TriggerWithSecretDTO.prototype, "kind", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true }),
    __metadata("design:type", Object)
], TriggerWithSecretDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Boolean)
], TriggerWithSecretDTO.prototype, "enabled", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Stored config JSON' }),
    __metadata("design:type", Object)
], TriggerWithSecretDTO.prototype, "config", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true }),
    __metadata("design:type", Object)
], TriggerWithSecretDTO.prototype, "signingSecretRefId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        nullable: true,
        description: 'Plaintext signing secret. Returned ONCE on create or rotation; never on subsequent reads.',
    }),
    __metadata("design:type", Object)
], TriggerWithSecretDTO.prototype, "signingSecret", void 0);
