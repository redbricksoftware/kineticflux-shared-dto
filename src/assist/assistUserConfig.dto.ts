import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEnum, IsOptional, IsString, IsUrl, MaxLength } from 'class-validator';
import { AssistProviderENUM } from '../shared/enums/assistProvider.enum.js';

/** Self-service view of a user's personal Assist config. Never includes the key. */
export class AssistUserConfigViewDTO {
  @ApiProperty({ description: 'The user-selected provider, or null when no personal config is set.', enum: AssistProviderENUM, nullable: true })
  provider!: AssistProviderENUM | null;

  @ApiProperty({ description: 'The user-selected model id, or null.', type: String, nullable: true })
  modelId!: string | null;

  @ApiProperty({ description: 'Whether the user has a personal API key stored (the key itself is never returned).', type: Boolean })
  hasApiKey!: boolean;

  @ApiProperty({ description: 'Optional provider base URL override, or null.', type: String, nullable: true })
  baseUrl!: string | null;

  @ApiProperty({ description: 'ISO timestamp the config was last updated, or null when unset.', type: String, nullable: true })
  updatedAt!: string | null;
}

/** PATCH body for a user's own Assist config. All fields optional (partial update). */
export class UpdateAssistUserConfigDTO {
  @IsOptional()
  @IsEnum(AssistProviderENUM)
  @ApiPropertyOptional({ description: 'Provider for the user\'s personal Assist key.', enum: AssistProviderENUM })
  provider?: AssistProviderENUM;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  @ApiPropertyOptional({ description: 'Model id to use with the personal key.', type: String, maxLength: 200 })
  modelId?: string;

  @IsOptional()
  @IsString()
  @MaxLength(10000)
  @ApiPropertyOptional({ description: 'The provider API key (write-only; never returned).', type: String, maxLength: 10000 })
  apiKey?: string;

  // A cleared form field arrives as ''. Store it as null, because readers fall
  // back with `??`, which an empty string would defeat.
  @Transform(({ value }) => (typeof value === 'string' && value.trim() === '' ? null : value))
  @IsOptional()
  @IsUrl({ require_protocol: true, protocols: ['http', 'https'], require_tld: false })
  @MaxLength(2048)
  @ApiPropertyOptional({ description: 'Optional provider base URL override (e.g. self-hosted Ollama). Null or empty clears it.', type: String, nullable: true, maxLength: 2048 })
  baseUrl?: string | null;
}
