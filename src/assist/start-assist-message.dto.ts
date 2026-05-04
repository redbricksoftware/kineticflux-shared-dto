import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsOptional, IsString, MaxLength, ValidateNested } from 'class-validator';
import { SubmitAssistFormDTO } from './submit-assist-form.dto';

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
  @ApiProperty({ required: false, description: 'Plain user text' })
  text?: string;

  @IsOptional()
  @ValidateNested()
  @Type(() => SubmitAssistFormDTO)
  @ApiProperty({ required: false, type: () => SubmitAssistFormDTO })
  formSubmission?: SubmitAssistFormDTO;
}
