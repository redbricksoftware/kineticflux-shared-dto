import { Check, Column, Entity, JoinColumn, ManyToOne, PrimaryColumn, Relation, UpdateDateColumn } from 'typeorm';
import { User } from '../../auth/user.entity.js';

@Entity({ name: 'pro_service_quote_settings' })
@Check(`"id" = 'singleton'`)
export class ProServiceQuoteSettings {
  @PrimaryColumn({ type: 'text' })
  id!: 'singleton';

  @Column({ type: 'numeric', precision: 10, scale: 2, nullable: true })
  defaultRateLowPerHour!: string | null;

  @Column({ type: 'numeric', precision: 10, scale: 2, nullable: true })
  defaultRateHighPerHour!: string | null;

  @Column({ type: 'text', nullable: true })
  webhookUrl!: string | null;

  @Column({ type: 'text', nullable: true })
  webhookSecretEncrypted!: string | null;

  @Column({ type: 'uuid', nullable: true })
  updatedByUserId!: string | null;

  @ManyToOne(() => User, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'updatedByUserId', referencedColumnName: 'userId' })
  updatedBy!: Relation<User> | null;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date;
}
