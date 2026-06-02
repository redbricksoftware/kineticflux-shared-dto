import { IsIn, IsObject, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { RunStatusENUM } from '../../shared/enums/flowRun.enum.js';

export const TERMINAL_STATUSES = [
  RunStatusENUM.SUCCEEDED,
  RunStatusENUM.FAILED,
  RunStatusENUM.TIMED_OUT,
  RunStatusENUM.CANCELLED,
] as const;

/** Structured error payload carried on a terminal run status. */
export class RunErrorDto {
  @ApiProperty({ description: 'Machine-readable error type (e.g. COMPONENT_ERROR, TIMEOUT).', type: String })
  @IsString()
  type!: string;

  @ApiProperty({ description: 'Human-readable error message.', type: String })
  @IsString()
  message!: string;

  @ApiPropertyOptional({ description: 'Stack trace, if available.', type: String })
  @IsOptional()
  @IsString()
  stack?: string;
}

export class RunTerminalDto {
  @IsIn([...TERMINAL_STATUSES])
  @ApiProperty({ enum: TERMINAL_STATUSES })
  status!: (typeof TERMINAL_STATUSES)[number];

  @IsOptional()
  @IsObject()
  @ApiPropertyOptional()
  result?: unknown;

  @IsOptional()
  @ValidateNested()
  @Type(() => RunErrorDto)
  @ApiPropertyOptional({ type: () => RunErrorDto })
  error?: RunErrorDto;
}
