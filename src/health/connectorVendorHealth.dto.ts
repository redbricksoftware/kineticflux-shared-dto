import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsIn, IsInt, IsNumber, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { VertexResultStatusENUM } from '../shared/enums/flowRunVertexResult.enum.js';

export class VendorKpiDTO {
  @ApiProperty() @IsInt() totalCalls!: number;
  @ApiProperty() @IsInt() totalErrors!: number;
  @ApiProperty({ description: '0..1, two-decimal precision.' }) @IsNumber() errorRate!: number;
}

export class ConnectorVendorRowDTO {
  @ApiProperty() @IsString() vendor!: string;
  @ApiProperty() @IsInt() total!: number;
  @ApiProperty() @IsInt() succeeded!: number;
  @ApiProperty() @IsInt() failed!: number;
  @ApiProperty() @IsInt() failedHandled!: number;
  @ApiProperty() @IsInt() timedOut!: number;
  @ApiProperty({ description: '0..1.' }) @IsNumber() errorRate!: number;
  @ApiProperty({ nullable: true, description: 'error.code with errorType fallback; null when no errors.' })
  @IsOptional()
  @IsString()
  topErrorCode!: string | null;
}

export class VendorFailureRowDTO {
  @ApiProperty() @IsString() flowRunVertexResultId!: string;
  @ApiProperty() @IsString() organizationId!: string;
  @ApiProperty({ nullable: true }) @IsOptional() @IsString() organizationName!: string | null;
  @ApiProperty({ nullable: true }) @IsOptional() @IsString() flowId!: string | null;
  @ApiProperty({ nullable: true }) @IsOptional() @IsString() flowName!: string | null;
  @ApiProperty({ nullable: true }) @IsOptional() @IsString() flowRunId!: string | null;
  @ApiProperty() @IsString() vendor!: string;
  @ApiProperty() @IsString() componentId!: string;
  @ApiProperty({ enum: VertexResultStatusENUM })
  @IsIn(Object.values(VertexResultStatusENUM))
  status!: VertexResultStatusENUM;
  @ApiProperty({ nullable: true }) @IsOptional() @IsString() errorCode!: string | null;
  @ApiProperty({ nullable: true }) @IsOptional() @IsString() errorType!: string | null;
  @ApiProperty({ nullable: true }) @IsOptional() @IsString() errorMessage!: string | null;
  @ApiProperty() @IsString() createdAt!: string;
}

export class ConnectorVendorHealthSnapshotDTO {
  @ApiProperty({ type: VendorKpiDTO })
  @ValidateNested()
  @Type(() => VendorKpiDTO)
  kpi!: VendorKpiDTO;

  @ApiProperty({ type: [ConnectorVendorRowDTO] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ConnectorVendorRowDTO)
  vendors!: ConnectorVendorRowDTO[];

  @ApiProperty({ type: [VendorFailureRowDTO] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => VendorFailureRowDTO)
  recentFailures!: VendorFailureRowDTO[];

  @ApiProperty() @IsString() snapshotAt!: string;
}
