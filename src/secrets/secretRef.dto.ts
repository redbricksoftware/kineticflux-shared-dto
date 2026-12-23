import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsEnum, IsOptional, IsString, Length } from 'class-validator';
import { SecretKindENUM } from '../shared/enums/secretKind.enum.js';

// N17: request DTOs for the SecretRef surface. Co-located here (a *.dto.ts file)
// rather than inside secretRef.entity.ts so the entity module stays
// entity-only. Re-exported via the secrets barrel, so root-barrel and
// `@kineticflux/shared-dto/secrets/secretRef.dto` imports both resolve.

export class CreateSecretRefDTO {
  @ApiProperty({
    description: 'User-facing label for the secret. Unique per (organizationId, name).',
    example: 'Slack OAuth — Production',
    type: String,
    minLength: 1,
    maxLength: 100,
  })
  @IsString()
  @Length(1, 100)
  name!: string;

  @ApiProperty({
    description: 'Secret category. Used by pickers to filter to compatible kinds.',
    enum: SecretKindENUM,
    enumName: 'SecretKindENUM',
    example: SecretKindENUM.API_KEY,
  })
  @IsEnum(SecretKindENUM)
  kind!: SecretKindENUM;

  @ApiProperty({
    description:
      'Plaintext UTF-8 value, max 64KB. Written to Vault server-side and never returned by any read endpoint.',
    example: '********',
    type: String,
    minLength: 1,
    maxLength: 65536,
  })
  @IsString()
  @Length(1, 65536)
  value!: string;

  @ApiPropertyOptional({ description: 'Whether flows that run on an on-prem agent may use this secret. False when it is left out on create.', example: false, type: Boolean })
  @IsOptional()
  @IsBoolean()
  allowedOnAgents?: boolean;
}

export class UpdateSecretRefDTO {
  @ApiPropertyOptional({
    description: 'New human-readable label. Must remain unique per (organizationId, name).',
    example: 'Slack OAuth — Production (renamed)',
    type: String,
    minLength: 1,
    maxLength: 100,
  })
  @IsString()
  @IsOptional()
  @Length(1, 100)
  name?: string;

  @ApiPropertyOptional({ description: 'Whether flows that run on an on-prem agent may use this secret. False when it is left out on create.', example: false, type: Boolean })
  @IsOptional()
  @IsBoolean()
  allowedOnAgents?: boolean;
}
