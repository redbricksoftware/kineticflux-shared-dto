import { Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';
import { RunPriorityTierENUM } from '../shared/enums/flowRun.enum';
import { AssistModeENUM } from '../shared/enums/assistMode.enum';
import { StandardFields } from '../shared/models/standardField.entity';

@Entity('Organizations')
export class Organization {
  @PrimaryGeneratedColumn('uuid')
  organizationId: string;

  @Column({ nullable: false })
  name: string;

  @Index({ unique: true })
  @Column({ nullable: false })
  slug: string;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @Column({ type: 'int', nullable: false, default: 5 })
  runsMaxConcurrent: number;

  @Column({ type: 'enum', enum: RunPriorityTierENUM, nullable: false, default: RunPriorityTierENUM.DEFAULT })
  runsPriorityTier: RunPriorityTierENUM;

  @Column({ type: 'enum', enum: AssistModeENUM, nullable: false, default: AssistModeENUM.PLATFORM_KEY })
  assistMode: AssistModeENUM;

  @Column(() => StandardFields, { prefix: false })
  standardFields: StandardFields;
}
