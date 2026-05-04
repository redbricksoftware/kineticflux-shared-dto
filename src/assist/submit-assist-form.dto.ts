import { ApiProperty } from '@nestjs/swagger';
import { IsObject, IsString, IsUUID } from 'class-validator';
import { AssistFormSubmissionValues } from './assist-message-block.dto';

export class SubmitAssistFormDTO {
  @IsString()
  @IsUUID()
  @ApiProperty({ description: 'callId from the form-prompt block being resumed' })
  callId!: string;

  @IsObject()
  @ApiProperty({ description: 'fieldName -> value (secrets replaced with { variableName })', type: 'object', additionalProperties: true })
  values!: AssistFormSubmissionValues;
}
