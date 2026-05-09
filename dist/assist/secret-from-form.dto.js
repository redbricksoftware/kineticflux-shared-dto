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
exports.SecretFromFormDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class SecretFromFormDTO {
    messageId;
    callId;
    fieldName;
    secretValue;
    displayName;
}
exports.SecretFromFormDTO = SecretFromFormDTO;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsUUID)(),
    (0, swagger_1.ApiProperty)({
        description: 'AssistMessage row that owns the form-prompt block this secret originates from.',
        example: '11111111-2222-3333-4444-555555555555',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], SecretFromFormDTO.prototype, "messageId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsUUID)(),
    (0, swagger_1.ApiProperty)({
        description: 'callId from the form-prompt block.',
        example: '66666666-7777-8888-9999-aaaaaaaaaaaa',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], SecretFromFormDTO.prototype, "callId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    (0, swagger_1.ApiProperty)({
        description: 'Field name within the form descriptor (matches AssistFormField.name).',
        example: 'apiKey',
        type: String,
        maxLength: 255,
    }),
    __metadata("design:type", String)
], SecretFromFormDTO.prototype, "fieldName", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64000),
    (0, swagger_1.ApiProperty)({
        description: 'Plaintext secret value. Encrypted at rest via Vault. NEVER logged, NEVER returned, NEVER sent to the LLM.',
        example: '<plaintext-secret-redacted>',
        type: String,
        maxLength: 64000,
    }),
    __metadata("design:type", String)
], SecretFromFormDTO.prototype, "secretValue", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Optional human-readable label shown in the SecretRef UI.',
        example: 'Production Stripe API key',
        type: String,
        maxLength: 255,
    }),
    __metadata("design:type", String)
], SecretFromFormDTO.prototype, "displayName", void 0);
