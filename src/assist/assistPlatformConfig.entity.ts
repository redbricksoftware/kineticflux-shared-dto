import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString, Length, MaxLength } from 'class-validator';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { AssistProviderENUM } from '../shared/enums/assistProvider.enum';
import { StandardFields } from '../shared/models/standardField.entity';

@Entity('assist_platform_configs')
export class AssistPlatformConfig {
  @PrimaryGeneratedColumn('uuid')
  assistPlatformConfigId: string;

  @Column({ type: 'enum', enum: AssistProviderENUM, nullable: false })
  provider: AssistProviderENUM;

  @Column({ type: 'text', nullable: false })
  modelId: string;

  @Column({ type: 'text', nullable: true })
  apiKeyVaultPath: string | null;

  @Column({ type: 'text', nullable: true })
  baseUrl: string | null;

  @Column({ type: 'uuid', nullable: true })
  updatedByUserId: string | null;

  @Column(() => StandardFields, { prefix: false })
  standardFields: StandardFields;
}

export class UpdateAssistPlatformConfigDTO {
  @ApiPropertyOptional({ enum: AssistProviderENUM })
  @IsOptional()
  @IsEnum(AssistProviderENUM)
  provider?: AssistProviderENUM;

  @ApiPropertyOptional({ description: 'Curated model id from /admin/assist-config/models', maxLength: 100 })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  modelId?: string;

  @ApiPropertyOptional({ description: 'Plaintext API key. Sent only when rotating.', minLength: 1, maxLength: 1024 })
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

export interface AssistPlatformConfigViewDTO {
  provider: AssistProviderENUM | null;
  modelId: string | null;
  hasApiKey: boolean;
  updatedAt: string | null;
  baseUrl: string | null;
}
