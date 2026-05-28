import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  Relation,
} from 'typeorm';
import { ApiHideProperty, ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { Organization } from '../auth/organization.entity';
import { PrimaryUuidV7Column } from '../shared/decorators';
import { StandardFields } from '../shared/models/standardField.entity';
import { AgentStatusENUM } from '../shared/enums/agent-status.enum';

@Entity('agents')
@Index(['organizationId', 'status'])
@Index(['status'])
export class Agent extends StandardFields {
  @PrimaryUuidV7Column()
  @ApiProperty()
  agentId!: string;

  @Column({ type: 'uuid' })
  @ApiProperty()
  organizationId!: string;

  @ManyToOne(() => Organization, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'organizationId' })
  organization?: Relation<Organization>;

  @Column({ type: 'text' })
  @ApiProperty()
  name!: string;

  @Column({ type: 'text', nullable: true })
  @ApiPropertyOptional()
  description?: string | null;

  @Column({ type: 'enum', enum: AgentStatusENUM })
  @ApiProperty({ enum: AgentStatusENUM })
  status!: AgentStatusENUM;

  @Column({ type: 'text', nullable: true })
  @Exclude({ toPlainOnly: true })
  @ApiHideProperty()
  registrationTokenHash?: string | null;

  @Column({ type: 'timestamptz', nullable: true })
  registrationTokenExpiresAt?: Date | null;

  @Column({ type: 'text', nullable: true })
  @Exclude({ toPlainOnly: true })
  @ApiHideProperty()
  sessionTokenHash?: string | null;

  @Column({ type: 'timestamptz', nullable: true })
  @ApiPropertyOptional()
  lastConnectedAt?: Date | null;

  @Column({ type: 'text', nullable: true })
  @ApiPropertyOptional()
  lastConnectedFromIp?: string | null;

  @Column({ type: 'timestamptz', nullable: true })
  @ApiPropertyOptional()
  lastDisconnectedAt?: Date | null;

  @Column({ type: 'int', default: 5 })
  @ApiProperty()
  runsMaxConcurrent!: number;

  @Column({ type: 'text', array: true, nullable: true })
  @ApiPropertyOptional({ type: [String] })
  egressIpAllowlist?: string[] | null;
}
