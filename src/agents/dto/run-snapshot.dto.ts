import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class RunSnapshotFlowRunDto {
  @ApiProperty() flowRunId!: string;
  @ApiProperty() flowId!: string;
  @ApiProperty() organizationId!: string;
  @ApiProperty() inputs!: unknown;
  @ApiProperty() timeoutSeconds!: number;
  @ApiProperty() attempt!: number;
  @ApiProperty() maxRetries!: number;
}

export class RunSnapshotFlowDto {
  @ApiProperty() flowId!: string;
  @ApiProperty() name!: string;
  @ApiProperty() data!: unknown;
}

export class RunSnapshotActorContextDto {
  @ApiPropertyOptional() userId!: string | null;
  @ApiProperty() organizationId!: string;
}

export class RunSnapshotDto {
  @ApiProperty({ type: RunSnapshotFlowRunDto }) flowRun!: RunSnapshotFlowRunDto;
  @ApiProperty({ type: RunSnapshotFlowDto }) flow!: RunSnapshotFlowDto;
  @ApiProperty({ type: RunSnapshotActorContextDto }) actorContext!: RunSnapshotActorContextDto;
  @ApiProperty({ type: 'object', additionalProperties: { type: 'string' } })
  resolvedSecrets!: Record<string, string>;
}
