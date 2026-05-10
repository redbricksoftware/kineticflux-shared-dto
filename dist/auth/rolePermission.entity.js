"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RolePermission = void 0;
const swagger_1 = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const decorators_1 = require("../shared/decorators");
const standardField_entity_1 = require("../shared/models/standardField.entity");
const permission_entity_1 = require("./permission.entity");
const role_entity_1 = require("./role.entity");
let RolePermission = class RolePermission {
    rolePermissionId;
    role;
    roleId;
    permission;
    permissionId;
    standardFields;
};
exports.RolePermission = RolePermission;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Stable UUID for this role-permission link row.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
    }),
    (0, decorators_1.PrimaryUuidV7Column)(),
    __metadata("design:type", String)
], RolePermission.prototype, "rolePermissionId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => role_entity_1.Role, (role) => role.rolePermissions, { nullable: false }),
    (0, typeorm_1.JoinColumn)({ name: 'roleId', referencedColumnName: 'roleId' }),
    __metadata("design:type", Object)
], RolePermission.prototype, "role", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'UUID of the role this row links.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
    }),
    (0, typeorm_1.RelationId)((thisEntity) => thisEntity.role),
    __metadata("design:type", String)
], RolePermission.prototype, "roleId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => permission_entity_1.Permission, (entity) => entity.rolePermissions, { nullable: false }),
    (0, typeorm_1.JoinColumn)({ name: 'permissionId', referencedColumnName: 'permissionId' }),
    __metadata("design:type", Object)
], RolePermission.prototype, "permission", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'UUID of the permission this row links.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
    }),
    (0, typeorm_1.RelationId)((thisEntity) => thisEntity.permission),
    __metadata("design:type", String)
], RolePermission.prototype, "permissionId", void 0);
__decorate([
    (0, typeorm_1.Column)(() => standardField_entity_1.StandardFields, { prefix: false }),
    __metadata("design:type", standardField_entity_1.StandardFields)
], RolePermission.prototype, "standardFields", void 0);
exports.RolePermission = RolePermission = __decorate([
    (0, typeorm_1.Entity)('role_permissions')
], RolePermission);
