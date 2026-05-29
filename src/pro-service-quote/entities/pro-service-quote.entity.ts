import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  Relation,
  UpdateDateColumn,
} from 'typeorm';
import { Organization } from '../../auth/organization.entity.js';
import { User } from '../../auth/user.entity.js';
import { Flow } from '../../runs/flow.entity.js';
import { PrimaryUuidV7Column } from '../../shared/decorators/index.js';
import { QuoteStatusENUM } from '../../shared/enums/quote-status.enum.js';
import { QuoteCloseReasonENUM } from '../../shared/enums/quote-close-reason.enum.js';

@Entity({ name: 'pro_service_quotes' })
@Index('ix_pro_service_quotes_org_status_created', ['organizationId', 'status', 'createdAt'])
@Index('ix_pro_service_quotes_status_created', ['status', 'createdAt'])
@Index('ix_pro_service_quotes_flow_id', ['flowId'])
export class ProServiceQuote {
  @PrimaryUuidV7Column()
  id!: string;

  @Column({ type: 'uuid', nullable: false })
  organizationId!: string;

  @ManyToOne(() => Organization, { onDelete: 'CASCADE', nullable: false })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization!: Relation<Organization>;

  @Column({ type: 'uuid', nullable: true })
  flowId!: string | null;

  @ManyToOne(() => Flow, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'flowId', referencedColumnName: 'flowId' })
  flow!: Relation<Flow> | null;

  @Column({ type: 'uuid', nullable: false })
  requesterUserId!: string;

  @ManyToOne(() => User, { onDelete: 'RESTRICT', nullable: false })
  @JoinColumn({ name: 'requesterUserId', referencedColumnName: 'userId' })
  requester!: Relation<User>;

  @Column({ type: 'enum', enum: QuoteStatusENUM, enumName: 'quote_status_enum', default: QuoteStatusENUM.OPEN })
  status!: QuoteStatusENUM;

  @Column({ type: 'uuid', nullable: true })
  assignedAdminUserId!: string | null;

  @ManyToOne(() => User, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'assignedAdminUserId', referencedColumnName: 'userId' })
  assignedAdmin!: Relation<User> | null;

  @Column({ type: 'integer', nullable: false })
  estimatedMinutesLow!: number;

  @Column({ type: 'integer', nullable: false })
  estimatedMinutesHigh!: number;

  @Column({ type: 'numeric', precision: 10, scale: 2, nullable: true })
  rateLowPerHour!: string | null;

  @Column({ type: 'numeric', precision: 10, scale: 2, nullable: true })
  rateHighPerHour!: string | null;

  @Column({ type: 'varchar', length: 240, nullable: false })
  headlineSummary!: string;

  @Column({ type: 'text', nullable: false })
  narrative!: string;

  @Column({ type: 'text', nullable: true })
  conversationSummary!: string | null;

  @Column({ type: 'text', nullable: true })
  orgNotes!: string | null;

  @Column({ type: 'text', nullable: true })
  adminNotes!: string | null;

  @Column({ type: 'timestamptz', nullable: false })
  submittedAt!: Date;

  @Column({ type: 'timestamptz', nullable: true })
  inProgressAt!: Date | null;

  @Column({ type: 'timestamptz', nullable: true })
  closedAt!: Date | null;

  @Column({ type: 'uuid', nullable: true })
  closedByUserId!: string | null;

  @ManyToOne(() => User, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'closedByUserId', referencedColumnName: 'userId' })
  closedBy!: Relation<User> | null;

  @Column({ type: 'enum', enum: QuoteCloseReasonENUM, enumName: 'quote_close_reason_enum', nullable: true })
  closeReason!: QuoteCloseReasonENUM | null;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date;
}
