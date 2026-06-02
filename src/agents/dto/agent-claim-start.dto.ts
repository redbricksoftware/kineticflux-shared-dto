import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength } from 'class-validator';

/**
 * Optional body for `POST /agent/runs/:flowRunId/start`. The on-prem agent
 * sends the runner build version + its stable boot instance name so svc can
 * persist them onto the FlowRun at claim time (parity with the cloud worker,
 * which writes them directly via markRunning). Both fields are optional so an
 * older agent that sends an empty body still claims successfully.
 */
export class AgentClaimStartDTO {
  @ApiPropertyOptional({ description: 'Runner package.json version, e.g. "1.4.2".', type: String })
  @IsOptional()
  @IsString()
  @MaxLength(64)
  runnerVersion?: string;

  @ApiPropertyOptional({ description: 'Stable friendly runner instance name, e.g. "brave-amber-otter".', type: String })
  @IsOptional()
  @IsString()
  @MaxLength(128)
  runnerInstanceId?: string;
}
