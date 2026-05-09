import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString, IsUUID, Length } from 'class-validator';
import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Relation,
  Unique,
} from 'typeorm';
import { Organization } from '../auth/organization.entity';
import { SecretKindENUM } from '../shared/enums/secretKind.enum';
import { StandardFields } from '../shared/models/standardField.entity';

@Unique('UQ_secret_refs_org_name', ['organizationId', 'name'])
@Entity('secret_refs')
export class SecretRef {
  @ApiProperty({
    description: 'Secret reference primary key (UUID v4).',
    example: '7f4d2a3b-9b1d-4a3b-8e2f-0a1b2c3d4e5f',
    type: String,
    format: 'uuid',
  })
  @PrimaryGeneratedColumn('uuid')
  secretRefId: string;

  @ApiProperty({
    description: 'Owning organization id.',
    example: '11111111-2222-3333-4444-555555555555',
    type: String,
    format: 'uuid',
  })
  @Index()
  @Column({ type: 'uuid', nullable: false })
  organizationId: string;

  @ManyToOne(() => Organization, { nullable: false })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization: Relation<Organization>;

  @ApiProperty({
    description: 'User-facing label for the secret. Unique per (organizationId, name).',
    example: 'Slack OAuth — Production',
    type: String,
  })
  @Column({ type: 'text', nullable: false })
  name: string;

  @ApiProperty({
    description: 'Secret category. Used by pickers to filter to compatible kinds.',
    enum: SecretKindENUM,
    enumName: 'SecretKindENUM',
    example: SecretKindENUM.OAUTH_TOKEN,
  })
  @Column({ type: 'enum', enum: SecretKindENUM, nullable: false })
  kind: SecretKindENUM;

  @ApiProperty({
    description: 'Vault path where the encrypted value is stored. The plaintext is never returned by the API.',
    example: 'kf/org/11111111-2222-3333-4444-555555555555/secret/7f4d2a3b-9b1d-4a3b-8e2f-0a1b2c3d4e5f',
    type: String,
  })
  @Column({ type: 'text', nullable: false })
  vaultPath: string;

  @ApiProperty({
    description: 'Soft-disable flag. Inactive refs cannot be resolved by the runner; defaults to true on create.',
    example: true,
    type: Boolean,
    default: true,
  })
  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @Column(() => StandardFields, { prefix: false })
  standardFields: StandardFields;
}

export class CreateSecretRefDTO {
  @ApiProperty({
    description: 'Owning organization id. Must match the URL :orgId for org-scoped routes.',
    example: '11111111-2222-3333-4444-555555555555',
    type: String,
    format: 'uuid',
  })
  @IsUUID()
  organizationId: string;

  @ApiProperty({
    description: 'User-facing label for the secret. Unique per (organizationId, name).',
    example: 'Slack OAuth — Production',
    type: String,
    minLength: 1,
    maxLength: 100,
  })
  @IsString()
  @Length(1, 100)
  name: string;

  @ApiProperty({
    description: 'Secret category. Used by pickers to filter to compatible kinds.',
    enum: SecretKindENUM,
    enumName: 'SecretKindENUM',
    example: SecretKindENUM.API_KEY,
  })
  @IsEnum(SecretKindENUM)
  kind: SecretKindENUM;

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
  value: string;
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
}
