import { ApiHideProperty, ApiProperty } from '@nestjs/swagger';
import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, Relation } from 'typeorm';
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
@Entity('oauth_authorization_codes')
export class OAuthAuthorizationCode {
  @ApiProperty({
    description: 'Authorization code id.',
    example: '018f1a2b-3c4d-7e5f-8b9c-0d1e2f3a4b5c',
    type: String,
    format: 'uuid',
  })
  @PrimaryUuidV7Column()
  authorizationCodeId!: string;

  @Column({ type: 'varchar', length: 64, nullable: false })
  @Index({ unique: true })
  @Exclude({ toPlainOnly: true })
  @ApiHideProperty()
  codeSha256!: string;

  @ApiProperty({
    description: 'Requesting client id.',
    example: 'client_0123456789abcdef0123456789abcdef',
    type: String,
  })
  @Column({ type: 'varchar', length: 80 })
  clientId!: string;

  @ApiProperty({ description: 'Requesting client (relation).', type: () => OAuthClient })
  @ManyToOne(() => OAuthClient, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'clientId', referencedColumnName: 'clientId' })
  client!: Relation<OAuthClient>;

  @ApiProperty({
    description: 'User id that approved the authorization.',
    example: '22222222-2222-2222-2222-222222222222',
    type: String,
    format: 'uuid',
  })
  @Column({ type: 'uuid' })
  userId!: string;

  @ApiProperty({ description: 'Approving user (relation).', type: () => User })
  @ManyToOne(() => User, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId', referencedColumnName: 'userId' })
  user!: Relation<User>;

  @ApiProperty({
    description: 'Owning organization id (denormalized for org-scoped queries).',
    example: '11111111-1111-1111-1111-111111111111',
    type: String,
    format: 'uuid',
  })
  @Column({ type: 'uuid' })
  organizationId!: string;

  @ApiProperty({
    description: 'Target MCP server id.',
    example: '018f1a2b-3c4d-7e5f-8b9c-0d1e2f3a4b5c',
    type: String,
    format: 'uuid',
  })
  @Column({ type: 'uuid' })
  mcpServerId!: string;

  @ApiProperty({ description: 'Target MCP server (relation).', type: () => McpServer })
  @ManyToOne(() => McpServer, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'mcpServerId', referencedColumnName: 'mcpServerId' })
  mcpServer!: Relation<McpServer>;

  @ApiProperty({
    description: 'PKCE code_challenge (S256) — verified against the token request code_verifier.',
    example: 'E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM',
    type: String,
  })
  @Column({ type: 'varchar', length: 128 })
  codeChallenge!: string;

  @ApiProperty({
    description: 'Redirect URI the code was issued to — must match the token request exactly.',
    example: 'https://inspector.example.com/callback',
    type: String,
  })
  @Column({ type: 'text' })
  redirectUri!: string;

  @ApiProperty({ description: 'Granted OAuth scopes.', example: ['mcp'], type: [String] })
  @Column({ type: 'jsonb' })
  scopes!: string[];

  @ApiProperty({
    description: 'Resource indicator (RFC 8707) — the MCP server URL this token is bound to.',
    example: 'https://app.kineticflux.com/mcp/hr-tools',
    type: String,
  })
  @Column({ type: 'text' })
  resource!: string;

  @ApiProperty({
    description: 'When this authorization code expires (short-lived, typically 60s).',
    example: '2026-05-09T12:01:00.000Z',
    type: String,
    format: 'date-time',
  })
  @Column({ type: 'timestamptz' })
  expiresAt!: Date;

  @ApiProperty({
    description: 'When this authorization code was minted.',
    example: '2026-05-09T12:00:00.000Z',
    type: String,
    format: 'date-time',
  })
  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;
}
