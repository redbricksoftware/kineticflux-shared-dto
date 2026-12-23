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
import { IsBoolean, IsEnum, IsOptional, IsString, Length } from 'class-validator';
import { SecretKindENUM } from '../shared/enums/secretKind.enum.js';
// N17: request DTOs for the SecretRef surface. Co-located here (a *.dto.ts file)
// rather than inside secretRef.entity.ts so the entity module stays
// entity-only. Re-exported via the secrets barrel, so root-barrel and
// `@kineticflux/shared-dto/secrets/secretRef.dto` imports both resolve.
export class CreateSecretRefDTO {
    name;
    kind;
    value;
    allowedOnAgents;
}
__decorate([
    ApiProperty({
        description: 'User-facing label for the secret. Unique per (organizationId, name).',
        example: 'Slack OAuth — Production',
        type: String,
        minLength: 1,
        maxLength: 100,
    }),
    IsString(),
    Length(1, 100),
    __metadata("design:type", String)
], CreateSecretRefDTO.prototype, "name", void 0);
__decorate([
    ApiProperty({
        description: 'Secret category. Used by pickers to filter to compatible kinds.',
        enum: SecretKindENUM,
        enumName: 'SecretKindENUM',
        example: SecretKindENUM.API_KEY,
    }),
    IsEnum(SecretKindENUM),
    __metadata("design:type", String)
], CreateSecretRefDTO.prototype, "kind", void 0);
__decorate([
    ApiProperty({
        description: 'Plaintext UTF-8 value, max 64KB. Written to Vault server-side and never returned by any read endpoint.',
        example: '********',
        type: String,
        minLength: 1,
        maxLength: 65536,
    }),
    IsString(),
    Length(1, 65536),
    __metadata("design:type", String)
], CreateSecretRefDTO.prototype, "value", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Whether flows that run on an on-prem agent may use this secret. False when it is left out on create.', example: false, type: Boolean }),
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], CreateSecretRefDTO.prototype, "allowedOnAgents", void 0);
export class UpdateSecretRefDTO {
    name;
}
__decorate([
    ApiPropertyOptional({
        description: 'New human-readable label. Must remain unique per (organizationId, name).',
        example: 'Slack OAuth — Production (renamed)',
        type: String,
        minLength: 1,
        maxLength: 100,
    }),
    IsString(),
    IsOptional(),
    Length(1, 100),
    __metadata("design:type", String)
], UpdateSecretRefDTO.prototype, "name", void 0);
