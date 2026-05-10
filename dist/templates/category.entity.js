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
exports.AssignCategoriesDTO = exports.CategoryRowDTO = exports.UpdateCategoryDTO = exports.CreateCategoryDTO = exports.Category = exports.CATEGORY_COLOR_KEYS = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const typeorm_1 = require("typeorm");
const decorators_1 = require("../shared/decorators");
/** Curated palette keys; must stay in sync with web/src/modals/TemplatesCatalogModal/categoryPalette.ts */
exports.CATEGORY_COLOR_KEYS = ['SLATE', 'BLUE', 'INDIGO', 'VIOLET', 'EMERALD', 'AMBER', 'ROSE', 'STONE'];
let Category = class Category {
    categoryId;
    name;
    icon;
    color;
    description;
    createdBy;
    createdAt;
    updatedAt;
};
exports.Category = Category;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Primary key for the Category row.',
        example: '7e2c4a30-7b9c-4f8a-9c1e-1234567890ab',
        type: String,
        format: 'uuid',
    }),
    (0, decorators_1.PrimaryUuidV7Column)(),
    __metadata("design:type", String)
], Category.prototype, "categoryId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Display label.',
        example: 'Communication',
        type: String,
        maxLength: 64,
    }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 64, nullable: false }),
    __metadata("design:type", String)
], Category.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Lucide icon name.',
        example: 'message-square',
        type: String,
        maxLength: 64,
    }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 64, nullable: false }),
    __metadata("design:type", String)
], Category.prototype, "icon", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Curated palette color key (see CATEGORY_COLOR_KEYS).',
        example: 'BLUE',
        enum: exports.CATEGORY_COLOR_KEYS,
    }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 16, nullable: false }),
    __metadata("design:type", String)
], Category.prototype, "color", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Optional description text.',
        example: 'Slack, Teams, email components.',
        type: String,
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Category.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'User id of the creator. Null for seed/platform categories.',
        example: '11111111-1111-1111-1111-111111111111',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], Category.prototype, "createdBy", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Row creation timestamp.',
        type: String,
        format: 'date-time',
    }),
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], Category.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Row last-updated timestamp.',
        type: String,
        format: 'date-time',
    }),
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], Category.prototype, "updatedAt", void 0);
exports.Category = Category = __decorate([
    (0, typeorm_1.Entity)('categories')
], Category);
class CreateCategoryDTO {
    name;
    icon;
    color;
    description;
}
exports.CreateCategoryDTO = CreateCategoryDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Display label.',
        example: 'Communication',
        type: String,
        maxLength: 64,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], CreateCategoryDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Lucide icon name.',
        example: 'message-square',
        type: String,
        maxLength: 64,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], CreateCategoryDTO.prototype, "icon", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Curated palette color key.',
        enum: exports.CATEGORY_COLOR_KEYS,
    }),
    (0, class_validator_1.IsIn)(exports.CATEGORY_COLOR_KEYS),
    __metadata("design:type", String)
], CreateCategoryDTO.prototype, "color", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Optional description text.',
        example: 'Slack, Teams, email components.',
        type: String,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateCategoryDTO.prototype, "description", void 0);
class UpdateCategoryDTO {
    name;
    icon;
    color;
    description;
}
exports.UpdateCategoryDTO = UpdateCategoryDTO;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'New display label.',
        example: 'Communication',
        type: String,
        maxLength: 64,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateCategoryDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'New Lucide icon name.',
        example: 'message-square',
        type: String,
        maxLength: 64,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateCategoryDTO.prototype, "icon", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'New palette color key.',
        enum: exports.CATEGORY_COLOR_KEYS,
    }),
    (0, class_validator_1.IsIn)(exports.CATEGORY_COLOR_KEYS),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateCategoryDTO.prototype, "color", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'New description text. `null` clears the column.',
        example: 'Slack, Teams, email components.',
        type: String,
        nullable: true,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], UpdateCategoryDTO.prototype, "description", void 0);
class CategoryRowDTO {
    categoryId;
    name;
    icon;
    color;
    description;
    createdBy;
    createdAt;
    updatedAt;
}
exports.CategoryRowDTO = CategoryRowDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Category primary key.',
        example: '7e2c4a30-7b9c-4f8a-9c1e-1234567890ab',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], CategoryRowDTO.prototype, "categoryId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Display label.',
        example: 'Communication',
        type: String,
    }),
    __metadata("design:type", String)
], CategoryRowDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Lucide icon name.',
        example: 'message-square',
        type: String,
    }),
    __metadata("design:type", String)
], CategoryRowDTO.prototype, "icon", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Curated palette color key.',
        enum: exports.CATEGORY_COLOR_KEYS,
    }),
    __metadata("design:type", String)
], CategoryRowDTO.prototype, "color", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Optional description text.',
        example: 'Slack, Teams, email components.',
        type: String,
        nullable: true,
    }),
    __metadata("design:type", Object)
], CategoryRowDTO.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'User id of the creator. Null for seed/platform categories.',
        example: '11111111-1111-1111-1111-111111111111',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    __metadata("design:type", Object)
], CategoryRowDTO.prototype, "createdBy", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Row creation timestamp.',
        type: String,
        format: 'date-time',
    }),
    __metadata("design:type", Date)
], CategoryRowDTO.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Row last-updated timestamp.',
        type: String,
        format: 'date-time',
    }),
    __metadata("design:type", Date)
], CategoryRowDTO.prototype, "updatedAt", void 0);
/** Body shape for assigning categories — used by template controllers. */
class AssignCategoriesDTO {
    categoryIds;
}
exports.AssignCategoriesDTO = AssignCategoriesDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Set of Category ids to assign to the target template (replaces previous assignments).',
        type: [String],
        format: 'uuid',
        example: ['7e2c4a30-7b9c-4f8a-9c1e-1234567890ab'],
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayUnique)(),
    __metadata("design:type", Array)
], AssignCategoriesDTO.prototype, "categoryIds", void 0);
