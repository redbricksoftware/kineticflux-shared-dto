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
exports.ListOrgsResponseDTO = exports.OrganizationSummaryDTO = exports.ListOrgsQueryDTO = exports.UpdateOrganizationDTO = exports.CreateOrganizationDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const SLUG_REGEX = /^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?$/;
class CreateOrganizationDTO {
    name;
    slug;
}
exports.CreateOrganizationDTO = CreateOrganizationDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Display name.' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    __metadata("design:type", String)
], CreateOrganizationDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'URL-safe slug. Lowercase letters, digits, hyphens. Auto-derived from name if omitted.',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(SLUG_REGEX, { message: 'slug must match /^[a-z0-9]([a-z0-9-]{0,62}[a-z0-9])?$/' }),
    __metadata("design:type", String)
], CreateOrganizationDTO.prototype, "slug", void 0);
class UpdateOrganizationDTO {
    name;
    slug;
    isActive;
}
exports.UpdateOrganizationDTO = UpdateOrganizationDTO;
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MinLength)(1),
    __metadata("design:type", String)
], UpdateOrganizationDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(SLUG_REGEX, { message: 'slug must match /^[a-z0-9]([a-z0-9-]{0,62}[a-z0-9])?$/' }),
    __metadata("design:type", String)
], UpdateOrganizationDTO.prototype, "slug", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], UpdateOrganizationDTO.prototype, "isActive", void 0);
class ListOrgsQueryDTO {
    search;
    isActive;
    page;
    pageSize;
}
exports.ListOrgsQueryDTO = ListOrgsQueryDTO;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Substring match against name and slug (case-insensitive).' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], ListOrgsQueryDTO.prototype, "search", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ enum: ['true', 'false'], description: "String 'true' / 'false' from URL query params." }),
    (0, class_validator_1.IsIn)(['true', 'false']),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => (value === undefined ? value : String(value))),
    __metadata("design:type", String)
], ListOrgsQueryDTO.prototype, "isActive", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ minimum: 1, default: 1 }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], ListOrgsQueryDTO.prototype, "page", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ minimum: 1, maximum: 200, default: 20 }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(200),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], ListOrgsQueryDTO.prototype, "pageSize", void 0);
class OrganizationSummaryDTO {
    organizationId;
    name;
    slug;
    isActive;
    memberCount;
    createdAt;
}
exports.OrganizationSummaryDTO = OrganizationSummaryDTO;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], OrganizationSummaryDTO.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], OrganizationSummaryDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], OrganizationSummaryDTO.prototype, "slug", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Boolean)
], OrganizationSummaryDTO.prototype, "isActive", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Count of active memberships.' }),
    __metadata("design:type", Number)
], OrganizationSummaryDTO.prototype, "memberCount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ISO timestamp from standardFields.createdDate.' }),
    __metadata("design:type", String)
], OrganizationSummaryDTO.prototype, "createdAt", void 0);
class ListOrgsResponseDTO {
    items;
    total;
    page;
    pageSize;
}
exports.ListOrgsResponseDTO = ListOrgsResponseDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: () => OrganizationSummaryDTO, isArray: true }),
    __metadata("design:type", Array)
], ListOrgsResponseDTO.prototype, "items", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], ListOrgsResponseDTO.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], ListOrgsResponseDTO.prototype, "page", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], ListOrgsResponseDTO.prototype, "pageSize", void 0);
