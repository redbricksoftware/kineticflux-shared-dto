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
exports.BulkSetRolePermissionsDTO = exports.UpdateRoleDTO = exports.CreateRoleDTO = exports.Role = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const typeorm_1 = require("typeorm");
const role_enum_1 = require("../shared/enums/role.enum");
const standardField_entity_1 = require("../shared/models/standardField.entity");
const roleMembership_entity_1 = require("./roleMembership.entity");
const rolePermission_entity_1 = require("./rolePermission.entity");
let Role = class Role {
    roleId;
    name;
    description;
    roleENUM;
    rolePermissions;
    roleMemberships;
    standardFields;
};
exports.Role = Role;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Role.prototype, "roleId", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: false }),
    __metadata("design:type", String)
], Role.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Role.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: role_enum_1.RoleENUM, nullable: true }),
    __metadata("design:type", Object)
], Role.prototype, "roleENUM", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => rolePermission_entity_1.RolePermission, (entity) => entity.role),
    __metadata("design:type", Array)
], Role.prototype, "rolePermissions", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => roleMembership_entity_1.RoleMembership, (entity) => entity.role),
    __metadata("design:type", Array)
], Role.prototype, "roleMemberships", void 0);
__decorate([
    (0, typeorm_1.Column)(() => standardField_entity_1.StandardFields, { prefix: false }),
    __metadata("design:type", standardField_entity_1.StandardFields)
], Role.prototype, "standardFields", void 0);
exports.Role = Role = __decorate([
    (0, typeorm_1.Entity)('Roles')
], Role);
class CreateRoleDTO {
    name;
    description;
}
exports.CreateRoleDTO = CreateRoleDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Role name', minLength: 1 }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateRoleDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Role description' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateRoleDTO.prototype, "description", void 0);
class UpdateRoleDTO {
    name;
    description;
}
exports.UpdateRoleDTO = UpdateRoleDTO;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Role name', minLength: 1 }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateRoleDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Role description' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateRoleDTO.prototype, "description", void 0);
class BulkSetRolePermissionsDTO {
    permissionIds;
}
exports.BulkSetRolePermissionsDTO = BulkSetRolePermissionsDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Array of permission IDs to assign to the role', type: [String] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsUUID)('all', { each: true }),
    __metadata("design:type", Array)
], BulkSetRolePermissionsDTO.prototype, "permissionIds", void 0);
