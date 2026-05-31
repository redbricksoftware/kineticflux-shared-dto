var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty } from '@nestjs/swagger';
import { Column, Entity, JoinColumn, ManyToOne, Unique } from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { Permission } from './permission.entity.js';
import { Role } from './role.entity.js';
let RolePermission = class RolePermission {
    rolePermissionId;
    roleId;
    role;
    permissionId;
    permission;
    standardFields;
};
__decorate([
    ApiProperty({
        description: 'Stable UUID for this role-permission link row.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
    }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], RolePermission.prototype, "rolePermissionId", void 0);
__decorate([
    ApiProperty({
        description: 'UUID of the role this row links.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
    })
    // Explicit FK column (not @RelationId): a real persisted column is required so
    // the @Unique('UQ_role_permissions_role_permission', ['roleId','permissionId'])
    // metadata resolves AND the rbacSeed upsert's conflictPaths:['roleId','permissionId']
    // can map to a column. @RelationId properties live in TypeORM's relationIds set,
    // not its columns set, so neither @Unique nor upsert conflictPaths can resolve
    // them — which crashed DataSource init on a fresh DB. Mirrors the house pattern
    // in trigger.entity.ts / connectorInstanceUsage.entity.ts (FK @Column + relation
    // over the same column name).
    ,
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], RolePermission.prototype, "roleId", void 0);
__decorate([
    ManyToOne(() => Role, (role) => role.rolePermissions, { nullable: false }),
    JoinColumn({ name: 'roleId', referencedColumnName: 'roleId' }),
    __metadata("design:type", Object)
], RolePermission.prototype, "role", void 0);
__decorate([
    ApiProperty({
        description: 'UUID of the permission this row links.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
    }),
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], RolePermission.prototype, "permissionId", void 0);
__decorate([
    ManyToOne(() => Permission, (entity) => entity.rolePermissions, { nullable: false }),
    JoinColumn({ name: 'permissionId', referencedColumnName: 'permissionId' }),
    __metadata("design:type", Object)
], RolePermission.prototype, "permission", void 0);
__decorate([
    Column(() => StandardFields, { prefix: false }),
    __metadata("design:type", StandardFields)
], RolePermission.prototype, "standardFields", void 0);
RolePermission = __decorate([
    Entity('role_permissions'),
    Unique('UQ_role_permissions_role_permission', ['roleId', 'permissionId'])
], RolePermission);
export { RolePermission };
