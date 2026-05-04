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
exports.UpdateSecretRefDTO = exports.CreateSecretRefDTO = exports.SecretRef = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const typeorm_1 = require("typeorm");
const organization_entity_1 = require("../auth/organization.entity");
const secretKind_enum_1 = require("../shared/enums/secretKind.enum");
const standardField_entity_1 = require("../shared/models/standardField.entity");
let SecretRef = class SecretRef {
    secretRefId;
    organizationId;
    organization;
    name;
    kind;
    vaultPath;
    isActive;
    standardFields;
};
exports.SecretRef = SecretRef;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], SecretRef.prototype, "secretRefId", void 0);
__decorate([
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], SecretRef.prototype, "organizationId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => organization_entity_1.Organization, { nullable: false }),
    (0, typeorm_1.JoinColumn)({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], SecretRef.prototype, "organization", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], SecretRef.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: secretKind_enum_1.SecretKindENUM, nullable: false }),
    __metadata("design:type", String)
], SecretRef.prototype, "kind", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], SecretRef.prototype, "vaultPath", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], SecretRef.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.Column)(() => standardField_entity_1.StandardFields, { prefix: false }),
    __metadata("design:type", standardField_entity_1.StandardFields)
], SecretRef.prototype, "standardFields", void 0);
exports.SecretRef = SecretRef = __decorate([
    (0, typeorm_1.Unique)('UQ_secret_refs_org_name', ['organizationId', 'name']),
    (0, typeorm_1.Entity)('secret_refs')
], SecretRef);
class CreateSecretRefDTO {
    organizationId;
    name;
    kind;
    value;
}
exports.CreateSecretRefDTO = CreateSecretRefDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Owning organization', format: 'uuid' }),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], CreateSecretRefDTO.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'User-facing label, unique within the org', minLength: 1, maxLength: 100 }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 100),
    __metadata("design:type", String)
], CreateSecretRefDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: secretKind_enum_1.SecretKindENUM, description: 'Secret category for picker filtering' }),
    (0, class_validator_1.IsEnum)(secretKind_enum_1.SecretKindENUM),
    __metadata("design:type", String)
], CreateSecretRefDTO.prototype, "kind", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Plaintext UTF-8 value, max 64KB. Written to Vault and never returned.' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 65536),
    __metadata("design:type", String)
], CreateSecretRefDTO.prototype, "value", void 0);
class UpdateSecretRefDTO {
    name;
}
exports.UpdateSecretRefDTO = UpdateSecretRefDTO;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Human-readable label', minLength: 1, maxLength: 100 }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Length)(1, 100),
    __metadata("design:type", String)
], UpdateSecretRefDTO.prototype, "name", void 0);
