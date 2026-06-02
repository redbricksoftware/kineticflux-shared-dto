import { ApiProperty } from '@nestjs/swagger';
import { WebhookDeliveryResultENUM } from '../shared/enums/trigger.enum.js';

export class InboundRollupBucketDTO {
  @ApiProperty() hourStart!: string;
  @ApiProperty() accepted!: number;
  @ApiProperty() rejected!: number;
}

export class InboundKpiDTO {
  @ApiProperty() total!: number;
  @ApiProperty() accepted!: number;
  @ApiProperty() rejected!: number;
}

export class VendorRowDTO {
  @ApiProperty() vendor!: string;
  @ApiProperty() total!: number;
  @ApiProperty() accepted!: number;
  @ApiProperty() rejected!: number;
  @ApiProperty({ enum: WebhookDeliveryResultENUM, nullable: true })
  topRejectReason!: WebhookDeliveryResultENUM | null;
}

export class OutboundDlqRowDTO {
  @ApiProperty() webhookDeliveryId!: string;
  @ApiProperty() organizationId!: string;
  @ApiProperty({ nullable: true }) organizationName!: string | null;
  @ApiProperty({ nullable: true }) flowId!: string | null;
  @ApiProperty({ nullable: true }) flowName!: string | null;
  @ApiProperty({ nullable: true }) flowRunId!: string | null;
  @ApiProperty() status!: number;
  @ApiProperty({ enum: WebhookDeliveryResultENUM })
  result!: WebhookDeliveryResultENUM;
  @ApiProperty({ nullable: true }) errorMessage!: string | null;
  @ApiProperty() receivedAt!: string;
}

export class WebhookDeliverabilitySnapshotDTO {
  @ApiProperty({ type: InboundKpiDTO })
  inboundKpi!: InboundKpiDTO;

  @ApiProperty({ type: [InboundRollupBucketDTO] })
  inboundHourly!: InboundRollupBucketDTO[];

  @ApiProperty({ type: [VendorRowDTO] })
  vendors!: VendorRowDTO[];

  @ApiProperty({ type: [OutboundDlqRowDTO] })
  outboundDlq!: OutboundDlqRowDTO[];

  @ApiProperty() snapshotAt!: string;
}
