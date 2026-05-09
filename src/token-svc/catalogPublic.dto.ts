import { ApiProperty } from '@nestjs/swagger';

export class PublicLlmDTO {
  @ApiProperty({ description: 'Vendor slug.', example: 'anthropic', type: String })
  slug!: string;

  @ApiProperty({ description: 'Display name.', example: 'Anthropic', type: String })
  displayName!: string;
}

export class PublicModelPriceDTO {
  @ApiProperty({ description: 'Integer micro-cents per token.', example: '300', type: String })
  inputMicroCentsPerToken!: string;

  @ApiProperty({ description: 'Integer micro-cents per token.', example: '1500', type: String })
  outputMicroCentsPerToken!: string;

  @ApiProperty({ description: 'Integer micro-cents per token.', example: '0', type: String })
  cacheWriteMicroCentsPerToken!: string;

  @ApiProperty({ description: 'Integer micro-cents per token.', example: '0', type: String })
  cacheReadMicroCentsPerToken!: string;

  @ApiProperty({ description: 'ISO-4217 currency code.', example: 'USD', type: String })
  currency!: string;

  @ApiProperty({ description: 'Effective-from datetime.', type: String, format: 'date-time' })
  effectiveFrom!: string;
}

export class PublicModelDTO {
  @ApiProperty({ description: 'Owning LLM slug.', example: 'anthropic', type: String })
  llm!: string;

  @ApiProperty({ description: 'Model slug.', example: 'claude-sonnet-4-6', type: String })
  slug!: string;

  @ApiProperty({ description: 'Display name.', example: 'Claude Sonnet 4.6', type: String })
  displayName!: string;

  @ApiProperty({ description: 'Currently active price.', type: () => PublicModelPriceDTO })
  currentPrice!: PublicModelPriceDTO;
}
