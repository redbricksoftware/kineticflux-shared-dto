import { ApiProperty } from '@nestjs/swagger';
import { IsString, Length, Matches } from 'class-validator';

export class CreateLlmDTO {
  @ApiProperty({ description: 'Vendor slug.', example: 'anthropic', type: String, minLength: 1, maxLength: 100 })
  @IsString()
  @Length(1, 100)
  @Matches(/^[a-z0-9-]+$/)
  slug!: string;

  @ApiProperty({ description: 'Display name.', example: 'Anthropic', type: String, minLength: 1, maxLength: 200 })
  @IsString()
  @Length(1, 200)
  displayName!: string;
}

export class LlmRowDTO {
  @ApiProperty({ description: 'LLM id.', type: String, format: 'uuid' })
  id!: string;

  @ApiProperty({ description: 'Vendor slug.', example: 'anthropic', type: String })
  slug!: string;

  @ApiProperty({ description: 'Display name.', example: 'Anthropic', type: String })
  displayName!: string;
}
