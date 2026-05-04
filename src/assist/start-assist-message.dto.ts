import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsOptional, IsString, MaxLength, ValidateNested } from 'class-validator';
import { SubmitAssistFormDTO } from './submit-assist-form.dto';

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
