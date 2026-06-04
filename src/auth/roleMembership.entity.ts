import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Column, Entity, Index, JoinColumn, ManyToOne, Relation, Unique } from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { Organization } from './organization.entity.js';
import { Role } from './role.entity.js';
import { User } from './user.entity.js';

// H12: a user may hold a given role at most once per org scope. The org-scoped
// uniqueness is enforced by this constraint; platform-level grants (organizationId
// IS NULL) are covered by a partial UNIQUE INDEX in the migration, because
// Postgres treats NULLs as distinct and would otherwise permit duplicate
// platform grants of the same (userId, roleId).
@Unique('UQ_role_memberships_user_role_org', ['userId', 'roleId', 'organizationId'])
@Entity('role_memberships')
@Index(['userId', 'organizationId'])
export class RoleMembership {
  @ApiProperty({
    description: 'Stable UUID for this role membership.',
    example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
    type: String,
    format: 'uuid',
  })
  @PrimaryUuidV7Column()
  roleMembershipId!: string;

  @ApiProperty({
    description: 'UUID of the granted role.',
    example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
    type: String,
    format: 'uuid',
  })
  @Column({ type: 'uuid', nullable: false })
  roleId!: string;

  @ManyToOne(() => Role, (role) => role.roleMemberships, { nullable: false })
  @JoinColumn({ name: 'roleId', referencedColumnName: 'roleId' })
  role!: Relation<Role>;

  @ApiProperty({
    description: 'UUID of the user who holds this role.',
    example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
    type: String,
    format: 'uuid',
  })
  @Column({ type: 'uuid', nullable: false })
  userId!: string;

  @ManyToOne(() => User, (entity) => entity.roleMemberships, { nullable: false })
  @JoinColumn({ name: 'userId', referencedColumnName: 'userId' })
  user!: Relation<User>;

  @ApiPropertyOptional({
    description: 'Organization scope for this grant. Null = platform-level grant.',
    example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
    type: String,
    format: 'uuid',
    nullable: true,
  })
  @Column({ type: 'uuid', nullable: true })
  organizationId?: string | null;

  @ManyToOne(() => Organization, { nullable: true })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization?: Relation<Organization>;

  @ApiProperty({
    description: 'Whether the membership is currently active.',
    example: true,
    type: Boolean,
  })
  @Column({ type: 'boolean', default: true })
  isActive!: boolean;

  @ApiPropertyOptional({
    description: 'When the membership was deactivated, if any.',
    example: '2026-05-09T12:34:56.789Z',
    type: String,
    format: 'date-time',
    nullable: true,
  })
  @Column({ type: 'timestamptz', nullable: true })
  deactivatedAt?: Date;

  @Column(() => StandardFields, { prefix: false })
  standardFields!: StandardFields;
}
