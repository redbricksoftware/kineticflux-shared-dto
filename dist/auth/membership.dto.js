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
import { IsBoolean, IsEnum, IsOptional, IsUUID } from 'class-validator';
import { RoleENUM } from '../shared/enums/role.enum.js';
export class CreateMembershipDTO {
    userId;
    roleENUM;
}
__decorate([
    ApiProperty({
        description: 'The user to grant the role to.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
    }),
    IsUUID(),
    __metadata("design:type", String)
], CreateMembershipDTO.prototype, "userId", void 0);
__decorate([
    ApiProperty({
        enum: RoleENUM,
        enumName: 'RoleENUM',
        description: 'Org-scoped role. Service rejects platform roles (PLATFORM_ADMIN, SUPER_ADMIN).',
    }),
    IsEnum(RoleENUM),
    __metadata("design:type", String)
], CreateMembershipDTO.prototype, "roleENUM", void 0);
export class UpdateMembershipDTO {
    roleENUM;
    isActive;
}
__decorate([
    ApiPropertyOptional({
        enum: RoleENUM,
        enumName: 'RoleENUM',
        description: 'New org-scoped role for this membership.',
    }),
    IsEnum(RoleENUM),
    IsOptional(),
    __metadata("design:type", String)
], UpdateMembershipDTO.prototype, "roleENUM", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Toggle membership active state. Setting false records deactivatedAt.',
        example: true,
        type: Boolean,
    }),
    IsBoolean(),
    IsOptional(),
    __metadata("design:type", Boolean)
], UpdateMembershipDTO.prototype, "isActive", void 0);
