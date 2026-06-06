import { ApiProperty } from '@nestjs/swagger';
import { IsObject, IsString, Matches, MaxLength } from 'class-validator';
import { AssistConfirmationSubmission, AssistFormSubmissionValues } from './assist-message-block.dto.js';
import { MaxJsonSize } from '../shared/validators/maxJsonSize.validator.js';

export class SubmitAssistFormDTO {
  @IsString()
  @MaxLength(128)
  @Matches(/^[A-Za-z0-9_-]+$/, { message: 'callId must be alphanumeric/underscore/hyphen' })
  @ApiProperty({
    description: 'callId from the form-prompt or confirmation-required block being resumed (a uuid for forms, or an Anthropic tool_use id like "toolu_..." for confirmations).',
    example: 'toolu_01A09q90qw90lq917835lq9',
    type: String,
  })
  callId!: string;

  @IsObject()
  @MaxJsonSize(64 * 1024)
  @ApiProperty({
    description: 'fieldName -> value map. Secret fields are replaced with { variableName } references created via the secrets-from-form endpoint; never send raw secrets here. Serialized JSON capped at 64 KB.',
    type: 'object',
    additionalProperties: true,
  })
  values!: AssistFormSubmissionValues | AssistConfirmationSubmission;
}
