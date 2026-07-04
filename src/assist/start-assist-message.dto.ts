import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsOptional, IsString, IsUUID, MaxLength, ValidateNested } from 'class-validator';
import { SubmitAssistFormDTO } from './submit-assist-form.dto.js';

/**
 * Body of `POST /organizations/:orgId/flows/:flowId/assist/messages`.
 *
 * INVARIANT: exactly one of `text` or `formSubmission` must be provided.
 * Enforced server-side in `AssistController.messages` because class-validator
 * cannot express the exactly-one-of constraint cleanly. Both-empty and
 * both-set requests return 400.
 */
export class StartAssistMessageDTO {
  @IsOptional()
  @IsString()
  @MaxLength(8000)
  @ApiPropertyOptional({
    description: 'Plain user text (mutually exclusive with formSubmission, max 8000 chars).',
    example: 'Add a Slack notifier after the Filter component.',
    type: String,
    maxLength: 8000,
  })
  text?: string;

  @IsOptional()
  @ValidateNested()
  @Type(() => SubmitAssistFormDTO)
  @ApiPropertyOptional({
    description: 'Form submission resuming a prior form-prompt block (mutually exclusive with text).',
    type: () => SubmitAssistFormDTO,
  })
  formSubmission?: SubmitAssistFormDTO;

  @IsOptional()
  @IsUUID()
  @ApiPropertyOptional({
    description: 'ORG surface only: target conversation to append to. Absent → a new conversation is lazily created (text turns only). Ignored on the FLOW surface.',
    type: String,
    format: 'uuid',
  })
  conversationId?: string;
}
