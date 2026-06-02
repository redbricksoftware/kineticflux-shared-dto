import { IsIn, IsObject, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { RunStatusENUM } from '../../shared/enums/flowRun.enum.js';

export const TERMINAL_STATUSES = [
  RunStatusENUM.SUCCEEDED,
  RunStatusENUM.FAILED,
  RunStatusENUM.TIMED_OUT,
  RunStatusENUM.CANCELLED,
] as const;

export class RunTerminalDto {
  @IsIn([...TERMINAL_STATUSES])
  @ApiProperty({ enum: TERMINAL_STATUSES })
  status!: (typeof TERMINAL_STATUSES)[number];

  @IsOptional()
  @IsObject()
  @ApiPropertyOptional()
  result?: unknown;

  @IsOptional()
  @IsObject()
  @ApiPropertyOptional()
  error?: { type: string; message: string; stack?: string };
}
