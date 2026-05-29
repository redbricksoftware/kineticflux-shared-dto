import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString, IsUUID } from 'class-validator';
import { QuoteStatusENUM } from '../../shared/enums/quote-status.enum.js';
import { QuoteCloseReasonENUM } from '../../shared/enums/quote-close-reason.enum.js';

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
}
