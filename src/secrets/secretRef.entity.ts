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
  @PrimaryGeneratedColumn('uuid')
  secretRefId: string;

  @Index()
  @Column({ type: 'uuid', nullable: false })
  organizationId: string;

  @ManyToOne(() => Organization, { nullable: false })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization: Relation<Organization>;

  @Column({ type: 'text', nullable: false })
  name: string;

  @Column({ type: 'enum', enum: SecretKindENUM, nullable: false })
  kind: SecretKindENUM;

  @Column({ type: 'text', nullable: false })
  vaultPath: string;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @Column(() => StandardFields, { prefix: false })
  standardFields: StandardFields;
}

export class CreateSecretRefDTO {
  @ApiProperty({ description: 'Owning organization', format: 'uuid' })
  @IsUUID()
  organizationId: string;

  @ApiProperty({ description: 'User-facing label, unique within the org', minLength: 1, maxLength: 100 })
  @IsString()
  @Length(1, 100)
  name: string;

  @ApiProperty({ enum: SecretKindENUM, description: 'Secret category for picker filtering' })
  @IsEnum(SecretKindENUM)
  kind: SecretKindENUM;

  @ApiProperty({ description: 'Plaintext UTF-8 value, max 64KB. Written to Vault and never returned.' })
  @IsString()
  @Length(1, 65536)
  value: string;
}

export class UpdateSecretRefDTO {
  @ApiPropertyOptional({ description: 'Human-readable label', minLength: 1, maxLength: 100 })
  @IsString()
  @IsOptional()
  @Length(1, 100)
  name?: string;
}
