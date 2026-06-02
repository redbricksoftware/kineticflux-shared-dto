import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';
import { QuoteStatusENUM } from '../../shared/enums/quote-status.enum.js';
import { QuoteCloseReasonENUM } from '../../shared/enums/quote-close-reason.enum.js';

export class UpdateProServiceQuoteDTO {
  @ApiProperty({ required: false, enum: QuoteStatusENUM }) @IsOptional() @IsEnum(QuoteStatusENUM)
  status?: QuoteStatusENUM;

  @ApiProperty({ required: false }) @IsOptional() @IsUUID()
  assignedAdminUserId?: string;

  @ApiProperty({ required: false }) @IsOptional() @IsString() @MaxLength(10000)
  adminNotes?: string;

  @ApiProperty({ required: false }) @IsOptional() @IsString() @MaxLength(10000)
  orgNotes?: string;

  @ApiProperty({ required: false, enum: QuoteCloseReasonENUM }) @IsOptional() @IsEnum(QuoteCloseReasonENUM)
  closeReason?: QuoteCloseReasonENUM;
}
