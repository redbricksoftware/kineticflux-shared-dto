import { Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';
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

  @Column(() => StandardFields, { prefix: false })
  standardFields: StandardFields;
}
