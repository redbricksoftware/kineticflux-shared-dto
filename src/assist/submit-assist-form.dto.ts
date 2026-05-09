import { ApiProperty } from '@nestjs/swagger';
import { IsObject, IsString, IsUUID } from 'class-validator';
import { AssistFormSubmissionValues } from './assist-message-block.dto';

export class SubmitAssistFormDTO {
  @IsString()
  @IsUUID()
  @ApiProperty({
    description: 'callId from the form-prompt block being resumed.',
    example: '6c2f1a8e-4b21-4d2a-9f33-1a2b3c4d5e6f',
    type: String,
    format: 'uuid',
  })
  callId!: string;

  @IsObject()
  @ApiProperty({
    description: 'fieldName -> value map. Secret fields are replaced with { variableName } references created via the secrets-from-form endpoint; never send raw secrets here.',
    type: 'object',
    additionalProperties: true,
  })
  values!: AssistFormSubmissionValues;
}
