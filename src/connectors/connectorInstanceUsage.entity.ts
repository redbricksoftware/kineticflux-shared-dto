import { ApiProperty } from '@nestjs/swagger';
import { Column, Entity, Index, JoinColumn, ManyToOne, Relation, Unique } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { Flow } from '../runs/flow.entity.js';
import { FlowVersion } from '../runs/flowVersion.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { ConnectorInstance } from './connectorInstance.entity.js';

@Index('IX_connector_instance_usages_org_instance', ['organizationId', 'connectorInstanceId'])
// M5: standalone (flowVersionId) dropped — @Unique(['flowVersionId','vertexId','connectorInstanceId'])
// provides a flowVersionId-prefix btree that serves lookups + the CASCADE delete-check.
// One step can use several connections: a RAG step has one for the embedding and one for the store.
@Unique('UQ_connector_instance_usages_version_vertex_instance', ['flowVersionId', 'vertexId', 'connectorInstanceId'])
@Entity('connector_instance_usages')
export class ConnectorInstanceUsage {
  @ApiProperty({
    description: 'Connector instance usage primary key (UUID v7).',
    example: 'aa11bb22-cc33-dd44-ee55-ff6677889900',
    type: String,
    format: 'uuid',
  })
  @PrimaryUuidV7Column()
  connectorInstanceUsageId!: string;

  @ApiProperty({
    description: 'Owning organization id (denormalized from ConnectorInstance.organizationId for tenant scoping).',
    example: '11111111-2222-3333-4444-555555555555',
    type: String,
    format: 'uuid',
  })
  @Column({ type: 'uuid', nullable: false })
  organizationId!: string;

  @ManyToOne(() => Organization, { nullable: false })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization!: Relation<Organization>;

  @ApiProperty({
    description: 'Connector instance referenced by the vertex.',
    example: '6f1e2d3c-4b5a-4c6d-8e7f-0a1b2c3d4e5f',
    type: String,
    format: 'uuid',
  })
  // M2: index the RESTRICT FK to connector_instances — delete-check + the
  // "where is this instance used" reverse lookup. The (organizationId,
  // connectorInstanceId) composite leads with org, so it can't serve this.
  @Index()
  @Column({ type: 'uuid', nullable: false })
  connectorInstanceId!: string;

  @ManyToOne(() => ConnectorInstance, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'connectorInstanceId', referencedColumnName: 'connectorInstanceId' })
  connectorInstance!: Relation<ConnectorInstance>;

  @ApiProperty({
    description: 'Flow that contains the vertex.',
    example: '22222222-3333-4444-5555-666666666666',
    type: String,
    format: 'uuid',
  })
  // M2: index the CASCADE FK to flows so deleting a flow doesn't seq-scan this
  // table on the cascade.
  @Index()
  @Column({ type: 'uuid', nullable: false })
  flowId!: string;

  @ManyToOne(() => Flow, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'flowId', referencedColumnName: 'flowId' })
  flow!: Relation<Flow>;

  @ApiProperty({
    description: 'Flow version that contains the vertex. Junction rows are immutable per version — a new draft save inserts new rows.',
    example: '33333333-4444-5555-6666-777777777777',
    type: String,
    format: 'uuid',
  })
  @Column({ type: 'uuid', nullable: false })
  flowVersionId!: string;

  @ManyToOne(() => FlowVersion, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'flowVersionId', referencedColumnName: 'flowVersionId' })
  flowVersion!: Relation<FlowVersion>;

  @ApiProperty({
    description: 'xyflow node id of the vertex that references the connector instance.',
    example: 'node-1234',
    type: String,
  })
  @Column({ type: 'text', nullable: false })
  vertexId!: string;

  @ApiProperty({
    description: 'Vertex display label (data.label) captured at sync time; falls back to vertexId when label is absent.',
    example: 'S3 Upload',
    type: String,
  })
  @Column({ type: 'text', nullable: false })
  vertexName!: string;

  @Column(() => StandardFields, { prefix: false })
  standardFields!: StandardFields;
}
