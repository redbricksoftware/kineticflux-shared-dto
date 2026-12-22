import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Column, Entity, Index, JoinColumn, ManyToOne, Relation } from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { Organization } from './organization.entity.js';
import { Role } from './role.entity.js';
import { User } from './user.entity.js';

// H12: a user may ACTIVELY hold a given role at most once per scope. Revoked and
// removed memberships keep their row (isActive = false) as history, so both indexes
// cover active rows only; otherwise a role could never be granted again. Platform
// grants (organizationId IS NULL) need their own index because Postgres treats
// NULLs as distinct.
@Index('UQ_role_memberships_active_user_role_org', ['userId', 'roleId', 'organizationId'], { unique: true, where: '"isActive" = true' })
@Index('UQ_role_memberships_active_user_role_platform', ['userId', 'roleId'], { unique: true, where: '"organizationId" IS NULL AND "isActive" = true' })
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
