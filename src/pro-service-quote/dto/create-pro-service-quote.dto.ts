import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString, MaxLength, Min } from 'class-validator';

export class CreateProServiceQuoteDTO {
  @ApiProperty() @IsInt() @Min(0)
  minutesLow!: number;

  @ApiProperty() @IsInt() @Min(0)
  minutesHigh!: number;

  @ApiProperty({ maxLength: 240 }) @IsString() @MaxLength(240)
  headlineSummary!: string;

  @ApiProperty() @IsString()
  narrative!: string;

  @ApiProperty({ required: false }) @IsOptional() @IsString()
  conversationSummary?: string;

  @ApiProperty({ required: false }) @IsOptional() @IsString()
  orgNotes?: string;
}
