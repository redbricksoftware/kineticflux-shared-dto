import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsIn, IsInt, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { WebhookDeliveryResultENUM } from '../shared/enums/trigger.enum.js';

export class InboundRollupBucketDTO {
  @ApiProperty() @IsString() hourStart!: string;
  @ApiProperty() @IsInt() accepted!: number;
  @ApiProperty() @IsInt() rejected!: number;
}

export class InboundKpiDTO {
  @ApiProperty() @IsInt() total!: number;
  @ApiProperty() @IsInt() accepted!: number;
  @ApiProperty() @IsInt() rejected!: number;
}

export class VendorRowDTO {
  @ApiProperty() @IsString() vendor!: string;
  @ApiProperty() @IsInt() total!: number;
  @ApiProperty() @IsInt() accepted!: number;
  @ApiProperty() @IsInt() rejected!: number;
  @ApiProperty({ enum: WebhookDeliveryResultENUM, nullable: true })
  @IsOptional()
  @IsIn(Object.values(WebhookDeliveryResultENUM))
  topRejectReason!: WebhookDeliveryResultENUM | null;
}

export class OutboundDlqRowDTO {
  @ApiProperty() @IsString() webhookDeliveryId!: string;
  @ApiProperty() @IsString() organizationId!: string;
  @ApiProperty({ nullable: true }) @IsOptional() @IsString() organizationName!: string | null;
  @ApiProperty({ nullable: true }) @IsOptional() @IsString() flowId!: string | null;
  @ApiProperty({ nullable: true }) @IsOptional() @IsString() flowName!: string | null;
  @ApiProperty({ nullable: true }) @IsOptional() @IsString() flowRunId!: string | null;
  @ApiProperty() @IsInt() status!: number;
  @ApiProperty({ enum: WebhookDeliveryResultENUM })
  @IsIn(Object.values(WebhookDeliveryResultENUM))
  result!: WebhookDeliveryResultENUM;
  @ApiProperty({ nullable: true }) @IsOptional() @IsString() errorMessage!: string | null;
  @ApiProperty() @IsString() receivedAt!: string;
}

export class WebhookDeliverabilitySnapshotDTO {
  @ApiProperty({ type: InboundKpiDTO })
  @ValidateNested()
  @Type(() => InboundKpiDTO)
  inboundKpi!: InboundKpiDTO;

  @ApiProperty({ type: [InboundRollupBucketDTO] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => InboundRollupBucketDTO)
  inboundHourly!: InboundRollupBucketDTO[];

  @ApiProperty({ type: [VendorRowDTO] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => VendorRowDTO)
  vendors!: VendorRowDTO[];

  @ApiProperty({ type: [OutboundDlqRowDTO] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OutboundDlqRowDTO)
  outboundDlq!: OutboundDlqRowDTO[];

  @ApiProperty() @IsString() snapshotAt!: string;
}
