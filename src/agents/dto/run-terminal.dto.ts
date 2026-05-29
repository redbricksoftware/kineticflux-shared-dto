import { IsEnum, IsObject, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { RunStatusENUM } from '../../shared/enums/flowRun.enum.js';

const TERMINAL_STATUSES = [
  RunStatusENUM.SUCCEEDED,
  RunStatusENUM.FAILED,
  RunStatusENUM.TIMED_OUT,
] as const;

export class RunTerminalDto {
  @IsEnum(RunStatusENUM)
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
