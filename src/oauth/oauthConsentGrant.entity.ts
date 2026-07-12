import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, Relation } from 'typeorm';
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
@Index(['userId', 'clientId', 'mcpServerId'], { unique: true })
@Entity('oauth_consent_grants')
export class OAuthConsentGrant {
  @ApiProperty({
    description: 'Consent grant id.',
    example: '018f1a2b-3c4d-7e5f-8b9c-0d1e2f3a4b5c',
    type: String,
    format: 'uuid',
  })
  @PrimaryUuidV7Column()
  consentGrantId!: string;

  @ApiProperty({
    description: 'User id that granted consent.',
    example: '22222222-2222-2222-2222-222222222222',
    type: String,
    format: 'uuid',
  })
  @Column({ type: 'uuid' })
  userId!: string;

  @ApiProperty({ description: 'Granting user (relation).', type: () => User })
  @ManyToOne(() => User, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId', referencedColumnName: 'userId' })
  user!: Relation<User>;

  @ApiProperty({
    description: 'Client id this consent applies to.',
    example: 'client_0123456789abcdef0123456789abcdef',
    type: String,
  })
  @Column({ type: 'varchar', length: 80 })
  clientId!: string;

  @ApiProperty({ description: 'Client (relation).', type: () => OAuthClient })
  @ManyToOne(() => OAuthClient, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'clientId', referencedColumnName: 'clientId' })
  client!: Relation<OAuthClient>;

  @ApiProperty({
    description: 'MCP server this consent applies to.',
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
    description: 'Owning organization id (denormalized for org-scoped queries).',
    example: '11111111-1111-1111-1111-111111111111',
    type: String,
    format: 'uuid',
  })
  @Column({ type: 'uuid' })
  organizationId!: string;

  @ApiProperty({ description: 'Consented OAuth scopes.', example: ['mcp'], type: [String] })
  @Column({ type: 'jsonb' })
  scopes!: string[];

  @ApiProperty({
    description: 'When the user granted this consent.',
    example: '2026-05-09T12:00:00.000Z',
    type: String,
    format: 'date-time',
  })
  @Column({ type: 'timestamptz' })
  grantedAt!: Date;

  @ApiPropertyOptional({
    description: 'When the user revoked this consent, if any. A revoked grant forces the consent screen again.',
    example: null,
    type: String,
    format: 'date-time',
    nullable: true,
  })
  @Column({ type: 'timestamptz', nullable: true })
  revokedAt!: Date | null;

  @ApiProperty({
    description: 'When this consent grant row was created.',
    example: '2026-05-09T12:00:00.000Z',
    type: String,
    format: 'date-time',
  })
  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;
}
