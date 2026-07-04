import { ApiHideProperty, ApiProperty } from '@nestjs/swagger';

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
  @ApiProperty({ nullable: true }) userId!: string | null;
  @ApiProperty() organizationId!: string;
}

export class RunSnapshotDto {
  @ApiProperty({ type: RunSnapshotFlowRunDto }) flowRun!: RunSnapshotFlowRunDto;
  @ApiProperty({ type: RunSnapshotFlowDto }) flow!: RunSnapshotFlowDto;
  @ApiProperty({ type: RunSnapshotActorContextDto }) actorContext!: RunSnapshotActorContextDto;
  // Plaintext map of every secret this run needs, intentionally serialized to
  // the on-prem agent over the wire, so it is hidden from Swagger. Do NOT add
  // @Exclude here — the agent depends on this payload at run time.
  //
  // DTO-SEC-010 — LOGGING CONTRACT (MUST hold on every code path that touches a
  // RunSnapshotDto): this DTO MUST NOT be passed to any request/response/error
  // logger. The platform logger redacts by KEY name, and the inner keys here are
  // user-chosen secret variable names (e.g. 'myVar') that will NOT match the
  // redaction heuristics — only the outer key 'resolvedSecrets' does. The
  // dispatch endpoint therefore must never log the raw snapshot; log an
  // allowlisted projection (flowRunId/flowId/organizationId) instead. The key
  // name 'resolvedSecrets' is kept on the logger SENSITIVE_KEYS list so that if a
  // snapshot is ever logged as a nested value the whole map is masked.
  @ApiHideProperty()
  resolvedSecrets!: Record<string, string>;
}
