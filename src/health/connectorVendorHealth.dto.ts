import { ApiProperty } from '@nestjs/swagger';
import { VertexResultStatusENUM } from '../shared/enums/flowRunVertexResult.enum.js';

export class VendorKpiDTO {
  @ApiProperty() totalCalls!: number;
  @ApiProperty() totalErrors!: number;
  @ApiProperty({ description: '0..1, two-decimal precision.' }) errorRate!: number;
}

export class ConnectorVendorRowDTO {
  @ApiProperty() vendor!: string;
  @ApiProperty() total!: number;
  @ApiProperty() succeeded!: number;
  @ApiProperty() failed!: number;
  @ApiProperty() failedHandled!: number;
  @ApiProperty() timedOut!: number;
  @ApiProperty({ description: '0..1.' }) errorRate!: number;
  @ApiProperty({ nullable: true, description: 'error.code with errorType fallback; null when no errors.' })
  topErrorCode!: string | null;
}

export class VendorFailureRowDTO {
  @ApiProperty() flowRunVertexResultId!: string;
  @ApiProperty() organizationId!: string;
  @ApiProperty({ nullable: true }) organizationName!: string | null;
  @ApiProperty({ nullable: true }) flowId!: string | null;
  @ApiProperty({ nullable: true }) flowName!: string | null;
  @ApiProperty({ nullable: true }) flowRunId!: string | null;
  @ApiProperty() vendor!: string;
  @ApiProperty() componentId!: string;
  @ApiProperty({ enum: VertexResultStatusENUM })
  status!: VertexResultStatusENUM;
  @ApiProperty({ nullable: true }) errorCode!: string | null;
  @ApiProperty({ nullable: true }) errorType!: string | null;
  @ApiProperty({ nullable: true }) errorMessage!: string | null;
  @ApiProperty() createdAt!: string;
}

export class ConnectorVendorHealthSnapshotDTO {
  @ApiProperty({ type: VendorKpiDTO })
  kpi!: VendorKpiDTO;

  @ApiProperty({ type: [ConnectorVendorRowDTO] })
  vendors!: ConnectorVendorRowDTO[];

  @ApiProperty({ type: [VendorFailureRowDTO] })
  recentFailures!: VendorFailureRowDTO[];

  @ApiProperty() snapshotAt!: string;
}
