// shared-dto/src/cost/platformCostUsage.dto.ts
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsInt, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

/**
 * token-svc → svc wire shape. One row per org with at least one usage_event
 * in the rolling 7d window. Cost numbers travel as pg-bigint strings.
 */
export class CrossOrgCostRowDTO {
  @ApiProperty() @IsString() orgId!: string;
  @ApiProperty({ description: 'pg-bigint as string.' }) @IsString() spend24hCents!: string;
  @ApiProperty({ description: 'pg-bigint as string.' }) @IsString() spend7dCents!: string;
  @ApiProperty({ description: 'pg-bigint as string.' }) @IsString() eventCount24h!: string;
  @ApiProperty({ description: 'pg-bigint as string.' }) @IsString() eventCount7d!: string;
  @ApiPropertyOptional({ description: 'Events of the last 24 hours with an unknown cost, which the spend leaves out. pg-bigint as string.' }) @IsOptional() @IsString() unknownCostEventCount24h?: string;
  @ApiPropertyOptional({ description: 'Events of the last 7 days with an unknown cost, which the spend leaves out. pg-bigint as string.' }) @IsOptional() @IsString() unknownCostEventCount7d?: string;
  @ApiPropertyOptional({ description: 'ISO timestamp of the latest event in window; null when the org has no events in window.', type: String, nullable: true })
  @IsOptional()
  @IsString()
  lastEventAt!: string | null;
}

/** token-svc envelope. */
export class CrossOrgCostSummaryDTO {
  @ApiProperty({ type: [CrossOrgCostRowDTO] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CrossOrgCostRowDTO)
  items!: CrossOrgCostRowDTO[];

  /**
   * Opaque base64url cursor for the next page; null when this is the last page.
   * The cross-org cost summary is backed by usage_rollups and returns at most
   * `limit` (default 100) rows per call — paginate with nextCursor.
   */
  @ApiPropertyOptional({ nullable: true, type: String })
  @IsOptional()
  @IsString()
  nextCursor!: string | null;

  @ApiProperty({ description: 'Echoes the request asOf (defaulted to "now" when omitted).' })
  @IsString()
  asOf!: string;
}

/** svc → web KPI region. */
export class PlatformCostUsageKpiDTO {
  @ApiProperty({ description: 'pg-bigint as string.' }) @IsString() totalSpend24hCents!: string;
  @ApiProperty({ description: 'pg-bigint as string.' }) @IsString() totalComputeMs24h!: string;
  @ApiProperty() @IsInt() activeOrgs24h!: number;
}

/** svc → web per-org row. lastEventAt is null for compute-only orgs (no LLM events). */
export class PlatformCostUsageOrgRowDTO {
  @ApiProperty() @IsString() organizationId!: string;
  @ApiProperty({ nullable: true, description: 'null when org row missing in svc Organization.' })
  @IsOptional()
  @IsString()
  organizationName!: string | null;

  @ApiProperty({ description: 'pg-bigint as string.' }) @IsString() spend24hCents!: string;
  @ApiProperty({ description: 'pg-bigint as string.' }) @IsString() spend7dCents!: string;
  @ApiProperty({ description: 'pg-bigint as string.' }) @IsString() eventCount7d!: string;
  @ApiPropertyOptional({ description: 'Events of the last 24 hours with an unknown cost, which the spend leaves out. pg-bigint as string.' }) @IsOptional() @IsString() unknownCostEventCount24h?: string;
  @ApiPropertyOptional({ description: 'Events of the last 7 days with an unknown cost, which the spend leaves out. pg-bigint as string.' }) @IsOptional() @IsString() unknownCostEventCount7d?: string;
  @ApiProperty({ description: 'pg-bigint as string.' }) @IsString() computeMs24h!: string;
  @ApiProperty({ description: 'pg-bigint as string.' }) @IsString() computeMs7d!: string;
  @ApiProperty({ nullable: true })
  @IsOptional()
  @IsString()
  lastEventAt!: string | null;
}

/** svc → web envelope. */
export class PlatformCostUsageSnapshotDTO {
  @ApiProperty({ type: PlatformCostUsageKpiDTO })
  @ValidateNested()
  @Type(() => PlatformCostUsageKpiDTO)
  kpi!: PlatformCostUsageKpiDTO;

  @ApiProperty({ type: [PlatformCostUsageOrgRowDTO] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PlatformCostUsageOrgRowDTO)
  orgs!: PlatformCostUsageOrgRowDTO[];

  @ApiProperty({ type: [PlatformCostUsageOrgRowDTO] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PlatformCostUsageOrgRowDTO)
  topSpenders!: PlatformCostUsageOrgRowDTO[];

  @ApiProperty() @IsString() snapshotAt!: string;
}
