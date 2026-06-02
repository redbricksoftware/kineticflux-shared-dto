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
import { Column, Entity, Index, OneToMany } from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { PermissionENUM } from '../shared/enums/permission.enum.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { RolePermission } from './rolePermission.entity.js';
let Permission = class Permission {
    permissionId;
    name;
    description;
    permissionENUM;
    rolePermissions;
    standardFields;
};
__decorate([
    ApiProperty({
        description: 'Stable UUID for this permission.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
    }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], Permission.prototype, "permissionId", void 0);
__decorate([
    ApiProperty({
        description: 'Human-readable permission name shown in the UI.',
        example: 'Read flows',
        type: String,
    }),
    Column({ nullable: false }),
    __metadata("design:type", String)
], Permission.prototype, "name", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Optional human-readable description of what the permission allows.',
        example: 'View flow definitions and run history.',
        type: String,
    }),
    Column({ nullable: true }),
    __metadata("design:type", String)
], Permission.prototype, "description", void 0);
__decorate([
    ApiProperty({
        enum: PermissionENUM,
        enumName: 'PermissionENUM',
        description: 'Stable enum identifier for the permission. Unique across all permissions.',
    }),
    Index({ unique: true }),
    Column({ type: 'enum', enum: PermissionENUM, enumName: 'permission_enum', nullable: false }),
    __metadata("design:type", String)
], Permission.prototype, "permissionENUM", void 0);
__decorate([
    OneToMany(() => RolePermission, (entity) => entity.permission),
    __metadata("design:type", Object)
], Permission.prototype, "rolePermissions", void 0);
__decorate([
    Column(() => StandardFields, { prefix: false }),
    __metadata("design:type", StandardFields)
], Permission.prototype, "standardFields", void 0);
Permission = __decorate([
    Entity('permissions')
], Permission);
export { Permission };
