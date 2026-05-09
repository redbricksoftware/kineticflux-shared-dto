import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Relation, Unique } from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { StandardFields } from '../shared/models/standardField.entity';
import { Organization } from '../auth/organization.entity';
import { SecretRef } from '../secrets/secretRef.entity';
import { Connector } from './connector.entity';

@Unique('UQ_connector_instances_org_name', ['organizationId', 'name'])
@Index('IX_connector_instances_org_connector', ['organizationId', 'connectorId'])
@Entity('connector_instances')
export class ConnectorInstance {
  @ApiProperty({ format: 'uuid' })
  @PrimaryGeneratedColumn('uuid')
  connectorInstanceId: string;

  @ApiProperty({ format: 'uuid' })
  @Index()
  @Column({ type: 'uuid', nullable: false })
  organizationId: string;

  @ManyToOne(() => Organization, { nullable: false })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization: Relation<Organization>;

  @ApiProperty({ format: 'uuid' })
  @Index()
  @Column({ type: 'uuid', nullable: false })
  connectorId: string;

  @ManyToOne(() => Connector, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'connectorId', referencedColumnName: 'connectorId' })
  connector: Relation<Connector>;

  @ApiProperty({ description: "User-facing instance name, e.g. 'Production Slack'" })
  @Column({ type: 'text', nullable: false })
  name: string;

  @ApiPropertyOptional({ format: 'uuid', description: 'Null only when connector authType = NONE' })
  @Column({ type: 'uuid', nullable: true })
  secretRefId: string | null;

  @ManyToOne(() => SecretRef, { nullable: true, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'secretRefId', referencedColumnName: 'secretRefId' })
  secretRef: Relation<SecretRef> | null;

  @ApiProperty({ description: 'Soft-disable: runs referencing a disabled instance fail at start' })
  @Column({ type: 'boolean', default: true })
  enabled: boolean;

  @ApiPropertyOptional({ description: 'Updated by engine on first vertex referencing this instance per run' })
  @Column({ type: 'timestamptz', nullable: true })
  lastUsedAt: Date | null;

  @ApiPropertyOptional({ description: 'Free-form per-vendor metadata (workspace ids, region, etc.)' })
  @Column({ type: 'jsonb', nullable: true })
  metadata: Record<string, unknown> | null;

  @Column(() => StandardFields, { prefix: false })
  standardFields: StandardFields;
}
