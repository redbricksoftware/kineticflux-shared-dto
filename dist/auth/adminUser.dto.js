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
exports.GrantPlatformRoleDTO = exports.UpdateUserDTO = exports.CreateUserDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const role_enum_1 = require("../shared/enums/role.enum");
class CreateUserDTO {
    emailOrUserName;
    name;
    temporaryPassword;
}
exports.CreateUserDTO = CreateUserDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Email address (used as the user identifier).' }),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], CreateUserDTO.prototype, "emailOrUserName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Display name.' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    __metadata("design:type", String)
], CreateUserDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Temporary password — admin distributes out-of-band. Must be >= 8 chars.' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(8),
    __metadata("design:type", String)
], CreateUserDTO.prototype, "temporaryPassword", void 0);
class UpdateUserDTO {
    name;
    isAccountActive;
}
exports.UpdateUserDTO = UpdateUserDTO;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Display name.' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateUserDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Whether the account can log in.' }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], UpdateUserDTO.prototype, "isAccountActive", void 0);
class GrantPlatformRoleDTO {
    roleENUM;
}
exports.GrantPlatformRoleDTO = GrantPlatformRoleDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ enum: role_enum_1.RoleENUM, description: 'PLATFORM_ADMIN or SUPER_ADMIN only — service rejects org-scoped roles.' }),
    (0, class_validator_1.IsEnum)(role_enum_1.RoleENUM),
    __metadata("design:type", String)
], GrantPlatformRoleDTO.prototype, "roleENUM", void 0);
