import { ApiHideProperty, ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsOptional, Max, Min, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import {
  SCHEMA_VALIDATE_TIMEOUT_MS_MAX,
  SCHEMA_VALIDATE_TIMEOUT_MS_MIN,
} from '../../platform-settings/schemaValidateTimeout.js';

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

/**
 * FU#13 — per-run engine limits resolved by svc and shipped to the on-prem
 * agent on its run snapshot. A NAMESPACE, not a flat field: future engine
 * limits join this object rather than sprawling across RunSnapshotDto.
 *
 * Every member is optional, so the DTO stays additive in BOTH skew directions:
 * an older agent ignores the key entirely, and a newer agent tolerates an svc
 * that does not yet populate it (falling back to its own env → compiled
 * default). Values are already clamped by svc; the bounds are restated here so
 * a wire payload outside the accepted range is rejected structurally.
 */
export class RunSnapshotLimitsDto {
  @ApiPropertyOptional({
    description:
      'Hard wall-clock deadline (ms) for one off-thread JSON-Schema compile+validate. ' +
      'Platform setting `schema_validate_timeout_ms`, clamped to [10, 5000] by svc.',
    example: 250,
    minimum: SCHEMA_VALIDATE_TIMEOUT_MS_MIN,
    maximum: SCHEMA_VALIDATE_TIMEOUT_MS_MAX,
    type: Number,
  })
  @IsOptional()
  @IsInt()
  @Min(SCHEMA_VALIDATE_TIMEOUT_MS_MIN)
  @Max(SCHEMA_VALIDATE_TIMEOUT_MS_MAX)
  schemaValidateTimeoutMs?: number;
}

export class RunSnapshotDto {
  @ApiProperty({ type: RunSnapshotFlowRunDto }) flowRun!: RunSnapshotFlowRunDto;
  @ApiProperty({ type: RunSnapshotFlowDto }) flow!: RunSnapshotFlowDto;
  @ApiProperty({ type: RunSnapshotActorContextDto }) actorContext!: RunSnapshotActorContextDto;
  /**
   * FU#13 — optional per-run engine limits. OMITTED (not null) when svc cannot
   * resolve them, so the agent falls through to its own env → default
   * precedence rather than being handed a meaningless value.
   */
  @ApiPropertyOptional({ type: () => RunSnapshotLimitsDto })
  @IsOptional()
  @ValidateNested()
  @Type(() => RunSnapshotLimitsDto)
  limits?: RunSnapshotLimitsDto;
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
