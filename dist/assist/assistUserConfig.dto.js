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
import { Transform } from 'class-transformer';
import { IsEnum, IsOptional, IsString, IsUrl, MaxLength } from 'class-validator';
import { AssistProviderENUM } from '../shared/enums/assistProvider.enum.js';
/** Self-service view of a user's personal Assist config. Never includes the key. */
export class AssistUserConfigViewDTO {
    provider;
    modelId;
    hasApiKey;
    baseUrl;
    updatedAt;
}
__decorate([
    ApiProperty({ description: 'The user-selected provider, or null when no personal config is set.', enum: AssistProviderENUM, nullable: true }),
    __metadata("design:type", Object)
], AssistUserConfigViewDTO.prototype, "provider", void 0);
__decorate([
    ApiProperty({ description: 'The user-selected model id, or null.', type: String, nullable: true }),
    __metadata("design:type", Object)
], AssistUserConfigViewDTO.prototype, "modelId", void 0);
__decorate([
    ApiProperty({ description: 'Whether the user has a personal API key stored (the key itself is never returned).', type: Boolean }),
    __metadata("design:type", Boolean)
], AssistUserConfigViewDTO.prototype, "hasApiKey", void 0);
__decorate([
    ApiProperty({ description: 'Optional provider base URL override, or null.', type: String, nullable: true }),
    __metadata("design:type", Object)
], AssistUserConfigViewDTO.prototype, "baseUrl", void 0);
__decorate([
    ApiProperty({ description: 'ISO timestamp the config was last updated, or null when unset.', type: String, nullable: true }),
    __metadata("design:type", Object)
], AssistUserConfigViewDTO.prototype, "updatedAt", void 0);
/** PATCH body for a user's own Assist config. All fields optional (partial update). */
export class UpdateAssistUserConfigDTO {
    provider;
    modelId;
    apiKey;
    // A cleared form field arrives as ''. Store it as null, because readers fall
    // back with `??`, which an empty string would defeat.
    baseUrl;
}
__decorate([
    IsOptional(),
    IsEnum(AssistProviderENUM),
    ApiPropertyOptional({ description: 'Provider for the user\'s personal Assist key.', enum: AssistProviderENUM }),
    __metadata("design:type", String)
], UpdateAssistUserConfigDTO.prototype, "provider", void 0);
__decorate([
    IsOptional(),
    IsString(),
    MaxLength(200),
    ApiPropertyOptional({ description: 'Model id to use with the personal key.', type: String, maxLength: 200 }),
    __metadata("design:type", String)
], UpdateAssistUserConfigDTO.prototype, "modelId", void 0);
__decorate([
    IsOptional(),
    IsString(),
    MaxLength(10000),
    ApiPropertyOptional({ description: 'The provider API key (write-only; never returned).', type: String, maxLength: 10000 }),
    __metadata("design:type", String)
], UpdateAssistUserConfigDTO.prototype, "apiKey", void 0);
__decorate([
    Transform(({ value }) => (typeof value === 'string' && value.trim() === '' ? null : value)),
    IsOptional(),
    IsUrl({ require_protocol: true, protocols: ['http', 'https'], require_tld: false }),
    MaxLength(2048),
    ApiPropertyOptional({ description: 'Optional provider base URL override (e.g. self-hosted Ollama). Null or empty clears it.', type: String, nullable: true, maxLength: 2048 }),
    __metadata("design:type", Object)
], UpdateAssistUserConfigDTO.prototype, "baseUrl", void 0);
