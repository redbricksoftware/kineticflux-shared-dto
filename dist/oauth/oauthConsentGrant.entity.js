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
import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { User } from '../auth/user.entity.js';
import { McpServer } from '../mcp-server/mcpServer.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { OAuthClient } from './oauthClient.entity.js';
/**
 * A user's standing consent for a client to act against a given MCP server
 * (spec C §6) — checked on subsequent authorization requests so the consent
 * screen is skipped once granted, until `revokedAt` is set. One row per
 * (user, client, mcpServer) triple.
 */
let OAuthConsentGrant = class OAuthConsentGrant {
    consentGrantId;
    userId;
    user;
    clientId;
    client;
    mcpServerId;
    mcpServer;
    organizationId;
    scopes;
    grantedAt;
    revokedAt;
    createdAt;
};
__decorate([
    ApiProperty({
        description: 'Consent grant id.',
        example: '018f1a2b-3c4d-7e5f-8b9c-0d1e2f3a4b5c',
        type: String,
        format: 'uuid',
    }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], OAuthConsentGrant.prototype, "consentGrantId", void 0);
__decorate([
    ApiProperty({
        description: 'User id that granted consent.',
        example: '22222222-2222-2222-2222-222222222222',
        type: String,
        format: 'uuid',
    }),
    Column({ type: 'uuid' }),
    __metadata("design:type", String)
], OAuthConsentGrant.prototype, "userId", void 0);
__decorate([
    ApiProperty({ description: 'Granting user (relation).', type: () => User }),
    ManyToOne(() => User, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'userId', referencedColumnName: 'userId' }),
    __metadata("design:type", Object)
], OAuthConsentGrant.prototype, "user", void 0);
__decorate([
    ApiProperty({
        description: 'Client id this consent applies to.',
        example: 'client_0123456789abcdef0123456789abcdef',
        type: String,
    }),
    Column({ type: 'varchar', length: 80 }),
    __metadata("design:type", String)
], OAuthConsentGrant.prototype, "clientId", void 0);
__decorate([
    ApiProperty({ description: 'Client (relation).', type: () => OAuthClient }),
    ManyToOne(() => OAuthClient, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'clientId', referencedColumnName: 'clientId' }),
    __metadata("design:type", Object)
], OAuthConsentGrant.prototype, "client", void 0);
__decorate([
    ApiProperty({
        description: 'MCP server this consent applies to.',
        example: '018f1a2b-3c4d-7e5f-8b9c-0d1e2f3a4b5c',
        type: String,
        format: 'uuid',
    }),
    Column({ type: 'uuid' }),
    __metadata("design:type", String)
], OAuthConsentGrant.prototype, "mcpServerId", void 0);
__decorate([
    ApiProperty({ description: 'Target MCP server (relation).', type: () => McpServer }),
    ManyToOne(() => McpServer, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'mcpServerId', referencedColumnName: 'mcpServerId' }),
    __metadata("design:type", Object)
], OAuthConsentGrant.prototype, "mcpServer", void 0);
__decorate([
    ApiProperty({
        description: 'Owning organization id (denormalized for org-scoped queries).',
        example: '11111111-1111-1111-1111-111111111111',
        type: String,
        format: 'uuid',
    }),
    Column({ type: 'uuid' }),
    __metadata("design:type", String)
], OAuthConsentGrant.prototype, "organizationId", void 0);
__decorate([
    ApiProperty({ description: 'Consented OAuth scopes.', example: ['mcp'], type: [String] }),
    Column({ type: 'jsonb' }),
    __metadata("design:type", Array)
], OAuthConsentGrant.prototype, "scopes", void 0);
__decorate([
    ApiProperty({
        description: 'When the user granted this consent.',
        example: '2026-05-09T12:00:00.000Z',
        type: String,
        format: 'date-time',
    }),
    Column({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], OAuthConsentGrant.prototype, "grantedAt", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'When the user revoked this consent, if any. A revoked grant forces the consent screen again.',
        example: null,
        type: String,
        format: 'date-time',
        nullable: true,
    }),
    Column({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], OAuthConsentGrant.prototype, "revokedAt", void 0);
__decorate([
    ApiProperty({
        description: 'When this consent grant row was created.',
        example: '2026-05-09T12:00:00.000Z',
        type: String,
        format: 'date-time',
    }),
    CreateDateColumn({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], OAuthConsentGrant.prototype, "createdAt", void 0);
OAuthConsentGrant = __decorate([
    Index(['userId', 'clientId', 'mcpServerId'], { unique: true }),
    Entity('oauth_consent_grants')
], OAuthConsentGrant);
export { OAuthConsentGrant };
