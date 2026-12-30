import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsObject, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

/** One model mapping in a tier-version's ordered candidate list. `provider` is the slug of the vendor in the catalog of the token service. */
export class TierCandidateDTO {
  @ApiProperty({ description: 'Slug of the vendor in the catalog of the token service: "anthropic" / "openai" / "aws-bedrock".' })
  @IsString() @MinLength(1) @MaxLength(64)
  provider!: string;

  @ApiProperty({ description: 'Slug of the model in that catalog.' })
  @IsString() @MinLength(1) @MaxLength(128)
  modelSlug!: string;

  @ApiPropertyOptional({ description: 'Per-candidate config: { reasoningEffort?, temperature?, maxOutputTokens? }.' })
  @IsOptional() @IsObject()
  config?: Record<string, unknown>;
}
