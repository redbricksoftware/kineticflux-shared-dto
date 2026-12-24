import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  Relation,
} from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { Conversation } from './conversation.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { ConversationRoleENUM, PrincipalTypeENUM } from '../shared/enums/conversation.enum.js';

@Entity('conversation_messages')
@Index(['conversationId', 'seq'])
export class ConversationMessage {
  @ApiProperty({ type: String, format: 'uuid' })
  @PrimaryUuidV7Column()
  conversationMessageId!: string;

  @ApiProperty({ type: String, format: 'uuid' })
  @Column({ type: 'uuid', nullable: false })
  organizationId!: string;

  // The one of its conversation. The database has a foreign key only there.
  @ManyToOne(() => Organization, { nullable: false, createForeignKeyConstraints: false })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization!: Relation<Organization>;

  @ApiProperty({ type: String, format: 'uuid' })
  @Column({ type: 'uuid', nullable: false })
  conversationId!: string;

  @ManyToOne(() => Conversation, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'conversationId', referencedColumnName: 'conversationId' })
  conversation!: Relation<Conversation>;

  @ApiPropertyOptional({ type: String, format: 'uuid', nullable: true })
  @Column({ type: 'uuid', nullable: true })
  flowRunId!: string | null;

  @ApiProperty({ description: 'Monotonic per-conversation sequence' })
  @Column({ type: 'int', nullable: false })
  seq!: number;

  @ApiProperty({ enum: ConversationRoleENUM, enumName: 'ConversationRoleENUM' })
  @Column({ type: 'enum', enum: ConversationRoleENUM, enumName: 'conversation_role_enum', nullable: false })
  role!: ConversationRoleENUM;

  @ApiPropertyOptional({ type: String, nullable: true })
  @Column({ type: 'text', nullable: true })
  senderName!: string | null;

  @ApiPropertyOptional({ type: String, nullable: true })
  @Column({ type: 'text', nullable: true })
  senderPrincipalId!: string | null;

  @ApiPropertyOptional({ enum: PrincipalTypeENUM, enumName: 'PrincipalTypeENUM', nullable: true })
  @Column({ type: 'enum', enum: PrincipalTypeENUM, enumName: 'principal_type_enum', nullable: true })
  senderPrincipalType!: PrincipalTypeENUM | null;

  @ApiProperty({ type: String })
  @Column({ type: 'text', nullable: false })
  text!: string;

  @ApiPropertyOptional({ description: 'Optional rich content blocks', type: 'object', additionalProperties: true, nullable: true })
  @Column({ type: 'jsonb', nullable: true })
  contentBlocks!: Record<string, unknown>[] | null;

  @ApiProperty({ type: String, format: 'date-time' })
  @CreateDateColumn({ type: 'timestamptz', name: 'createdAt' })
  createdAt!: Date;
}
