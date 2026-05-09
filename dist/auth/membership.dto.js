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
exports.UpdateMembershipDTO = exports.CreateMembershipDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const role_enum_1 = require("../shared/enums/role.enum");
class CreateMembershipDTO {
    userId;
    roleENUM;
}
exports.CreateMembershipDTO = CreateMembershipDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The user to grant the role to.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
    }),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], CreateMembershipDTO.prototype, "userId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        enum: role_enum_1.RoleENUM,
        enumName: 'RoleENUM',
        description: 'Org-scoped role. Service rejects platform roles (PLATFORM_ADMIN, SUPER_ADMIN).',
    }),
    (0, class_validator_1.IsEnum)(role_enum_1.RoleENUM),
    __metadata("design:type", String)
], CreateMembershipDTO.prototype, "roleENUM", void 0);
class UpdateMembershipDTO {
    roleENUM;
    isActive;
}
exports.UpdateMembershipDTO = UpdateMembershipDTO;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        enum: role_enum_1.RoleENUM,
        enumName: 'RoleENUM',
        description: 'New org-scoped role for this membership.',
    }),
    (0, class_validator_1.IsEnum)(role_enum_1.RoleENUM),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateMembershipDTO.prototype, "roleENUM", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Toggle membership active state. Setting false records deactivatedAt.',
        example: true,
        type: Boolean,
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], UpdateMembershipDTO.prototype, "isActive", void 0);
