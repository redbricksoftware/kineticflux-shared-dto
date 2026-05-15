import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';
import { QuoteStatusENUM } from '../../shared/enums/quote-status.enum';
import { QuoteCloseReasonENUM } from '../../shared/enums/quote-close-reason.enum';

export class UpdateProServiceQuoteDTO {
  @ApiProperty({ required: false, enum: QuoteStatusENUM }) @IsOptional() @IsEnum(QuoteStatusENUM)
  status?: QuoteStatusENUM;

  @ApiProperty({ required: false }) @IsOptional() @IsUUID()
  assignedAdminUserId?: string;

  @ApiProperty({ required: false }) @IsOptional() @IsString()
  adminNotes?: string;

  @ApiProperty({ required: false }) @IsOptional() @IsString()
  orgNotes?: string;

  @ApiProperty({ required: false, enum: QuoteCloseReasonENUM }) @IsOptional() @IsEnum(QuoteCloseReasonENUM)
  closeReason?: QuoteCloseReasonENUM;

  @ApiProperty({ required: false, maxLength: 240 }) @IsOptional() @IsString() @MaxLength(240)
  headlineSummary?: string;

  @ApiProperty({ required: false }) @IsOptional() @IsString()
  narrative?: string;
}
