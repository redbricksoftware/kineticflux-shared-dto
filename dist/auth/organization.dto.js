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
import { Transform, Type } from 'class-transformer';
import { ArrayMaxSize, IsArray, IsBoolean, IsEmail, IsIn, IsInt, IsOptional, IsString, Matches, Max, MaxLength, Min, MinLength } from 'class-validator';
const SLUG_REGEX = /^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?$/;
export class CreateOrganizationDTO {
    name;
    slug;
}
__decorate([
    ApiProperty({
        description: 'Display name shown in the UI.',
        example: 'Acme Inc.',
        type: String,
        minLength: 1,
    }),
    IsString(),
    MinLength(1),
    MaxLength(255),
    __metadata("design:type", String)
], CreateOrganizationDTO.prototype, "name", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'URL-safe slug. Lowercase letters, digits, hyphens. Auto-derived from name if omitted.',
        example: 'acme-inc',
        type: String,
    }),
    IsString(),
    IsOptional(),
    MinLength(2),
    Matches(SLUG_REGEX, { message: 'slug must match /^[a-z0-9]([a-z0-9-]{0,62}[a-z0-9])?$/' }),
    __metadata("design:type", String)
], CreateOrganizationDTO.prototype, "slug", void 0);
export class UpdateOrganizationDTO {
    name;
    slug;
    isActive;
    flowFailureContacts;
    externalOrgId;
}
__decorate([
    ApiPropertyOptional({
        description: 'Display name shown in the UI.',
        example: 'Acme Inc.',
        type: String,
        minLength: 1,
    }),
    IsString(),
    IsOptional(),
    MinLength(1),
    MaxLength(255),
    __metadata("design:type", String)
], UpdateOrganizationDTO.prototype, "name", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'URL-safe slug. Lowercase letters, digits, hyphens.',
        example: 'acme-inc',
        type: String,
    }),
    IsString(),
    IsOptional(),
    MinLength(2),
    Matches(SLUG_REGEX, { message: 'slug must match /^[a-z0-9]([a-z0-9-]{0,62}[a-z0-9])?$/' }),
    __metadata("design:type", String)
], UpdateOrganizationDTO.prototype, "slug", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Whether the organization is active. An inactive one starts no runs; its members can still sign in, and runs in progress finish.',
        example: true,
        type: Boolean,
    }),
    IsBoolean(),
    IsOptional(),
    __metadata("design:type", Boolean)
], UpdateOrganizationDTO.prototype, "isActive", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Emails notified when any flow in this org fails. Up to 20 addresses. Email delivery is not yet wired — stored only.',
        example: ['oncall@acme.com', 'eng-manager@acme.com'],
        type: [String],
    }),
    IsOptional(),
    IsArray(),
    ArrayMaxSize(20),
    IsEmail({}, { each: true }),
    MaxLength(254, { each: true }),
    __metadata("design:type", Array)
], UpdateOrganizationDTO.prototype, "flowFailureContacts", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Optional identifier linking this organization to a record in an external system (CRM, ticketing, PS tracking). Free-form, up to 128 characters. Pass null to clear.',
        example: 'ACME-001',
        type: String,
        nullable: true,
    }),
    IsOptional(),
    IsString(),
    MaxLength(128),
    __metadata("design:type", Object)
], UpdateOrganizationDTO.prototype, "externalOrgId", void 0);
export class ListOrgsQueryDTO {
    search;
    isActive;
    page;
    pageSize;
}
__decorate([
    ApiPropertyOptional({
        description: 'Substring match against name and slug (case-insensitive).',
        example: 'acme',
        type: String,
    }),
    IsString(),
    IsOptional(),
    __metadata("design:type", String)
], ListOrgsQueryDTO.prototype, "search", void 0);
__decorate([
    ApiPropertyOptional({
        description: "Filter by active state. String 'true' / 'false' from URL query params.",
        enum: ['true', 'false'],
        example: 'true',
    }),
    IsIn(['true', 'false']),
    IsOptional(),
    Transform(({ value }) => (value === undefined ? value : String(value))),
    __metadata("design:type", String)
], ListOrgsQueryDTO.prototype, "isActive", void 0);
__decorate([
    ApiPropertyOptional({
        description: '1-based page number.',
        example: 1,
        type: Number,
        minimum: 1,
        default: 1,
    }),
    Type(() => Number),
    IsInt(),
    Min(1),
    IsOptional(),
    __metadata("design:type", Number)
], ListOrgsQueryDTO.prototype, "page", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Items per page (1..200).',
        example: 20,
        type: Number,
        minimum: 1,
        maximum: 200,
        default: 20,
    }),
    Type(() => Number),
    IsInt(),
    Min(1),
    Max(200),
    IsOptional(),
    __metadata("design:type", Number)
], ListOrgsQueryDTO.prototype, "pageSize", void 0);
export class OrganizationSummaryDTO {
    organizationId;
    name;
    slug;
    isActive;
    memberCount;
    createdAt;
}
__decorate([
    ApiProperty({
        description: 'Stable UUID for this organization.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], OrganizationSummaryDTO.prototype, "organizationId", void 0);
__decorate([
    ApiProperty({
        description: 'Display name.',
        example: 'Acme Inc.',
        type: String,
    }),
    __metadata("design:type", String)
], OrganizationSummaryDTO.prototype, "name", void 0);
__decorate([
    ApiProperty({
        description: 'URL-safe slug, unique across all organizations.',
        example: 'acme-inc',
        type: String,
    }),
    __metadata("design:type", String)
], OrganizationSummaryDTO.prototype, "slug", void 0);
__decorate([
    ApiProperty({
        description: 'Whether the organization is active.',
        example: true,
        type: Boolean,
    }),
    __metadata("design:type", Boolean)
], OrganizationSummaryDTO.prototype, "isActive", void 0);
__decorate([
    ApiProperty({
        description: 'Count of active memberships.',
        example: 12,
        type: Number,
    }),
    __metadata("design:type", Number)
], OrganizationSummaryDTO.prototype, "memberCount", void 0);
__decorate([
    ApiProperty({
        description: 'ISO timestamp from standardFields.createdDate.',
        example: '2026-05-09T12:34:56.789Z',
        type: String,
        format: 'date-time',
    }),
    __metadata("design:type", String)
], OrganizationSummaryDTO.prototype, "createdAt", void 0);
export class ListOrgsResponseDTO {
    items;
    total;
    page;
    pageSize;
}
__decorate([
    ApiProperty({
        type: () => OrganizationSummaryDTO,
        isArray: true,
        description: 'Page of organizations matching the query.',
    }),
    __metadata("design:type", Array)
], ListOrgsResponseDTO.prototype, "items", void 0);
__decorate([
    ApiProperty({
        description: 'Total org count across all pages.',
        example: 42,
        type: Number,
    }),
    __metadata("design:type", Number)
], ListOrgsResponseDTO.prototype, "total", void 0);
__decorate([
    ApiProperty({
        description: 'Current page number (echoed from query).',
        example: 1,
        type: Number,
    }),
    __metadata("design:type", Number)
], ListOrgsResponseDTO.prototype, "page", void 0);
__decorate([
    ApiProperty({
        description: 'Page size used for this response.',
        example: 20,
        type: Number,
    }),
    __metadata("design:type", Number)
], ListOrgsResponseDTO.prototype, "pageSize", void 0);
