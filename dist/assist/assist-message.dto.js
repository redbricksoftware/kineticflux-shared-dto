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
exports.AssistMessageDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const assist_message_role_enum_1 = require("./assist-message-role.enum");
class AssistMessageDTO {
    id;
    conversationId;
    organizationId;
    role;
    blocks;
    inputTokens;
    outputTokens;
    cacheCreationTokens;
    cacheReadTokens;
    costUsd;
    modelId;
    createdAt;
}
exports.AssistMessageDTO = AssistMessageDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Message primary key.',
        example: 'm0m0m0m0-1111-2222-3333-444444444444',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], AssistMessageDTO.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Owning conversation id.',
        example: 'd0d0d0d0-1111-2222-3333-444444444444',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], AssistMessageDTO.prototype, "conversationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Owning organization (denormalized for query speed and authz).',
        example: 'a0a0a0a0-1111-2222-3333-444444444444',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], AssistMessageDTO.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Speaker role.',
        enum: assist_message_role_enum_1.AssistMessageRoleENUM,
        enumName: 'AssistMessageRoleENUM',
        example: assist_message_role_enum_1.AssistMessageRoleENUM.ASSISTANT,
    }),
    __metadata("design:type", String)
], AssistMessageDTO.prototype, "role", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Ordered content blocks. Each block is one of: text, tool-call, tool-result, form-prompt, form-submission, error. Discriminated by `kind`.',
        type: 'array',
        items: { type: 'object', additionalProperties: true },
    }),
    __metadata("design:type", Array)
], AssistMessageDTO.prototype, "blocks", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Provider input tokens consumed by this turn (assistant rows only).',
        example: 1234,
        type: Number,
        nullable: true,
    }),
    __metadata("design:type", Object)
], AssistMessageDTO.prototype, "inputTokens", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Provider output tokens produced (assistant rows only).',
        example: 256,
        type: Number,
        nullable: true,
    }),
    __metadata("design:type", Object)
], AssistMessageDTO.prototype, "outputTokens", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Anthropic prompt-cache creation tokens (5m write).',
        example: 0,
        type: Number,
        nullable: true,
    }),
    __metadata("design:type", Object)
], AssistMessageDTO.prototype, "cacheCreationTokens", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Anthropic prompt-cache read tokens (cache hit).',
        example: 800,
        type: Number,
        nullable: true,
    }),
    __metadata("design:type", Object)
], AssistMessageDTO.prototype, "cacheReadTokens", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Computed cost in USD as a string (decimal-safe).',
        example: '0.0123',
        type: String,
        nullable: true,
    }),
    __metadata("design:type", Object)
], AssistMessageDTO.prototype, "costUsd", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Provider model id used for this turn.',
        example: 'claude-opus-4-7',
        type: String,
        nullable: true,
    }),
    __metadata("design:type", Object)
], AssistMessageDTO.prototype, "modelId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ISO-8601 creation timestamp.',
        example: '2026-05-09T12:00:00.000Z',
        type: String,
        format: 'date-time',
    }),
    __metadata("design:type", String)
], AssistMessageDTO.prototype, "createdAt", void 0);
