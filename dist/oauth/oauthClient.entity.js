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
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryColumn } from 'typeorm';
import { Exclude } from 'class-transformer';
import { Organization } from '../auth/organization.entity.js';
import { McpServer } from '../mcp-server/mcpServer.entity.js';
import { OAuthClientKindENUM } from '../shared/enums/oauthClient.enum.js';
/**
 * OAuth 2.1 client registration (spec C §5). `clientId` is a human-legible
 * `client_<32hex>` string, not a uuid, so it can be embedded directly in
 * OAuth wire responses without a lookup hop. DYNAMIC rows are self-registered
 * via RFC 7591 (public client, no secret); CONFIDENTIAL rows are
 * admin-provisioned and hold a hashed secret for the client_credentials
 * grant.
 */
let OAuthClient = class OAuthClient {
    clientId;
    clientSecretHash;
    clientSecretExpiresAt;
    clientName;
    redirectUris;
    grantTypes;
    tokenEndpointAuthMethod;
    scope;
    kind;
    organizationId;
    organization;
    mcpServerId;
    mcpServer;
    createdBy;
    lastUsedAt;
    disabledAt;
    createdAt;
};
__decorate([
    ApiProperty({
        description: 'Client id (format client_<32hex>).',
        example: 'client_0123456789abcdef0123456789abcdef',
        type: String,
    }),
    PrimaryColumn({ type: 'varchar', length: 80 }),
    __metadata("design:type", String)
], OAuthClient.prototype, "clientId", void 0);
__decorate([
    Column({ type: 'text', nullable: true }),
    Exclude({ toPlainOnly: true }),
    ApiHideProperty(),
    __metadata("design:type", Object)
], OAuthClient.prototype, "clientSecretHash", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'When the client secret expires, if ever.',
        example: null,
        type: String,
        format: 'date-time',
        nullable: true,
    }),
    Column({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], OAuthClient.prototype, "clientSecretExpiresAt", void 0);
__decorate([
    ApiProperty({ description: 'Client display name.', example: 'MCP Inspector', type: String }),
    Column({ type: 'varchar', length: 255 }),
    __metadata("design:type", String)
], OAuthClient.prototype, "clientName", void 0);
__decorate([
    ApiProperty({
        description: 'Allowed redirect URIs for the authorization_code grant.',
        example: ['https://inspector.example.com/callback'],
        type: [String],
    }),
    Column({ type: 'jsonb' }),
    __metadata("design:type", Array)
], OAuthClient.prototype, "redirectUris", void 0);
__decorate([
    ApiProperty({
        description: 'Grant types this client is permitted to use.',
        example: ['authorization_code', 'refresh_token'],
        type: [String],
    }),
    Column({ type: 'jsonb' }),
    __metadata("design:type", Array)
], OAuthClient.prototype, "grantTypes", void 0);
__decorate([
    ApiProperty({
        description: 'Token endpoint client authentication method.',
        example: 'client_secret_basic',
        type: String,
    }),
    Column({ type: 'varchar', length: 40 }),
    __metadata("design:type", String)
], OAuthClient.prototype, "tokenEndpointAuthMethod", void 0);
__decorate([
    ApiProperty({ description: 'Space-delimited OAuth scope.', example: 'mcp', type: String, default: 'mcp' }),
    Column({ type: 'varchar', length: 255, default: 'mcp' }),
    __metadata("design:type", String)
], OAuthClient.prototype, "scope", void 0);
__decorate([
    ApiProperty({
        enum: OAuthClientKindENUM,
        enumName: 'OAuthClientKindENUM',
        description: 'DYNAMIC = RFC 7591 self-registered public client (no secret). CONFIDENTIAL = admin-provisioned, holds a hashed secret.',
        example: OAuthClientKindENUM.DYNAMIC,
    }),
    Column({ type: 'enum', enum: OAuthClientKindENUM, enumName: 'oauth_client_kind_enum', nullable: false }),
    __metadata("design:type", String)
], OAuthClient.prototype, "kind", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Owning organization id, if this client is org-scoped.',
        example: '11111111-1111-1111-1111-111111111111',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], OAuthClient.prototype, "organizationId", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Owning organization (relation).', type: () => Organization }),
    ManyToOne(() => Organization, { nullable: true, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], OAuthClient.prototype, "organization", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'MCP server this client was registered against, if any.',
        example: '018f1a2b-3c4d-7e5f-8b9c-0d1e2f3a4b5c',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], OAuthClient.prototype, "mcpServerId", void 0);
__decorate([
    ApiPropertyOptional({ description: 'MCP server (relation).', type: () => McpServer }),
    ManyToOne(() => McpServer, { nullable: true, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'mcpServerId', referencedColumnName: 'mcpServerId' }),
    __metadata("design:type", Object)
], OAuthClient.prototype, "mcpServer", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'User id that provisioned this client (CONFIDENTIAL clients only).',
        example: '22222222-2222-2222-2222-222222222222',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], OAuthClient.prototype, "createdBy", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Last time this client successfully used a token endpoint grant.',
        example: null,
        type: String,
        format: 'date-time',
        nullable: true,
    }),
    Column({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], OAuthClient.prototype, "lastUsedAt", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'When this client was disabled, if any. Disabled clients fail every grant.',
        example: null,
        type: String,
        format: 'date-time',
        nullable: true,
    }),
    Column({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], OAuthClient.prototype, "disabledAt", void 0);
__decorate([
    ApiProperty({
        description: 'When this client was registered.',
        example: '2026-05-09T12:00:00.000Z',
        type: String,
        format: 'date-time',
    }),
    CreateDateColumn({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], OAuthClient.prototype, "createdAt", void 0);
OAuthClient = __decorate([
    Entity('oauth_clients')
], OAuthClient);
export { OAuthClient };
