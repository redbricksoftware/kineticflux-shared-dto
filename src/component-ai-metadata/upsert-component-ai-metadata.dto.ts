import { IsOptional, IsString, MaxLength, ValidateIf } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpsertComponentAIMetadataDTO {
  @ApiProperty({ required: false, nullable: true, maxLength: 2000 })
  @IsOptional()
  @ValidateIf((_, v) => v !== null)
  @IsString()
  @MaxLength(2000)
  aiSummary?: string | null;

  @ApiProperty({ required: false, nullable: true, maxLength: 8000 })
  @IsOptional()
  @ValidateIf((_, v) => v !== null)
  @IsString()
  @MaxLength(8000)
  aiSystemPromptNotes?: string | null;
}
