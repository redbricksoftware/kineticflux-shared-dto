import { Column, Entity, JoinColumn, ManyToOne, PrimaryColumn, UpdateDateColumn } from 'typeorm';
import { User } from '../../auth/user.entity';

@Entity({ name: 'component_integration_minutes' })
export class ComponentIntegrationMinutes {
  @PrimaryColumn({ type: 'text' })
  componentName!: string;

  @Column({ type: 'integer', nullable: false })
  minutesLow!: number;

  @Column({ type: 'integer', nullable: false })
  minutesHigh!: number;

  @Column({ type: 'uuid', nullable: true })
  updatedByUserId!: string | null;

  @ManyToOne(() => User, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'updatedByUserId', referencedColumnName: 'userId' })
  updatedBy!: User | null;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date;
}
