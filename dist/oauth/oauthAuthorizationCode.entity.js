var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiHideProperty, ApiProperty } from '@nestjs/swagger';
import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { Exclude } from 'class-transformer';
import { User } from '../auth/user.entity.js';
import { McpServer } from '../mcp-server/mcpServer.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { OAuthClient } from './oauthClient.entity.js';
/**
 * A minted authorization code (spec C §6) — issued once the user approves an
 * `OAuthPendingAuthorization`, single-use, exchanged at the token endpoint
 * for an access + refresh token pair. `codeSha256` is the hash of the code
 * handed to the client; the raw code is never persisted.
 */
let OAuthAuthorizationCode = class OAuthAuthorizationCode {
    authorizationCodeId;
    codeSha256;
    clientId;
    client;
    userId;
    user;
    organizationId;
    mcpServerId;
    mcpServer;
    codeChallenge;
    redirectUri;
    scopes;
    resource;
    expiresAt;
    createdAt;
};
__decorate([
    ApiProperty({
        description: 'Authorization code id.',
        example: '018f1a2b-3c4d-7e5f-8b9c-0d1e2f3a4b5c',
        type: String,
        format: 'uuid',
    }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], OAuthAuthorizationCode.prototype, "authorizationCodeId", void 0);
__decorate([
    Column({ type: 'varchar', length: 64, nullable: false }),
    Index({ unique: true }),
    Exclude({ toPlainOnly: true }),
    ApiHideProperty(),
    __metadata("design:type", String)
], OAuthAuthorizationCode.prototype, "codeSha256", void 0);
__decorate([
    ApiProperty({
        description: 'Requesting client id.',
        example: 'client_0123456789abcdef0123456789abcdef',
        type: String,
    }),
    Column({ type: 'varchar', length: 80 }),
    __metadata("design:type", String)
], OAuthAuthorizationCode.prototype, "clientId", void 0);
__decorate([
    ApiProperty({ description: 'Requesting client (relation).', type: () => OAuthClient }),
    ManyToOne(() => OAuthClient, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'clientId', referencedColumnName: 'clientId' }),
    __metadata("design:type", Object)
], OAuthAuthorizationCode.prototype, "client", void 0);
__decorate([
    ApiProperty({
        description: 'User id that approved the authorization.',
        example: '22222222-2222-2222-2222-222222222222',
        type: String,
        format: 'uuid',
    }),
    Column({ type: 'uuid' }),
    __metadata("design:type", String)
], OAuthAuthorizationCode.prototype, "userId", void 0);
__decorate([
    ApiProperty({ description: 'Approving user (relation).', type: () => User }),
    ManyToOne(() => User, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'userId', referencedColumnName: 'userId' }),
    __metadata("design:type", Object)
], OAuthAuthorizationCode.prototype, "user", void 0);
__decorate([
    ApiProperty({
        description: 'Owning organization id (denormalized for org-scoped queries).',
        example: '11111111-1111-1111-1111-111111111111',
        type: String,
        format: 'uuid',
    }),
    Column({ type: 'uuid' }),
    __metadata("design:type", String)
], OAuthAuthorizationCode.prototype, "organizationId", void 0);
__decorate([
    ApiProperty({
        description: 'Target MCP server id.',
        example: '018f1a2b-3c4d-7e5f-8b9c-0d1e2f3a4b5c',
        type: String,
        format: 'uuid',
    }),
    Column({ type: 'uuid' }),
    __metadata("design:type", String)
], OAuthAuthorizationCode.prototype, "mcpServerId", void 0);
__decorate([
    ApiProperty({ description: 'Target MCP server (relation).', type: () => McpServer }),
    ManyToOne(() => McpServer, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'mcpServerId', referencedColumnName: 'mcpServerId' }),
    __metadata("design:type", Object)
], OAuthAuthorizationCode.prototype, "mcpServer", void 0);
__decorate([
    ApiProperty({
        description: 'PKCE code_challenge (S256) — verified against the token request code_verifier.',
        example: 'E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM',
        type: String,
    }),
    Column({ type: 'varchar', length: 128 }),
    __metadata("design:type", String)
], OAuthAuthorizationCode.prototype, "codeChallenge", void 0);
__decorate([
    ApiProperty({
        description: 'Redirect URI the code was issued to — must match the token request exactly.',
        example: 'https://inspector.example.com/callback',
        type: String,
    }),
    Column({ type: 'text' }),
    __metadata("design:type", String)
], OAuthAuthorizationCode.prototype, "redirectUri", void 0);
__decorate([
    ApiProperty({ description: 'Granted OAuth scopes.', example: ['mcp'], type: [String] }),
    Column({ type: 'jsonb' }),
    __metadata("design:type", Array)
], OAuthAuthorizationCode.prototype, "scopes", void 0);
__decorate([
    ApiProperty({
        description: 'Resource indicator (RFC 8707) — the MCP server URL this token is bound to.',
        example: 'https://app.kineticflux.com/mcp/hr-tools',
        type: String,
    }),
    Column({ type: 'text' }),
    __metadata("design:type", String)
], OAuthAuthorizationCode.prototype, "resource", void 0);
__decorate([
    ApiProperty({
        description: 'When this authorization code expires (short-lived, typically 60s).',
        example: '2026-05-09T12:01:00.000Z',
        type: String,
        format: 'date-time',
    }),
    Column({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], OAuthAuthorizationCode.prototype, "expiresAt", void 0);
__decorate([
    ApiProperty({
        description: 'When this authorization code was minted.',
        example: '2026-05-09T12:00:00.000Z',
        type: String,
        format: 'date-time',
    }),
    CreateDateColumn({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], OAuthAuthorizationCode.prototype, "createdAt", void 0);
OAuthAuthorizationCode = __decorate([
    Entity('oauth_authorization_codes')
], OAuthAuthorizationCode);
export { OAuthAuthorizationCode };
