import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString, Length, MaxLength } from 'class-validator';
import { Column, Entity, JoinColumn, OneToOne, PrimaryColumn, Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity';
import { AssistModeENUM } from '../shared/enums/assistMode.enum';
import { AssistProviderENUM } from '../shared/enums/assistProvider.enum';
import { StandardFields } from '../shared/models/standardField.entity';

@Entity('assist_org_configs')
export class AssistOrgConfig {
  @PrimaryColumn({ type: 'uuid' })
  organizationId: string;

  @OneToOne(() => Organization, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization: Relation<Organization>;

  @Column({ type: 'enum', enum: AssistProviderENUM, nullable: false })
  provider: AssistProviderENUM;

  @Column({ type: 'text', nullable: false })
  modelId: string;

  @Column({ type: 'uuid', nullable: true })
  apiKeySecretRefId: string | null;

  @Column({ type: 'text', nullable: true })
  baseUrl: string | null;

  @Column({ type: 'uuid', nullable: true })
  updatedByUserId: string | null;

  @Column(() => StandardFields, { prefix: false })
  standardFields: StandardFields;
}

export class UpdateAssistOrgConfigDTO {
  @ApiPropertyOptional({ enum: AssistModeENUM, description: 'Mode transition; validated server-side per the transition matrix' })
  @IsOptional()
  @IsEnum(AssistModeENUM)
  mode?: AssistModeENUM;

  @ApiPropertyOptional({ enum: AssistProviderENUM, description: 'Honored only when target mode is ORG_KEY' })
  @IsOptional()
  @IsEnum(AssistProviderENUM)
  provider?: AssistProviderENUM;

  @ApiPropertyOptional({ description: 'Curated model id; honored only when target mode is ORG_KEY', maxLength: 100 })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  modelId?: string;

  @ApiPropertyOptional({ description: 'Plaintext API key. Honored only when target mode is ORG_KEY.', minLength: 1, maxLength: 1024 })
  @IsOptional()
  @IsString()
  @Length(1, 1024)
  apiKey?: string;

  @ApiPropertyOptional({ description: 'Base URL for Ollama. Defaults to http://localhost:11434 at resolve time.', maxLength: 500 })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  baseUrl?: string;
}

export interface AssistOrgConfigViewDTO {
  mode: AssistModeENUM;
  provider: AssistProviderENUM | null;
  modelId: string | null;
  hasApiKey: boolean;
  updatedAt: string | null;
  baseUrl: string | null;
}
