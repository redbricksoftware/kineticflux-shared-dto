import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString, MaxLength, Min } from 'class-validator';

export class CreateProServiceQuoteDTO {
  @ApiProperty() @IsInt() @Min(0)
  minutesLow!: number;

  @ApiProperty() @IsInt() @Min(0)
  minutesHigh!: number;

  @ApiProperty({ maxLength: 240 }) @IsString() @MaxLength(240)
  headlineSummary!: string;

  @ApiProperty({ maxLength: 10000 }) @IsString() @MaxLength(10000)
  narrative!: string;

  @ApiProperty({ required: false, maxLength: 10000 }) @IsOptional() @IsString() @MaxLength(10000)
  conversationSummary?: string;

  @ApiProperty({ required: false, maxLength: 10000 }) @IsOptional() @IsString() @MaxLength(10000)
  orgNotes?: string;
}
