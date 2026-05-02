import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Relation, RelationId } from 'typeorm';
import { StandardFields } from '../shared/models/standardField.entity';
import { Organization } from './organization.entity';
import { Role } from './role.entity';
import { User } from './user.entity';

@Entity('RoleMemberships')
@Index(['userId', 'organizationId'])
export class RoleMembership {
  @PrimaryGeneratedColumn('uuid')
  roleMembershipId: string;

  @ManyToOne(() => Role, (role) => role.roleMemberships, { nullable: false })
  @JoinColumn({ name: 'roleId', referencedColumnName: 'roleId' })
  role: Relation<Role>;

  @RelationId((membership: RoleMembership) => membership.role)
  roleId: string;

  @ManyToOne(() => User, (entity) => entity.roleMemberships, { nullable: false })
  @JoinColumn({ name: 'userId', referencedColumnName: 'userId' })
  user: Relation<User>;

  @RelationId((thisEntity: RoleMembership) => thisEntity.user)
  userId: string;

  @ManyToOne(() => Organization, { nullable: true })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization?: Relation<Organization>;

  @RelationId((thisEntity: RoleMembership) => thisEntity.organization)
  organizationId?: string;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @Column({ type: 'timestamp', nullable: true })
  deactivatedAt?: Date;

  @Column(() => StandardFields, { prefix: false })
  standardFields: StandardFields;
}
