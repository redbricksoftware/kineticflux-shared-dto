import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Relation,
  Unique,
} from 'typeorm';
import { Organization } from '../auth/organization.entity';
import { Flow } from '../runs/flow.entity';
import { StandardFields } from '../shared/models/standardField.entity';
import { SecretRef } from './secretRef.entity';

@Index('IX_flow_secret_bindings_secretRef_flow', ['secretRefId', 'flowId'])
@Unique('UQ_flow_secret_bindings_flow_node_field', ['flowId', 'nodeId', 'fieldPath'])
@Entity('flow_secret_bindings')
export class FlowSecretBinding {
  @PrimaryGeneratedColumn('uuid')
  flowSecretBindingId: string;

  // Denormalized from flows.organizationId. Populated on insert and kept in
  // sync via the rebuildBindings flow path; flows are not reassigned across
  // orgs, so no UPDATE trigger is needed. Required so the row carries its own
  // tenant scope (matches the project-wide rule: every tenant entity has
  // organizationId) and so the MissingOrgFilter guard can verify reads/writes.
  @Index()
  @Column({ type: 'uuid', nullable: false })
  organizationId: string;

  @ManyToOne(() => Organization, { nullable: false })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization: Relation<Organization>;

  @Index()
  @Column({ type: 'uuid', nullable: false })
  flowId: string;

  @ManyToOne(() => Flow, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'flowId', referencedColumnName: 'flowId' })
  flow: Relation<Flow>;

  @Column({ type: 'text', nullable: false })
  nodeId: string;

  @Index()
  @Column({ type: 'uuid', nullable: false })
  secretRefId: string;

  @ManyToOne(() => SecretRef, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'secretRefId', referencedColumnName: 'secretRefId' })
  secretRef: Relation<SecretRef>;

  @Column({ type: 'text', nullable: false })
  fieldPath: string;

  @Column(() => StandardFields, { prefix: false })
  standardFields: StandardFields;
}
