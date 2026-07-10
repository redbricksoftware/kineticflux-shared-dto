import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsObject, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

/** One model mapping in a tier-version's ordered candidate list. `provider` === the token-svc Llm.slug. */
export class TierCandidateDTO {
  @ApiProperty({ description: 'token-svc Llm.slug, e.g. "anthropic" / "openai" / "aws-bedrock".' })
  @IsString() @MinLength(1) @MaxLength(64)
  provider!: string;

  @ApiProperty({ description: 'token-svc Model.slug.' })
  @IsString() @MinLength(1) @MaxLength(128)
  modelSlug!: string;

  @ApiPropertyOptional({ description: 'Per-candidate config: { reasoningEffort?, temperature?, maxOutputTokens? }.' })
  @IsOptional() @IsObject()
  config?: Record<string, unknown>;
}
