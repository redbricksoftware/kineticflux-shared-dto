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
exports.Permission = void 0;
const swagger_1 = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const decorators_1 = require("../shared/decorators");
const permission_enum_1 = require("../shared/enums/permission.enum");
const standardField_entity_1 = require("../shared/models/standardField.entity");
const rolePermission_entity_1 = require("./rolePermission.entity");
let Permission = class Permission {
    permissionId;
    name;
    description;
    permissionENUM;
    rolePermissions;
    standardFields;
};
exports.Permission = Permission;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Stable UUID for this permission.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
    }),
    (0, decorators_1.PrimaryUuidV7Column)(),
    __metadata("design:type", String)
], Permission.prototype, "permissionId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Human-readable permission name shown in the UI.',
        example: 'Read flows',
        type: String,
    }),
    (0, typeorm_1.Column)({ nullable: false }),
    __metadata("design:type", String)
], Permission.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Optional human-readable description of what the permission allows.',
        example: 'View flow definitions and run history.',
        type: String,
    }),
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Permission.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        enum: permission_enum_1.PermissionENUM,
        enumName: 'PermissionENUM',
        description: 'Stable enum identifier for the permission. Unique across all permissions.',
    }),
    (0, typeorm_1.Index)({ unique: true }),
    (0, typeorm_1.Column)({ type: 'enum', enum: permission_enum_1.PermissionENUM, nullable: false }),
    __metadata("design:type", String)
], Permission.prototype, "permissionENUM", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => rolePermission_entity_1.RolePermission, (entity) => entity.permission),
    __metadata("design:type", Array)
], Permission.prototype, "rolePermissions", void 0);
__decorate([
    (0, typeorm_1.Column)(() => standardField_entity_1.StandardFields, { prefix: false }),
    __metadata("design:type", standardField_entity_1.StandardFields)
], Permission.prototype, "standardFields", void 0);
exports.Permission = Permission = __decorate([
    (0, typeorm_1.Entity)('permissions')
], Permission);
