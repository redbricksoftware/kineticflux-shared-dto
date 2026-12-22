var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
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
let RoleMembership = class RoleMembership {
    roleMembershipId;
    roleId;
    role;
    userId;
    user;
    organizationId;
    organization;
    isActive;
    deactivatedAt;
    standardFields;
};
__decorate([
    ApiProperty({
        description: 'Stable UUID for this role membership.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
    }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], RoleMembership.prototype, "roleMembershipId", void 0);
__decorate([
    ApiProperty({
        description: 'UUID of the granted role.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
    }),
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], RoleMembership.prototype, "roleId", void 0);
__decorate([
    ManyToOne(() => Role, (role) => role.roleMemberships, { nullable: false }),
    JoinColumn({ name: 'roleId', referencedColumnName: 'roleId' }),
    __metadata("design:type", Object)
], RoleMembership.prototype, "role", void 0);
__decorate([
    ApiProperty({
        description: 'UUID of the user who holds this role.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
    }),
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], RoleMembership.prototype, "userId", void 0);
__decorate([
    ManyToOne(() => User, (entity) => entity.roleMemberships, { nullable: false }),
    JoinColumn({ name: 'userId', referencedColumnName: 'userId' }),
    __metadata("design:type", Object)
], RoleMembership.prototype, "user", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Organization scope for this grant. Null = platform-level grant.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], RoleMembership.prototype, "organizationId", void 0);
__decorate([
    ManyToOne(() => Organization, { nullable: true }),
    JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], RoleMembership.prototype, "organization", void 0);
__decorate([
    ApiProperty({
        description: 'Whether the membership is currently active.',
        example: true,
        type: Boolean,
    }),
    Column({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], RoleMembership.prototype, "isActive", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'When the membership was deactivated, if any.',
        example: '2026-05-09T12:34:56.789Z',
        type: String,
        format: 'date-time',
        nullable: true,
    }),
    Column({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Date)
], RoleMembership.prototype, "deactivatedAt", void 0);
__decorate([
    Column(() => StandardFields, { prefix: false }),
    __metadata("design:type", StandardFields)
], RoleMembership.prototype, "standardFields", void 0);
RoleMembership = __decorate([
    Index('UQ_role_memberships_active_user_role_org', ['userId', 'roleId', 'organizationId'], { unique: true, where: '"isActive" = true' }),
    Index('UQ_role_memberships_active_user_role_platform', ['userId', 'roleId'], { unique: true, where: '"organizationId" IS NULL AND "isActive" = true' }),
    Entity('role_memberships'),
    Index(['userId', 'organizationId'])
], RoleMembership);
export { RoleMembership };
