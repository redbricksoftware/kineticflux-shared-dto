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
const decorators_1 = require("../shared/decorators");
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
    (0, swagger_1.ApiProperty)({
        description: 'Stable UUID for this role.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
    }),
    (0, decorators_1.PrimaryUuidV7Column)(),
    __metadata("design:type", String)
], Role.prototype, "roleId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Human-readable role name shown in the UI.',
        example: 'Org Admin',
        type: String,
    }),
    (0, typeorm_1.Column)({ nullable: false }),
    __metadata("design:type", String)
], Role.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Optional human-readable description of the role.',
        example: 'Full administrative access within an organization.',
        type: String,
    }),
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Role.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        enum: role_enum_1.RoleENUM,
        enumName: 'RoleENUM',
        nullable: true,
        description: 'Stable enum identifier for built-in roles. Null for custom roles.',
    }),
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
    (0, typeorm_1.Entity)('roles')
], Role);
class CreateRoleDTO {
    name;
    description;
}
exports.CreateRoleDTO = CreateRoleDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Role name (required).',
        example: 'Flow Editor',
        type: String,
        minLength: 1,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], CreateRoleDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Optional role description.',
        example: 'Can edit and run flows but not manage members.',
        type: String,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(2000),
    __metadata("design:type", String)
], CreateRoleDTO.prototype, "description", void 0);
class UpdateRoleDTO {
    name;
    description;
}
exports.UpdateRoleDTO = UpdateRoleDTO;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Role name.',
        example: 'Flow Editor',
        type: String,
        minLength: 1,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], UpdateRoleDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Role description.',
        example: 'Can edit and run flows but not manage members.',
        type: String,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(2000),
    __metadata("design:type", String)
], UpdateRoleDTO.prototype, "description", void 0);
class BulkSetRolePermissionsDTO {
    permissionIds;
}
exports.BulkSetRolePermissionsDTO = BulkSetRolePermissionsDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Array of permission IDs to assign to the role. Replaces the entire permission set.',
        type: [String],
        example: ['4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e', '5e4c2g3b-0c2d-5g4f-9e7f-2d3b4c5d6e7f'],
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsUUID)('all', { each: true }),
    __metadata("design:type", Array)
], BulkSetRolePermissionsDTO.prototype, "permissionIds", void 0);
