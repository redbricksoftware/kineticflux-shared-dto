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
import { Column, Entity, Index } from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
/**
 * Platform-scoped OAuth app registration for one connector vendor — one row
 * per vendor per deployment, NO organizationId. Secrets (clientId,
 * clientSecret, signingSecret) live in Vault at `credentialsVaultPath`; this
 * row carries only non-secret deployment config. Spec:
 * meta/docs/superpowers/specs/2026-08-21-connector-oauth-app-credential-store-design.md
 */
let ConnectorOauthApp = class ConnectorOauthApp {
    connectorOauthAppId;
    vendor;
    credentialsVaultPath;
    redirectUri;
    config;
    enabled;
    updatedByUserId;
    standardFields;
};
__decorate([
    ApiProperty({ description: 'Primary key.', type: String, format: 'uuid' }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], ConnectorOauthApp.prototype, "connectorOauthAppId", void 0);
__decorate([
    ApiProperty({ description: "Vendor slug ('zendesk', 'monday'). Unique — one OAuth app per vendor per deployment.", example: 'zendesk', type: String }),
    Index({ unique: true }),
    Column({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], ConnectorOauthApp.prototype, "vendor", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Vault KV suffix holding {clientId, clientSecret, signingSecret}. Never echoed.', example: 'connector-apps/zendesk', type: String, nullable: true }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], ConnectorOauthApp.prototype, "credentialsVaultPath", void 0);
__decorate([
    ApiPropertyOptional({ description: 'OAuth callback URL for this deployment.', example: 'http://localhost:3000/connectors/zendesk/oauth/callback', type: String, nullable: true }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], ConnectorOauthApp.prototype, "redirectUri", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Vendor-specific non-secret extras (e.g. base-URL override). No schema until a vendor needs one.', type: Object, nullable: true }),
    Column({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], ConnectorOauthApp.prototype, "config", void 0);
__decorate([
    ApiProperty({ description: 'Disabled row = vendor treated as UNCONFIGURED (env fallback intentionally skipped).', type: Boolean }),
    Column({ type: 'boolean', nullable: false, default: true }),
    __metadata("design:type", Boolean)
], ConnectorOauthApp.prototype, "enabled", void 0);
__decorate([
    ApiPropertyOptional({ description: 'User who last updated this row.', type: String, format: 'uuid', nullable: true }),
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], ConnectorOauthApp.prototype, "updatedByUserId", void 0);
__decorate([
    Column(() => StandardFields, { prefix: false }),
    __metadata("design:type", StandardFields)
], ConnectorOauthApp.prototype, "standardFields", void 0);
ConnectorOauthApp = __decorate([
    Entity('connector_oauth_apps')
], ConnectorOauthApp);
export { ConnectorOauthApp };
