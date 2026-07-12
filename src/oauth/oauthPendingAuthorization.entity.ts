import { ApiHideProperty, ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, Relation } from 'typeorm';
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
@Entity('oauth_pending_authorizations')
export class OAuthPendingAuthorization {
  @ApiProperty({
    description: 'Pending authorization id.',
    example: '018f1a2b-3c4d-7e5f-8b9c-0d1e2f3a4b5c',
    type: String,
    format: 'uuid',
  })
  @PrimaryUuidV7Column()
  pendingAuthorizationId!: string;

  @Column({ type: 'varchar', length: 64, nullable: false })
  @Index({ unique: true })
  @Exclude({ toPlainOnly: true })
  @ApiHideProperty()
  ticketSha256!: string;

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
    description: 'PKCE code_challenge (S256).',
    example: 'E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM',
    type: String,
  })
  @Column({ type: 'varchar', length: 128 })
  codeChallenge!: string;

  @ApiProperty({
    description: 'Redirect URI to return the authorization code to.',
    example: 'https://inspector.example.com/callback',
    type: String,
  })
  @Column({ type: 'text' })
  redirectUri!: string;

  @ApiProperty({ description: 'Requested OAuth scopes.', example: ['mcp'], type: [String] })
  @Column({ type: 'jsonb' })
  scopes!: string[];

  @ApiProperty({
    description: 'Resource indicator (RFC 8707) — the MCP server URL this token is bound to.',
    example: 'https://app.kineticflux.com/mcp/hr-tools',
    type: String,
  })
  @Column({ type: 'text' })
  resource!: string;

  @ApiPropertyOptional({
    description: 'Opaque state echoed back to the client on redirect.',
    example: 'xyz',
    type: String,
    nullable: true,
  })
  @Column({ type: 'text', nullable: true })
  state!: string | null;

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
    description: 'When this pending authorization expires.',
    example: '2026-05-09T12:10:00.000Z',
    type: String,
    format: 'date-time',
  })
  @Column({ type: 'timestamptz' })
  expiresAt!: Date;

  @ApiPropertyOptional({
    description: 'When the user approved/denied this ticket; null while still pending.',
    example: null,
    type: String,
    format: 'date-time',
    nullable: true,
  })
  @Column({ type: 'timestamptz', nullable: true })
  consumedAt!: Date | null;

  @ApiProperty({
    description: 'When this pending authorization was created.',
    example: '2026-05-09T12:00:00.000Z',
    type: String,
    format: 'date-time',
  })
  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;
}
