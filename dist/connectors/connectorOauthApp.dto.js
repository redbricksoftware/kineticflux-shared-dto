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
import { IsBoolean, IsObject, IsOptional, IsString, IsUrl, Length } from 'class-validator';
/** Read-side DTO for one connector OAuth app row. Never carries clientSecret/signingSecret. */
export class ConnectorOauthAppViewDTO {
    vendor;
    clientId;
    redirectUri;
    config;
    enabled;
    hasClientSecret;
    hasSigningSecret;
    updatedAt;
    updatedByUserId;
}
__decorate([
    ApiProperty({ description: "Vendor slug ('zendesk', 'monday').", example: 'zendesk', type: String }),
    __metadata("design:type", String)
], ConnectorOauthAppViewDTO.prototype, "vendor", void 0);
__decorate([
    ApiPropertyOptional({ description: 'OAuth client id. Not a secret; safe to display.', example: '1234567890.abcdef', type: String, nullable: true }),
    __metadata("design:type", Object)
], ConnectorOauthAppViewDTO.prototype, "clientId", void 0);
__decorate([
    ApiPropertyOptional({ description: 'OAuth callback URL for this deployment.', example: 'http://localhost:3000/connectors/zendesk/oauth/callback', type: String, nullable: true }),
    __metadata("design:type", Object)
], ConnectorOauthAppViewDTO.prototype, "redirectUri", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Vendor-specific non-secret extras (e.g. base-URL override).', type: Object, nullable: true }),
    __metadata("design:type", Object)
], ConnectorOauthAppViewDTO.prototype, "config", void 0);
__decorate([
    ApiProperty({ description: 'Disabled row = vendor treated as UNCONFIGURED (env fallback intentionally skipped).', type: Boolean }),
    __metadata("design:type", Boolean)
], ConnectorOauthAppViewDTO.prototype, "enabled", void 0);
__decorate([
    ApiProperty({ description: 'True when a client secret is configured in Vault. The secret itself is never returned.', type: Boolean }),
    __metadata("design:type", Boolean)
], ConnectorOauthAppViewDTO.prototype, "hasClientSecret", void 0);
__decorate([
    ApiProperty({ description: 'True when a webhook signing secret is configured in Vault. The secret itself is never returned.', type: Boolean }),
    __metadata("design:type", Boolean)
], ConnectorOauthAppViewDTO.prototype, "hasSigningSecret", void 0);
__decorate([
    ApiPropertyOptional({ description: 'When this row was last updated.', type: String, format: 'date-time', nullable: true }),
    __metadata("design:type", Object)
], ConnectorOauthAppViewDTO.prototype, "updatedAt", void 0);
__decorate([
    ApiPropertyOptional({ description: 'User who last updated this row.', type: String, format: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], ConnectorOauthAppViewDTO.prototype, "updatedByUserId", void 0);
/** Write-side DTO for creating/updating a connector OAuth app. All fields optional (PATCH semantics). */
export class UpsertConnectorOauthAppDTO {
    clientId;
    clientSecret;
    signingSecret;
    redirectUri;
    config;
    enabled;
}
__decorate([
    ApiPropertyOptional({ description: 'OAuth client id.', example: '1234567890.abcdef', type: String, minLength: 1, maxLength: 512 }),
    IsOptional(),
    IsString(),
    Length(1, 512),
    __metadata("design:type", String)
], UpsertConnectorOauthAppDTO.prototype, "clientId", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Plaintext OAuth client secret. Sent only when rotating; stored in Vault, never echoed back.', example: '<client-secret-placeholder>', type: String, minLength: 1, maxLength: 512 }),
    IsOptional(),
    IsString(),
    Length(1, 512),
    __metadata("design:type", String)
], UpsertConnectorOauthAppDTO.prototype, "clientSecret", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Plaintext webhook signing secret. Sent only when rotating; stored in Vault, never echoed back.', example: '<signing-secret-placeholder>', type: String, minLength: 1, maxLength: 512 }),
    IsOptional(),
    IsString(),
    Length(1, 512),
    __metadata("design:type", String)
], UpsertConnectorOauthAppDTO.prototype, "signingSecret", void 0);
__decorate([
    ApiPropertyOptional({ description: 'OAuth callback URL for this deployment.', example: 'http://localhost:3000/connectors/zendesk/oauth/callback', type: String }),
    IsOptional(),
    IsString()
    // require_tld:false so `http://localhost:3000/...` saves in dev.
    ,
    IsUrl({ require_tld: false, protocols: ['http', 'https'] }),
    __metadata("design:type", String)
], UpsertConnectorOauthAppDTO.prototype, "redirectUri", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Vendor-specific non-secret extras (e.g. base-URL override).', type: 'object', additionalProperties: true }),
    IsOptional(),
    IsObject(),
    __metadata("design:type", Object)
], UpsertConnectorOauthAppDTO.prototype, "config", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Disabled row = vendor treated as UNCONFIGURED (env fallback intentionally skipped).', type: Boolean }),
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], UpsertConnectorOauthAppDTO.prototype, "enabled", void 0);
