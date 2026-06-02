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
import { IsArray, IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';
import { Column, Entity, OneToMany } from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { RoleENUM } from '../shared/enums/role.enum.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { RoleMembership } from './roleMembership.entity.js';
import { RolePermission } from './rolePermission.entity.js';
let Role = class Role {
    roleId;
    name;
    description;
    roleENUM;
    rolePermissions;
    roleMemberships;
    standardFields;
};
__decorate([
    ApiProperty({
        description: 'Stable UUID for this role.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
    }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], Role.prototype, "roleId", void 0);
__decorate([
    ApiProperty({
        description: 'Human-readable role name shown in the UI.',
        example: 'Org Admin',
        type: String,
    }),
    Column({ nullable: false }),
    __metadata("design:type", String)
], Role.prototype, "name", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Optional human-readable description of the role.',
        example: 'Full administrative access within an organization.',
        type: String,
    }),
    Column({ nullable: true }),
    __metadata("design:type", String)
], Role.prototype, "description", void 0);
__decorate([
    ApiPropertyOptional({
        enum: RoleENUM,
        enumName: 'RoleENUM',
        nullable: true,
        description: 'Stable enum identifier for built-in roles. Null for custom roles.',
    }),
    Column({ type: 'enum', enum: RoleENUM, enumName: 'role_enum', nullable: true }),
    __metadata("design:type", Object)
], Role.prototype, "roleENUM", void 0);
__decorate([
    OneToMany(() => RolePermission, (entity) => entity.role),
    __metadata("design:type", Object)
], Role.prototype, "rolePermissions", void 0);
__decorate([
    OneToMany(() => RoleMembership, (entity) => entity.role),
    __metadata("design:type", Object)
], Role.prototype, "roleMemberships", void 0);
__decorate([
    Column(() => StandardFields, { prefix: false }),
    __metadata("design:type", StandardFields)
], Role.prototype, "standardFields", void 0);
Role = __decorate([
    Entity('roles')
], Role);
export { Role };
export class CreateRoleDTO {
    name;
    description;
}
__decorate([
    ApiProperty({
        description: 'Role name (required).',
        example: 'Flow Editor',
        type: String,
        minLength: 1,
    }),
    IsString(),
    MaxLength(255),
    __metadata("design:type", String)
], CreateRoleDTO.prototype, "name", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Optional role description.',
        example: 'Can edit and run flows but not manage members.',
        type: String,
    }),
    IsString(),
    IsOptional(),
    MaxLength(2000),
    __metadata("design:type", String)
], CreateRoleDTO.prototype, "description", void 0);
export class UpdateRoleDTO {
    name;
    description;
}
__decorate([
    ApiPropertyOptional({
        description: 'Role name.',
        example: 'Flow Editor',
        type: String,
        minLength: 1,
    }),
    IsString(),
    IsOptional(),
    MaxLength(255),
    __metadata("design:type", String)
], UpdateRoleDTO.prototype, "name", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Role description.',
        example: 'Can edit and run flows but not manage members.',
        type: String,
    }),
    IsString(),
    IsOptional(),
    MaxLength(2000),
    __metadata("design:type", String)
], UpdateRoleDTO.prototype, "description", void 0);
export class BulkSetRolePermissionsDTO {
    permissionIds;
}
__decorate([
    ApiProperty({
        description: 'Array of permission IDs to assign to the role. Replaces the entire permission set.',
        type: [String],
        example: ['4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e', '5e4c2g3b-0c2d-5g4f-9e7f-2d3b4c5d6e7f'],
    }),
    IsArray(),
    IsUUID('all', { each: true }),
    __metadata("design:type", Array)
], BulkSetRolePermissionsDTO.prototype, "permissionIds", void 0);
