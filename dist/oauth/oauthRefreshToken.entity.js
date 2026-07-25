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
 * A refresh token (spec C §7) — rotated on every use (CAS: the old row is
 * marked consumed and a new row is minted pointing back via
 * `rotatedFromSha256`), enabling refresh-token-reuse detection. `tokenSha256`
 * is the hash of the token handed to the client; the raw token is never
 * persisted.
 */
let OAuthRefreshToken = class OAuthRefreshToken {
    refreshTokenId;
    tokenSha256;
    clientId;
    client;
    userId;
    user;
    organizationId;
    mcpServerId;
    mcpServer;
    scopes;
    resource;
    expiresAt;
    rotatedFromSha256;
    /**
     * When this refresh token was consumed (single-use rotation). NULL while the
     * token is live; set to now() by the rotation CAS. Consumed rows are RETAINED
     * as tombstones (not deleted) until their natural `expiresAt`, so a replay of
     * a token that was already rotated any number of generations ago is still
     * detectable as reuse — closing the multi-generation evasion in SVC-SEC-112.
     * The `consumedAt IS NULL` predicate is the single-use guard on rotation and
     * the liveness filter on `peekRefreshRow`.
     */
    consumedAt;
    createdAt;
};
__decorate([
    ApiProperty({
        description: 'Refresh token id.',
        example: '018f1a2b-3c4d-7e5f-8b9c-0d1e2f3a4b5c',
        type: String,
        format: 'uuid',
    }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], OAuthRefreshToken.prototype, "refreshTokenId", void 0);
__decorate([
    Column({ type: 'varchar', length: 64, nullable: false }),
    Index({ unique: true }),
    Exclude({ toPlainOnly: true }),
    ApiHideProperty(),
    __metadata("design:type", String)
], OAuthRefreshToken.prototype, "tokenSha256", void 0);
__decorate([
    ApiProperty({
        description: 'Owning client id.',
        example: 'client_0123456789abcdef0123456789abcdef',
        type: String,
    }),
    Column({ type: 'varchar', length: 80 }),
    __metadata("design:type", String)
], OAuthRefreshToken.prototype, "clientId", void 0);
__decorate([
    ApiProperty({ description: 'Owning client (relation).', type: () => OAuthClient }),
    ManyToOne(() => OAuthClient, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'clientId', referencedColumnName: 'clientId' }),
    __metadata("design:type", Object)
], OAuthRefreshToken.prototype, "client", void 0);
__decorate([
    ApiProperty({
        description: 'User id this refresh token was issued to.',
        example: '22222222-2222-2222-2222-222222222222',
        type: String,
        format: 'uuid',
    }),
    Column({ type: 'uuid' }),
    __metadata("design:type", String)
], OAuthRefreshToken.prototype, "userId", void 0);
__decorate([
    ApiProperty({ description: 'Owning user (relation).', type: () => User }),
    ManyToOne(() => User, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'userId', referencedColumnName: 'userId' }),
    __metadata("design:type", Object)
], OAuthRefreshToken.prototype, "user", void 0);
__decorate([
    ApiProperty({
        description: 'Owning organization id (denormalized for org-scoped queries).',
        example: '11111111-1111-1111-1111-111111111111',
        type: String,
        format: 'uuid',
    }),
    Column({ type: 'uuid' }),
    __metadata("design:type", String)
], OAuthRefreshToken.prototype, "organizationId", void 0);
__decorate([
    ApiProperty({
        description: 'Target MCP server id.',
        example: '018f1a2b-3c4d-7e5f-8b9c-0d1e2f3a4b5c',
        type: String,
        format: 'uuid',
    }),
    Column({ type: 'uuid' }),
    __metadata("design:type", String)
], OAuthRefreshToken.prototype, "mcpServerId", void 0);
__decorate([
    ApiProperty({ description: 'Target MCP server (relation).', type: () => McpServer }),
    ManyToOne(() => McpServer, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'mcpServerId', referencedColumnName: 'mcpServerId' }),
    __metadata("design:type", Object)
], OAuthRefreshToken.prototype, "mcpServer", void 0);
__decorate([
    ApiProperty({ description: 'Granted OAuth scopes.', example: ['mcp'], type: [String] }),
    Column({ type: 'jsonb' }),
    __metadata("design:type", Array)
], OAuthRefreshToken.prototype, "scopes", void 0);
__decorate([
    ApiProperty({
        description: 'Resource indicator (RFC 8707) — the MCP server URL this token is bound to.',
        example: 'https://app.kineticflux.com/mcp/hr-tools',
        type: String,
    }),
    Column({ type: 'text' }),
    __metadata("design:type", String)
], OAuthRefreshToken.prototype, "resource", void 0);
__decorate([
    ApiProperty({
        description: 'When this refresh token expires.',
        example: '2026-06-08T12:00:00.000Z',
        type: String,
        format: 'date-time',
    }),
    Column({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], OAuthRefreshToken.prototype, "expiresAt", void 0);
__decorate([
    Column({ type: 'varchar', length: 64, nullable: true }),
    Exclude({ toPlainOnly: true }),
    ApiHideProperty(),
    __metadata("design:type", Object)
], OAuthRefreshToken.prototype, "rotatedFromSha256", void 0);
__decorate([
    Column({ type: 'timestamptz', nullable: true }),
    Exclude({ toPlainOnly: true }),
    ApiHideProperty(),
    __metadata("design:type", Object)
], OAuthRefreshToken.prototype, "consumedAt", void 0);
__decorate([
    ApiProperty({
        description: 'When this refresh token was minted.',
        example: '2026-05-09T12:00:00.000Z',
        type: String,
        format: 'date-time',
    }),
    CreateDateColumn({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], OAuthRefreshToken.prototype, "createdAt", void 0);
OAuthRefreshToken = __decorate([
    Entity('oauth_refresh_tokens')
], OAuthRefreshToken);
export { OAuthRefreshToken };
