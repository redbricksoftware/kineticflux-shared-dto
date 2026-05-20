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
exports.PlatformLookupUserMembershipListDTO = exports.PlatformLookupUserMembershipDTO = exports.PlatformLookupOrgListDTO = exports.PlatformLookupOrgDTO = exports.PlatformLookupUserListDTO = exports.PlatformLookupUserDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
class PlatformLookupUserDTO {
    userId;
    emailOrUserName;
    name;
    primaryOrgId;
    primaryOrgName;
    orgMembershipCount;
}
exports.PlatformLookupUserDTO = PlatformLookupUserDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: 'uuid' }),
    __metadata("design:type", String)
], PlatformLookupUserDTO.prototype, "userId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], PlatformLookupUserDTO.prototype, "emailOrUserName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], PlatformLookupUserDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], PlatformLookupUserDTO.prototype, "primaryOrgId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, nullable: true }),
    __metadata("design:type", Object)
], PlatformLookupUserDTO.prototype, "primaryOrgName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Count of active role memberships in any organization.' }),
    __metadata("design:type", Number)
], PlatformLookupUserDTO.prototype, "orgMembershipCount", void 0);
class PlatformLookupUserListDTO {
    items;
}
exports.PlatformLookupUserListDTO = PlatformLookupUserListDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [PlatformLookupUserDTO] }),
    __metadata("design:type", Array)
], PlatformLookupUserListDTO.prototype, "items", void 0);
class PlatformLookupOrgDTO {
    organizationId;
    name;
    externalOrgId;
}
exports.PlatformLookupOrgDTO = PlatformLookupOrgDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: 'uuid' }),
    __metadata("design:type", String)
], PlatformLookupOrgDTO.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], PlatformLookupOrgDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, nullable: true }),
    __metadata("design:type", Object)
], PlatformLookupOrgDTO.prototype, "externalOrgId", void 0);
class PlatformLookupOrgListDTO {
    items;
}
exports.PlatformLookupOrgListDTO = PlatformLookupOrgListDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [PlatformLookupOrgDTO] }),
    __metadata("design:type", Array)
], PlatformLookupOrgListDTO.prototype, "items", void 0);
class PlatformLookupUserMembershipDTO {
    organizationId;
    name;
    externalOrgId;
}
exports.PlatformLookupUserMembershipDTO = PlatformLookupUserMembershipDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: 'uuid' }),
    __metadata("design:type", String)
], PlatformLookupUserMembershipDTO.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], PlatformLookupUserMembershipDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, nullable: true }),
    __metadata("design:type", Object)
], PlatformLookupUserMembershipDTO.prototype, "externalOrgId", void 0);
class PlatformLookupUserMembershipListDTO {
    items;
}
exports.PlatformLookupUserMembershipListDTO = PlatformLookupUserMembershipListDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [PlatformLookupUserMembershipDTO] }),
    __metadata("design:type", Array)
], PlatformLookupUserMembershipListDTO.prototype, "items", void 0);
