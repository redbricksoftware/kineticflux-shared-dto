import { IsOptional, IsString, MaxLength, ValidateIf } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpsertComponentAIMetadataDTO {
  @ApiPropertyOptional({
    description:
      'Short DB-stored summary describing the component for AI features. Pass `null` to clear; absence leaves the value unchanged.',
    example: 'Send a message to a Slack channel as a bot user.',
    type: String,
    maxLength: 2000,
    nullable: true,
  })
  @IsOptional()
  @ValidateIf((_, v) => v !== null)
  @IsString()
  @MaxLength(2000)
  aiSummary?: string | null;

  @ApiPropertyOptional({
    description:
      'Longer DB-stored notes appended to the system prompt when the AI Integration Builder selects this component. Pass `null` to clear.',
    example: 'Prefer channel IDs over names. Format messages with mrkdwn.',
    type: String,
    maxLength: 8000,
    nullable: true,
  })
  @IsOptional()
  @ValidateIf((_, v) => v !== null)
  @IsString()
  @MaxLength(8000)
  aiSystemPromptNotes?: string | null;
}
