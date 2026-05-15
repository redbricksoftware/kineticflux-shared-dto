import { Column, Entity, JoinColumn, OneToOne, PrimaryColumn, UpdateDateColumn } from 'typeorm';
import { Organization } from '../../auth/organization.entity';

@Entity({ name: 'org_pro_service_configs' })
export class OrgProServiceConfig {
  @PrimaryColumn({ type: 'uuid' })
  organizationId!: string;

  @OneToOne(() => Organization, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization!: Organization;

  @Column({ type: 'numeric', precision: 10, scale: 2, nullable: true })
  rateLowPerHour!: string | null;

  @Column({ type: 'numeric', precision: 10, scale: 2, nullable: true })
  rateHighPerHour!: string | null;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date;
}
