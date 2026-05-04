import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Relation,
} from 'typeorm';
import { Organization } from '../auth/organization.entity';
import { SecretRef } from './secretRef.entity';

export enum SecretAccessActorTypeENUM {
  USER = 'USER',
  WORKER = 'WORKER',
  SYSTEM = 'SYSTEM',
}

export enum SecretAccessActionENUM {
  READ = 'READ',
  WRITE = 'WRITE',
  DELETE = 'DELETE',
  AUTH_FAILED = 'AUTH_FAILED',
}

export enum SecretAccessSourceENUM {
  SVC = 'SVC',
  RUNNER = 'RUNNER',
}

@Entity('secret_access_logs')
@Index(['organizationId', 'createdAt'])
@Index(['secretRefId', 'createdAt'])
export class SecretAccessLog {
  @PrimaryGeneratedColumn('uuid')
  accessLogId: string;

  // Nullable so platform-level operations (no owning org, e.g. Assist platform
  // API-key writes) can still be audited.
  @Column({ type: 'uuid', nullable: true })
  organizationId: string | null;

  @ManyToOne(() => Organization, { nullable: true })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization?: Relation<Organization>;

  @Column({ type: 'uuid', nullable: true })
  secretRefId?: string;

  // Loose reference: audit logs record events for refs that may not exist yet
  // (mid-create rollback), have been deleted, or never existed (AUTH_FAILED).
  @ManyToOne(() => SecretRef, {
    nullable: true,
    onDelete: 'SET NULL',
    createForeignKeyConstraints: false,
  })
  @JoinColumn({ name: 'secretRefId', referencedColumnName: 'secretRefId' })
  secretRef?: Relation<SecretRef>;

  @Column({ type: 'enum', enum: SecretAccessActorTypeENUM, nullable: false })
  actorType: SecretAccessActorTypeENUM;

  @Column({ type: 'text', nullable: false })
  actorId: string;

  @Column({ type: 'enum', enum: SecretAccessActionENUM, nullable: false })
  action: SecretAccessActionENUM;

  @Column({ type: 'enum', enum: SecretAccessSourceENUM, nullable: false })
  source: SecretAccessSourceENUM;

  @Column({ type: 'inet', nullable: true })
  ipAddress?: string;

  @Column({ type: 'boolean', nullable: false })
  succeeded: boolean;

  @Column({ type: 'text', nullable: true })
  errorReason?: string;

  @Column({ type: 'timestamptz', nullable: false, default: () => 'NOW()' })
  createdAt: Date;
}
