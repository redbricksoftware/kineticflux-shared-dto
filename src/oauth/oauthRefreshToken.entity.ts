import { ApiHideProperty, ApiProperty } from '@nestjs/swagger';
import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, Relation } from 'typeorm';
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
@Entity('oauth_refresh_tokens')
export class OAuthRefreshToken {
  @ApiProperty({
    description: 'Refresh token id.',
    example: '018f1a2b-3c4d-7e5f-8b9c-0d1e2f3a4b5c',
    type: String,
    format: 'uuid',
  })
  @PrimaryUuidV7Column()
  refreshTokenId!: string;

  @Column({ type: 'varchar', length: 64, nullable: false })
  @Index({ unique: true })
  @Exclude({ toPlainOnly: true })
  @ApiHideProperty()
  tokenSha256!: string;

  @ApiProperty({
    description: 'Owning client id.',
    example: 'client_0123456789abcdef0123456789abcdef',
    type: String,
  })
  @Column({ type: 'varchar', length: 80 })
  clientId!: string;

  @ApiProperty({ description: 'Owning client (relation).', type: () => OAuthClient })
  @ManyToOne(() => OAuthClient, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'clientId', referencedColumnName: 'clientId' })
  client!: Relation<OAuthClient>;

  @ApiProperty({
    description: 'User id this refresh token was issued to.',
    example: '22222222-2222-2222-2222-222222222222',
    type: String,
    format: 'uuid',
  })
  @Column({ type: 'uuid' })
  userId!: string;

  @ApiProperty({ description: 'Owning user (relation).', type: () => User })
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
    description: 'When this refresh token expires.',
    example: '2026-06-08T12:00:00.000Z',
    type: String,
    format: 'date-time',
  })
  @Column({ type: 'timestamptz' })
  expiresAt!: Date;

  @Column({ type: 'varchar', length: 64, nullable: true })
  @Exclude({ toPlainOnly: true })
  @ApiHideProperty()
  rotatedFromSha256!: string | null;

  /**
   * When this refresh token was consumed (single-use rotation). NULL while the
   * token is live; set to now() by the rotation CAS. Consumed rows are RETAINED
   * as tombstones (not deleted) until their natural `expiresAt`, so a replay of
   * a token that was already rotated any number of generations ago is still
   * detectable as reuse — closing the multi-generation evasion in SVC-SEC-112.
   * The `consumedAt IS NULL` predicate is the single-use guard on rotation and
   * the liveness filter on `peekRefreshRow`.
   */
  @Column({ type: 'timestamptz', nullable: true })
  @Exclude({ toPlainOnly: true })
  @ApiHideProperty()
  consumedAt!: Date | null;

  @ApiProperty({
    description: 'When this refresh token was minted.',
    example: '2026-05-09T12:00:00.000Z',
    type: String,
    format: 'date-time',
  })
  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;
}
