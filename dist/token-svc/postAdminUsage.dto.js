var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsUUID, IsOptional, IsEnum, IsString, IsBoolean, IsDateString, IsNotEmpty, IsNumberString, IsObject, MaxLength, } from 'class-validator';
import { ProviderSourceENUM } from '../shared/enums/providerSource.enum.js';
import { TierKeyENUM } from '../shared/enums/tierKey.enum.js';
const tokenOpts = { description: 'Integer token count (BIGINT-safe string).', type: String, example: '1000' };
/**
 * Admin-scoped usage POST. Used by internal services that authenticate as
 * admin and pass the target org as a body parameter.
 *
 * Implements `@redbricksoftware/token-svc-sdk/types`'s `PostUsageDTO` so the
 * wire contract stays compile-time pinned without pulling NestJS decorators
 * into the standalone SDK.
 *
 * See: meta/docs/superpowers/specs/2026-05-21-agent-runtime-cache-tokens-and-post-run-cost-design.md §6.9
 */
export class PostAdminUsageDTO {
    name;
    description;
    occurredAt;
    llm;
    model;
    inputTokens;
    outputTokens;
    cacheWriteTokens;
    cacheReadTokens;
    durationSec;
    characterCount;
    idempotencyKey;
    metadata;
    orgId;
    providerSource;
    tierKey;
    tierVersion;
    assistant;
}
__decorate([
    ApiProperty({ description: 'Caller-supplied event label (e.g. agent name).', type: String, maxLength: 200, example: 'agent-run' }),
    IsNotEmpty(),
    IsString(),
    MaxLength(200),
    __metadata("design:type", String)
], PostAdminUsageDTO.prototype, "name", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Free-text description.', type: String, maxLength: 2000 }),
    IsOptional(),
    IsString(),
    MaxLength(2000),
    __metadata("design:type", String)
], PostAdminUsageDTO.prototype, "description", void 0);
__decorate([
    ApiProperty({ description: 'Client-supplied event time (ISO 8601).', type: String, format: 'date-time', example: '2026-05-09T00:00:00.000Z' }),
    IsDateString(),
    __metadata("design:type", String)
], PostAdminUsageDTO.prototype, "occurredAt", void 0);
__decorate([
    ApiProperty({ description: 'LLM vendor slug.', type: String, example: 'anthropic' }),
    IsNotEmpty(),
    IsString(),
    MaxLength(64),
    __metadata("design:type", String)
], PostAdminUsageDTO.prototype, "llm", void 0);
__decorate([
    ApiProperty({ description: 'Model slug (unique within the LLM).', type: String, example: 'claude-sonnet-5-6' }),
    IsNotEmpty(),
    IsString(),
    MaxLength(64),
    __metadata("design:type", String)
], PostAdminUsageDTO.prototype, "model", void 0);
__decorate([
    ApiProperty(tokenOpts),
    IsNumberString({ no_symbols: true }),
    MaxLength(18),
    __metadata("design:type", String)
], PostAdminUsageDTO.prototype, "inputTokens", void 0);
__decorate([
    ApiProperty(tokenOpts),
    IsNumberString({ no_symbols: true }),
    MaxLength(18),
    __metadata("design:type", String)
], PostAdminUsageDTO.prototype, "outputTokens", void 0);
__decorate([
    ApiPropertyOptional(tokenOpts),
    IsOptional(),
    IsNumberString({ no_symbols: true }),
    MaxLength(18),
    __metadata("design:type", String)
], PostAdminUsageDTO.prototype, "cacheWriteTokens", void 0);
__decorate([
    ApiPropertyOptional(tokenOpts),
    IsOptional(),
    IsNumberString({ no_symbols: true }),
    MaxLength(18),
    __metadata("design:type", String)
], PostAdminUsageDTO.prototype, "cacheReadTokens", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Audio duration in seconds (decimal allowed) for per-second-billed STT models. Non-token billable unit.',
        type: String,
        example: '12.5',
    }),
    IsOptional(),
    IsNumberString({ no_symbols: false }),
    MaxLength(18),
    __metadata("design:type", String)
], PostAdminUsageDTO.prototype, "durationSec", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Character count for per-character-billed TTS models. Non-token billable unit.',
        type: String,
        example: '1840',
    }),
    IsOptional(),
    IsNumberString({ no_symbols: true }),
    MaxLength(18),
    __metadata("design:type", String)
], PostAdminUsageDTO.prototype, "characterCount", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Caller-supplied idempotency key.', type: String, maxLength: 200 }),
    IsOptional(),
    IsString(),
    MaxLength(200),
    __metadata("design:type", String)
], PostAdminUsageDTO.prototype, "idempotencyKey", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Free-form metadata; persisted verbatim.', type: 'object', additionalProperties: true }),
    IsOptional(),
    IsObject(),
    __metadata("design:type", Object)
], PostAdminUsageDTO.prototype, "metadata", void 0);
__decorate([
    ApiProperty({
        description: 'Target organization id; required because admin auth has no implicit org.',
        type: String,
        format: 'uuid',
    }),
    IsUUID(),
    __metadata("design:type", String)
], PostAdminUsageDTO.prototype, "orgId", void 0);
__decorate([
    ApiPropertyOptional({
        enum: ProviderSourceENUM,
        description: 'Billing source: KF_TIER (charge Flux Credits at the given tier), BYO (client key — waived, cost still recorded), ' +
            'PLATFORM (platform-funded — cost recorded at actual price AND credits consumed), or PLATFORM_COST_CENTER ' +
            '(platform-funded and absorbed — cost recorded at actual price, NO credits consumed). Admin-only.',
    }),
    IsOptional(),
    IsEnum(ProviderSourceENUM),
    __metadata("design:type", String)
], PostAdminUsageDTO.prototype, "providerSource", void 0);
__decorate([
    ApiPropertyOptional({
        enum: TierKeyENUM,
        description: 'Capability tier to charge (with tierVersion) when providerSource=KF_TIER.',
    }),
    IsOptional(),
    IsEnum(TierKeyENUM),
    __metadata("design:type", String)
], PostAdminUsageDTO.prototype, "tierKey", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Published tier-rate version, e.g. "1.0".', type: String, maxLength: 16 }),
    IsOptional(),
    IsString(),
    MaxLength(16),
    __metadata("design:type", String)
], PostAdminUsageDTO.prototype, "tierVersion", void 0);
__decorate([
    ApiPropertyOptional({ description: 'True when this usage is the bundled Assistant (credits waived, cost still recorded).', type: Boolean }),
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], PostAdminUsageDTO.prototype, "assistant", void 0);
