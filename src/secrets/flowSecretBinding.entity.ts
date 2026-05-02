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
import { Flow } from '../runs/flow.entity';
import { StandardFields } from '../shared/models/standardField.entity';
import { SecretRef } from './secretRef.entity';

@Index('IX_FlowSecretBindings_secretRef_flow', ['secretRefId', 'flowId'])
@Unique('UQ_FlowSecretBindings_flow_node_field', ['flowId', 'nodeId', 'fieldPath'])
@Entity('FlowSecretBindings')
export class FlowSecretBinding {
  @PrimaryGeneratedColumn('uuid')
  flowSecretBindingId: string;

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
