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
/** Curated palette keys; must stay in sync with web/src/modals/TemplatesCatalogModal/categoryPalette.ts */
exports.CATEGORY_COLOR_KEYS = [
    'SLATE',
    'BLUE',
    'INDIGO',
    'VIOLET',
    'EMERALD',
    'AMBER',
    'ROSE',
    'STONE',
];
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
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Category.prototype, "categoryId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 64, nullable: false }),
    __metadata("design:type", String)
], Category.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 64, nullable: false }),
    __metadata("design:type", String)
], Category.prototype, "icon", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 16, nullable: false }),
    __metadata("design:type", String)
], Category.prototype, "color", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Category.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], Category.prototype, "createdBy", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], Category.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], Category.prototype, "updatedAt", void 0);
exports.Category = Category = __decorate([
    (0, typeorm_1.Entity)('Categories')
], Category);
class CreateCategoryDTO {
    name;
    icon;
    color;
    description;
}
exports.CreateCategoryDTO = CreateCategoryDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ maxLength: 64 }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], CreateCategoryDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ maxLength: 64, description: 'Lucide icon name' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], CreateCategoryDTO.prototype, "icon", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: exports.CATEGORY_COLOR_KEYS }),
    (0, class_validator_1.IsIn)(exports.CATEGORY_COLOR_KEYS),
    __metadata("design:type", String)
], CreateCategoryDTO.prototype, "color", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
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
    (0, swagger_1.ApiPropertyOptional)({ maxLength: 64 }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateCategoryDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ maxLength: 64 }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateCategoryDTO.prototype, "icon", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ enum: exports.CATEGORY_COLOR_KEYS }),
    (0, class_validator_1.IsIn)(exports.CATEGORY_COLOR_KEYS),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateCategoryDTO.prototype, "color", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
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
    (0, swagger_1.ApiProperty)({ format: 'uuid' }),
    __metadata("design:type", String)
], CategoryRowDTO.prototype, "categoryId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], CategoryRowDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], CategoryRowDTO.prototype, "icon", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: exports.CATEGORY_COLOR_KEYS }),
    __metadata("design:type", String)
], CategoryRowDTO.prototype, "color", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ nullable: true }),
    __metadata("design:type", Object)
], CategoryRowDTO.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ format: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], CategoryRowDTO.prototype, "createdBy", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Date)
], CategoryRowDTO.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Date)
], CategoryRowDTO.prototype, "updatedAt", void 0);
/** Body shape for assigning categories — used by template controllers. */
class AssignCategoriesDTO {
    categoryIds;
}
exports.AssignCategoriesDTO = AssignCategoriesDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [String], format: 'uuid' }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayUnique)(),
    __metadata("design:type", Array)
], AssignCategoriesDTO.prototype, "categoryIds", void 0);
