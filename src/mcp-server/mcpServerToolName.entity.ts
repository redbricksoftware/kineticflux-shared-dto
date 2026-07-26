import { ApiProperty } from '@nestjs/swagger';
import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, Relation, UpdateDateColumn } from 'typeorm';
import { Flow } from '../runs/flow.entity.js';
import { McpServer } from './mcpServer.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';

/**
 * Sticky auto-assigned MCP tool name for one (server, flow) pairing.
 *
 * WHY A SEPARATE TABLE FROM `mcp_server_flows`: that table carries MEMBERSHIP
 * (INCLUDE/EXCLUDE + `enabled`) and the admin's explicit `toolName` OVERRIDE.
 * A name reservation is neither — it must exist for flows that have no
 * membership row at all (every ALL_EXCEPT-mode candidate), and materialising
 * rows there to hold a name would silently make those flows members the moment
 * the server flipped to SELECTED mode, and would surface them as "assigned" in
 * the admin flow picker. Reservations therefore live on their own.
 *
 * WHY IT EXISTS AT ALL: without persistence the toolset builder assigns de-dup
 * suffixes positionally, so a flow re-entering the toolset (fixed + republished,
 * un-excluded) can RESHUFFLE the names already handed to MCP clients. Once a
 * name is reserved here it never shifts because of another flow's membership
 * change. Reservations are held even while the flow is currently ineligible,
 * precisely so the name is still waiting when it comes back.
 *
 * Lifecycle: written lazily by `McpServerToolsetService.resolveToolset` the
 * first time a flow resolves to a name on this server, deleted when the admin
 * sets an explicit `toolName` override (the override becomes the stable name),
 * and CASCADE-removed with either the server or the flow.
 */
@Index(['mcpServerId', 'flowId'], { unique: true })
@Index(['mcpServerId', 'toolName'], { unique: true })
@Entity('mcp_server_tool_names')
export class McpServerToolName {
  @ApiProperty()
  @PrimaryUuidV7Column()
  mcpServerToolNameId!: string;

  @ApiProperty()
  @Column({ type: 'uuid' })
  mcpServerId!: string;

  @ManyToOne(() => McpServer, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'mcpServerId', referencedColumnName: 'mcpServerId' })
  mcpServer!: Relation<McpServer>;

  @ApiProperty()
  @Column({ type: 'uuid' })
  flowId!: string;

  @ManyToOne(() => Flow, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'flowId', referencedColumnName: 'flowId' })
  flow!: Relation<Flow>;

  @ApiProperty({ description: 'The auto-assigned tool name this flow keeps on this server. NOT NULL — a row exists only once a name is assigned.' })
  @Column({ type: 'varchar', length: 64 })
  toolName!: string;

  @ApiProperty()
  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;

  @ApiProperty()
  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date;
}
