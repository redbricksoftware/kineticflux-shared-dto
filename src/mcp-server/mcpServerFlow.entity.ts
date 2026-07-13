import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, Relation, UpdateDateColumn } from 'typeorm';
import { Flow } from '../runs/flow.entity.js';
import { McpServer } from './mcpServer.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { McpServerFlowKindENUM } from '../shared/enums/mcpServerFlow.enum.js';

@Index(['mcpServerId', 'flowId'], { unique: true })
// Partial-unique (mcpServerId, toolName) WHERE toolName IS NOT NULL is created in the svc migration
// (TypeORM cannot express a partial unique index portably here).
@Index(['mcpServerId', 'toolName'])
@Entity('mcp_server_flows')
export class McpServerFlow {
  @ApiProperty()
  @PrimaryUuidV7Column()
  mcpServerFlowId!: string;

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

  @ApiProperty({ enum: McpServerFlowKindENUM })
  @Column({ type: 'enum', enum: McpServerFlowKindENUM, enumName: 'mcp_server_flow_kind_enum' })
  kind!: McpServerFlowKindENUM;

  @ApiPropertyOptional({ description: 'Override tool name; NULL = default (slugified flow name at read time).' })
  @Column({ type: 'varchar', length: 64, nullable: true })
  toolName!: string | null;

  @ApiPropertyOptional({ description: 'Override tool description; NULL = default (flow description).' })
  @Column({ type: 'text', nullable: true })
  toolDescription!: string | null;

  @ApiProperty()
  @Column({ type: 'boolean', default: true })
  enabled!: boolean;

  @ApiProperty()
  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;

  @ApiProperty()
  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date;
}
