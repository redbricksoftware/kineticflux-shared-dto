var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiHideProperty, ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { Exclude } from 'class-transformer';
import { McpServer } from '../mcp-server/mcpServer.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { OAuthClient } from './oauthClient.entity.js';
/**
 * A single in-flight authorization_code + PKCE flow (spec C §6) — the
 * consent-ticket row created when the AS shows the user a consent screen,
 * consumed exactly once when the user approves or denies. `ticketSha256` is
 * the hash of the opaque ticket handed to the consent-page redirect; the raw
 * ticket is never persisted.
 */
let OAuthPendingAuthorization = class OAuthPendingAuthorization {
    pendingAuthorizationId;
    ticketSha256;
    clientId;
    client;
    codeChallenge;
    redirectUri;
    scopes;
    resource;
    state;
    organizationId;
    mcpServerId;
    mcpServer;
    expiresAt;
    consumedAt;
    createdAt;
};
__decorate([
    ApiProperty({
        description: 'Pending authorization id.',
        example: '018f1a2b-3c4d-7e5f-8b9c-0d1e2f3a4b5c',
        type: String,
        format: 'uuid',
    }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], OAuthPendingAuthorization.prototype, "pendingAuthorizationId", void 0);
__decorate([
    Column({ type: 'varchar', length: 64, nullable: false }),
    Index({ unique: true }),
    Exclude({ toPlainOnly: true }),
    ApiHideProperty(),
    __metadata("design:type", String)
], OAuthPendingAuthorization.prototype, "ticketSha256", void 0);
__decorate([
    ApiProperty({
        description: 'Requesting client id.',
        example: 'client_0123456789abcdef0123456789abcdef',
        type: String,
    }),
    Column({ type: 'varchar', length: 80 }),
    __metadata("design:type", String)
], OAuthPendingAuthorization.prototype, "clientId", void 0);
__decorate([
    ApiProperty({ description: 'Requesting client (relation).', type: () => OAuthClient }),
    ManyToOne(() => OAuthClient, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'clientId', referencedColumnName: 'clientId' }),
    __metadata("design:type", Object)
], OAuthPendingAuthorization.prototype, "client", void 0);
__decorate([
    ApiProperty({
        description: 'PKCE code_challenge (S256).',
        example: 'E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM',
        type: String,
    }),
    Column({ type: 'varchar', length: 128 }),
    __metadata("design:type", String)
], OAuthPendingAuthorization.prototype, "codeChallenge", void 0);
__decorate([
    ApiProperty({
        description: 'Redirect URI to return the authorization code to.',
        example: 'https://inspector.example.com/callback',
        type: String,
    }),
    Column({ type: 'text' }),
    __metadata("design:type", String)
], OAuthPendingAuthorization.prototype, "redirectUri", void 0);
__decorate([
    ApiProperty({ description: 'Requested OAuth scopes.', example: ['mcp'], type: [String] }),
    Column({ type: 'jsonb' }),
    __metadata("design:type", Array)
], OAuthPendingAuthorization.prototype, "scopes", void 0);
__decorate([
    ApiProperty({
        description: 'Resource indicator (RFC 8707) — the MCP server URL this token is bound to.',
        example: 'https://app.kineticflux.com/mcp/hr-tools',
        type: String,
    }),
    Column({ type: 'text' }),
    __metadata("design:type", String)
], OAuthPendingAuthorization.prototype, "resource", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Opaque state echoed back to the client on redirect.',
        example: 'xyz',
        type: String,
        nullable: true,
    }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], OAuthPendingAuthorization.prototype, "state", void 0);
__decorate([
    ApiProperty({
        description: 'Owning organization id (denormalized for org-scoped queries).',
        example: '11111111-1111-1111-1111-111111111111',
        type: String,
        format: 'uuid',
    }),
    Column({ type: 'uuid' }),
    __metadata("design:type", String)
], OAuthPendingAuthorization.prototype, "organizationId", void 0);
__decorate([
    ApiProperty({
        description: 'Target MCP server id.',
        example: '018f1a2b-3c4d-7e5f-8b9c-0d1e2f3a4b5c',
        type: String,
        format: 'uuid',
    }),
    Column({ type: 'uuid' }),
    __metadata("design:type", String)
], OAuthPendingAuthorization.prototype, "mcpServerId", void 0);
__decorate([
    ApiProperty({ description: 'Target MCP server (relation).', type: () => McpServer }),
    ManyToOne(() => McpServer, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'mcpServerId', referencedColumnName: 'mcpServerId' }),
    __metadata("design:type", Object)
], OAuthPendingAuthorization.prototype, "mcpServer", void 0);
__decorate([
    ApiProperty({
        description: 'When this pending authorization expires.',
        example: '2026-05-09T12:10:00.000Z',
        type: String,
        format: 'date-time',
    }),
    Column({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], OAuthPendingAuthorization.prototype, "expiresAt", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'When the user approved/denied this ticket; null while still pending.',
        example: null,
        type: String,
        format: 'date-time',
        nullable: true,
    }),
    Column({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], OAuthPendingAuthorization.prototype, "consumedAt", void 0);
__decorate([
    ApiProperty({
        description: 'When this pending authorization was created.',
        example: '2026-05-09T12:00:00.000Z',
        type: String,
        format: 'date-time',
    }),
    CreateDateColumn({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], OAuthPendingAuthorization.prototype, "createdAt", void 0);
OAuthPendingAuthorization = __decorate([
    Entity('oauth_pending_authorizations')
], OAuthPendingAuthorization);
export { OAuthPendingAuthorization };
