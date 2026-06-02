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
export class PlatformLookupUserDTO {
    userId;
    emailOrUserName;
    name;
    primaryOrgId;
    primaryOrgName;
    orgMembershipCount;
}
__decorate([
    ApiProperty({ type: String, format: 'uuid' }),
    __metadata("design:type", String)
], PlatformLookupUserDTO.prototype, "userId", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], PlatformLookupUserDTO.prototype, "emailOrUserName", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], PlatformLookupUserDTO.prototype, "name", void 0);
__decorate([
    ApiProperty({ type: String, format: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], PlatformLookupUserDTO.prototype, "primaryOrgId", void 0);
__decorate([
    ApiProperty({ type: String, nullable: true }),
    __metadata("design:type", Object)
], PlatformLookupUserDTO.prototype, "primaryOrgName", void 0);
__decorate([
    ApiProperty({ description: 'Count of active role memberships in any organization.' }),
    __metadata("design:type", Number)
], PlatformLookupUserDTO.prototype, "orgMembershipCount", void 0);
export class PlatformLookupUserListDTO {
    items;
    nextCursor;
}
__decorate([
    ApiProperty({ type: [PlatformLookupUserDTO] }),
    __metadata("design:type", Array)
], PlatformLookupUserListDTO.prototype, "items", void 0);
__decorate([
    ApiProperty({ type: String, nullable: true }),
    __metadata("design:type", Object)
], PlatformLookupUserListDTO.prototype, "nextCursor", void 0);
export class PlatformLookupOrgDTO {
    organizationId;
    name;
    externalOrgId;
}
__decorate([
    ApiProperty({ type: String, format: 'uuid' }),
    __metadata("design:type", String)
], PlatformLookupOrgDTO.prototype, "organizationId", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], PlatformLookupOrgDTO.prototype, "name", void 0);
__decorate([
    ApiProperty({ type: String, nullable: true }),
    __metadata("design:type", Object)
], PlatformLookupOrgDTO.prototype, "externalOrgId", void 0);
export class PlatformLookupOrgListDTO {
    items;
    nextCursor;
}
__decorate([
    ApiProperty({ type: [PlatformLookupOrgDTO] }),
    __metadata("design:type", Array)
], PlatformLookupOrgListDTO.prototype, "items", void 0);
__decorate([
    ApiProperty({ type: String, nullable: true }),
    __metadata("design:type", Object)
], PlatformLookupOrgListDTO.prototype, "nextCursor", void 0);
export class PlatformLookupUserMembershipDTO {
    organizationId;
    name;
    externalOrgId;
}
__decorate([
    ApiProperty({ type: String, format: 'uuid' }),
    __metadata("design:type", String)
], PlatformLookupUserMembershipDTO.prototype, "organizationId", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], PlatformLookupUserMembershipDTO.prototype, "name", void 0);
__decorate([
    ApiProperty({ type: String, nullable: true }),
    __metadata("design:type", Object)
], PlatformLookupUserMembershipDTO.prototype, "externalOrgId", void 0);
export class PlatformLookupUserMembershipListDTO {
    items;
    nextCursor;
}
__decorate([
    ApiProperty({ type: [PlatformLookupUserMembershipDTO] }),
    __metadata("design:type", Array)
], PlatformLookupUserMembershipListDTO.prototype, "items", void 0);
__decorate([
    ApiProperty({ type: String, nullable: true }),
    __metadata("design:type", Object)
], PlatformLookupUserMembershipListDTO.prototype, "nextCursor", void 0);
