import { ApiProperty } from '@nestjs/swagger';
import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  Relation,
  Unique,
} from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { Flow } from '../runs/flow.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { SecretRef } from './secretRef.entity.js';

@Index('IX_flow_secret_bindings_secretRef_flow', ['secretRefId', 'flowId'])
@Unique('UQ_flow_secret_bindings_flow_node_field', ['flowId', 'nodeId', 'fieldPath'])
@Entity('flow_secret_bindings')
export class FlowSecretBinding {
  @ApiProperty({
    description: 'Flow secret binding primary key (UUID v4).',
    example: 'aa11bb22-cc33-dd44-ee55-ff6677889900',
    type: String,
    format: 'uuid',
  })
  @PrimaryUuidV7Column()
  flowSecretBindingId!: string;

  // Denormalized from flows.organizationId. Populated on insert and kept in
  // sync via the rebuildBindings flow path; flows are not reassigned across
  // orgs, so no UPDATE trigger is needed. Required so the row carries its own
  // tenant scope (matches the project-wide rule: every tenant entity has
  // organizationId) and so the MissingOrgFilter guard can verify reads/writes.
  @ApiProperty({
    description: 'Owning organization id (denormalized from Flow.organizationId for tenant scoping).',
    example: '11111111-2222-3333-4444-555555555555',
    type: String,
    format: 'uuid',
  })
  @Index()
  @Column({ type: 'uuid', nullable: false })
  organizationId!: string;

  @ManyToOne(() => Organization, { nullable: false })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization!: Relation<Organization>;

  @ApiProperty({
    description: 'Flow that contains the binding.',
    example: '22222222-3333-4444-5555-666666666666',
    type: String,
    format: 'uuid',
  })
  // M5: no standalone @Index — @Unique(['flowId','nodeId','fieldPath']) provides a
  // flowId-prefix btree that serves flowId lookups and the CASCADE delete-check.
  @Column({ type: 'uuid', nullable: false })
  flowId!: string;

  @ManyToOne(() => Flow, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'flowId', referencedColumnName: 'flowId' })
  flow!: Relation<Flow>;

  @ApiProperty({
    description: 'xyflow node id within Flow.data that holds the secret reference.',
    example: 'node-1234',
    type: String,
  })
  @Column({ type: 'text', nullable: false })
  nodeId!: string;

  @ApiProperty({
    description: 'SecretRef referenced by this node/field pair.',
    example: '7f4d2a3b-9b1d-4a3b-8e2f-0a1b2c3d4e5f',
    type: String,
    format: 'uuid',
  })
  // M5: no standalone @Index — IX_flow_secret_bindings_secretRef_flow
  // (secretRefId, flowId) provides a secretRefId-prefix btree that serves
  // secretRefId lookups and the RESTRICT delete-check.
  @Column({ type: 'uuid', nullable: false })
  secretRefId!: string;

  @ManyToOne(() => SecretRef, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'secretRefId', referencedColumnName: 'secretRefId' })
  secretRef!: Relation<SecretRef>;

  @ApiProperty({
    description: 'Dotted field path inside the node component inputs that holds the secret ref.',
    example: 'inputs.apiKey',
    type: String,
  })
  @Column({ type: 'text', nullable: false })
  fieldPath!: string;

  @Column(() => StandardFields, { prefix: false })
  standardFields!: StandardFields;
}
