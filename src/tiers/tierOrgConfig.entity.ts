import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsBoolean, IsOptional, IsString, MaxLength } from 'class-validator';
import { Column, Entity, JoinColumn, OneToOne, PrimaryColumn, Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { StandardFields } from '../shared/models/standardField.entity.js';

/** Per-org tier-routing policy: which providers are eligible + whether the resolved model is disclosed to org users. Mirrors `AssistOrgConfig`'s 1:1-with-Organization shape. */
@Entity('tier_org_configs')
export class TierOrgConfig {
  @ApiProperty({
    description: 'Organization that owns this tier-policy row (1:1 with Organization).',
    example: 'a0a0a0a0-1111-2222-3333-444444444444',
    type: String,
    format: 'uuid',
  })
  @PrimaryColumn({ type: 'uuid' })
  organizationId!: string;

  @OneToOne(() => Organization, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization!: Relation<Organization>;

  @ApiProperty({
    description: 'token-svc provider slugs this org has enabled for tier routing. Empty array = all providers eligible.',
    example: ['anthropic', 'openai'],
    type: [String],
  })
  @Column({ name: 'provider_allowlist', type: 'text', array: true, default: '{}' })
  providerAllowlist!: string[];

  @ApiProperty({
    description: 'When true, org users see the resolved model/provider for a tier instead of only the tier name.',
    example: false,
    type: Boolean,
  })
  @Column({ name: 'model_disclosure', type: 'boolean', default: false })
  modelDisclosure!: boolean;

  @ApiPropertyOptional({
    description: 'User who last updated this config.',
    example: 'c1c1c1c1-2222-3333-4444-555555555555',
    type: String,
    format: 'uuid',
    nullable: true,
  })
  @Column({ type: 'uuid', nullable: true })
  updatedByUserId!: string | null;

  @Column(() => StandardFields, { prefix: false })
  standardFields!: StandardFields;
}

export class UpdateTierOrgConfigDTO {
  @ApiPropertyOptional({
    description: 'Replacement provider allowlist. Empty array means all providers are eligible.',
    example: ['anthropic', 'openai'],
    type: [String],
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @MaxLength(64, { each: true })
  providerAllowlist?: string[];

  @ApiPropertyOptional({
    description: 'Whether org users see the resolved model/provider for a tier.',
    example: true,
    type: Boolean,
  })
  @IsOptional()
  @IsBoolean()
  modelDisclosure?: boolean;
}

export class TierOrgConfigViewDTO {
  @ApiProperty({
    description: 'Provider slugs currently enabled for this org. Empty = all providers eligible.',
    example: ['anthropic', 'openai'],
    type: [String],
  })
  providerAllowlist!: string[];

  @ApiProperty({
    description: 'Whether org users see the resolved model/provider for a tier.',
    example: false,
    type: Boolean,
  })
  modelDisclosure!: boolean;

  @ApiPropertyOptional({
    description: 'ISO-8601 timestamp of the last config update.',
    example: '2026-05-09T12:00:00.000Z',
    type: String,
    format: 'date-time',
    nullable: true,
  })
  updatedAt!: string | null;
}
