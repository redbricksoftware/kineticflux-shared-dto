import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  Relation,
  Unique,
  UpdateDateColumn,
} from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { Flow } from '../runs/flow.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { ChannelKindENUM } from '../shared/enums/conversation.enum.js';

/** Goes with its flow and its organization. A flow in the bin keeps its conversations. */
@Entity('conversations')
@Unique('uq_conversation_org_flow_session', ['organizationId', 'flowId', 'sessionId'])
@Index(['organizationId', 'sessionId'])
@Index('ix_conversations_flow', ['flowId'])
export class Conversation {
  @ApiProperty({ type: String, format: 'uuid' })
  @PrimaryUuidV7Column()
  conversationId!: string;

  @ApiProperty({ type: String, format: 'uuid' })
  @Column({ type: 'uuid', nullable: false })
  organizationId!: string;

  @ManyToOne(() => Organization, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization!: Relation<Organization>;

  @ApiProperty({ type: String, format: 'uuid' })
  @Column({ type: 'uuid', nullable: false })
  flowId!: string;

  @ManyToOne(() => Flow, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'flowId', referencedColumnName: 'flowId' })
  flow!: Relation<Flow>;

  @ApiProperty({ description: 'Derived session key, e.g. slack:T123:C456:1717.0042' })
  @Column({ type: 'text', nullable: false })
  sessionId!: string;

  @ApiProperty({ enum: ChannelKindENUM, enumName: 'ChannelKindENUM' })
  @Column({ type: 'enum', enum: ChannelKindENUM, enumName: 'channel_kind_enum', nullable: false })
  channelKind!: ChannelKindENUM;

  @ApiProperty({ description: 'Channel-specific reply addressing', type: 'object', additionalProperties: true })
  @Column({ type: 'jsonb', nullable: false, default: () => `'{}'` })
  channelRef!: Record<string, unknown>;

  @ApiPropertyOptional({ description: 'Rolling summary of folded-off turns', type: String, nullable: true })
  @Column({ type: 'text', nullable: true })
  summary!: string | null;

  @ApiProperty({ description: 'High-water mark: messages with seq <= this are folded into summary' })
  @Column({ type: 'int', nullable: false, default: 0 })
  summarizedThroughSeq!: number;

  @ApiPropertyOptional({ type: String, format: 'date-time', nullable: true })
  @Column({ type: 'timestamptz', nullable: true })
  lastMessageAt!: Date | null;

  @ApiProperty({ type: String, format: 'date-time' })
  @CreateDateColumn({ type: 'timestamptz', name: 'createdAt' })
  createdAt!: Date;

  @ApiProperty({ type: String, format: 'date-time' })
  @UpdateDateColumn({ type: 'timestamptz', name: 'updatedAt' })
  updatedAt!: Date;
}
