import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, Relation, UpdateDateColumn } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { McpServerModeENUM } from '../shared/enums/mcpServer.enum.js';

/**
 * A virtual MCP server exposed by an organization — a curated, sluggable
 * subset (or complement) of the org's flows, reachable by an external MCP
 * client over the OAuth 2.1-protected MCP transport (spec D §4). This is the
 * resource-side row; the OAuth 2.1 authorization-server entities (Task 2)
 * reference it by `mcpServerId`/`slug` for audience binding.
 */
@Index(['organizationId', 'slug'], { unique: true })
@Entity('mcp_servers')
export class McpServer {
  @ApiProperty({
    description: 'MCP server id.',
    example: '018f1a2b-3c4d-7e5f-8b9c-0d1e2f3a4b5c',
    type: String,
    format: 'uuid',
  })
  @PrimaryUuidV7Column()
  mcpServerId!: string;

  @ApiProperty({
    description: 'Owning organization id (tenant boundary).',
    example: '11111111-1111-1111-1111-111111111111',
    type: String,
    format: 'uuid',
  })
  @Column({ type: 'uuid' })
  organizationId!: string;

  @ApiProperty({ description: 'Owning organization (relation).', type: () => Organization })
  @ManyToOne(() => Organization, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization!: Relation<Organization>;

  @ApiProperty({ description: 'Display name.', example: 'HR Tools', type: String })
  @Column({ type: 'varchar', length: 120 })
  name!: string;

  @ApiProperty({
    description:
      'Kebab-case URL slug, unique per organization. Must match MCP_SERVER_SLUG_REGEX and not collide ' +
      'with MCP_SERVER_RESERVED_SLUGS.',
    example: 'hr-tools',
    type: String,
  })
  @Column({ type: 'varchar', length: 64 })
  slug!: string;

  @ApiPropertyOptional({
    description: 'Optional longer description.',
    example: 'HR onboarding and offboarding flows exposed as MCP tools.',
    type: String,
    nullable: true,
  })
  @Column({ type: 'text', nullable: true })
  description!: string | null;

  @ApiProperty({
    enum: McpServerModeENUM,
    enumName: 'McpServerModeENUM',
    description:
      'SELECTED exposes only the flows explicitly attached to this server; ALL_EXCEPT exposes every ' +
      "org flow except the attached ones (an exclusion list).",
    example: McpServerModeENUM.SELECTED,
  })
  @Column({ type: 'enum', enum: McpServerModeENUM, enumName: 'mcp_server_mode_enum', default: McpServerModeENUM.SELECTED })
  mode!: McpServerModeENUM;

  @ApiProperty({
    description: 'Per-tool-call sync execution timeout, in milliseconds.',
    example: 30000,
    type: Number,
  })
  @Column({ type: 'int', default: 30000 })
  syncTimeoutMs!: number;

  @ApiProperty({ description: 'Whether this MCP server currently accepts connections.', example: true, type: Boolean })
  @Column({ type: 'boolean', default: true })
  isEnabled!: boolean;

  @ApiProperty({
    description: 'User id that created this MCP server.',
    example: '22222222-2222-2222-2222-222222222222',
    type: String,
    format: 'uuid',
  })
  @Column({ type: 'uuid' })
  createdBy!: string;

  @ApiProperty({
    description: 'When this MCP server was created.',
    example: '2026-05-09T12:00:00.000Z',
    type: String,
    format: 'date-time',
  })
  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;

  @ApiProperty({
    description: 'When this MCP server was last updated.',
    example: '2026-05-09T12:00:00.000Z',
    type: String,
    format: 'date-time',
  })
  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date;
}
