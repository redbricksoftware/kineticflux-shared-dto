import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { AgentStatusENUM } from '../../shared/enums/agent-status.enum.js';

export class AgentResponseDto {
  @ApiProperty() agentId!: string;
  @ApiProperty() organizationId!: string;
  @ApiProperty() name!: string;
  @ApiPropertyOptional() description?: string | null;
  @ApiProperty({ enum: AgentStatusENUM }) status!: AgentStatusENUM;
  @ApiPropertyOptional() lastConnectedAt?: Date | null;
  @ApiPropertyOptional() lastConnectedFromIp?: string | null;
  @ApiPropertyOptional() lastDisconnectedAt?: Date | null;
  @ApiProperty() runsMaxConcurrent!: number;
  @ApiPropertyOptional({ type: [String] }) egressIpAllowlist?: string[] | null;
  @ApiProperty() createdDate!: Date;
  @ApiProperty() updatedDate!: Date;
}
