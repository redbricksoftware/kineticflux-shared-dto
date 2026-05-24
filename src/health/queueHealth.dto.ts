import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsBoolean, IsIn, IsInt, IsObject, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export type WorkerLivenessStateValue = 'online' | 'idle' | 'wedged';
export type QueueHealthEventTypeValue =
  | 'snapshot'
  | 'workerOnline'
  | 'workerOffline'
  | 'queueDelta'
  | 'wedgedDelta';

export class QueueDepthDTO {
  @ApiProperty() @IsString() @IsIn(['runs-default', 'runs-high', 'runs-low']) name!: 'runs-default' | 'runs-high' | 'runs-low';
  @ApiProperty() @IsInt() wait!: number;
  @ApiProperty() @IsInt() active!: number;
  @ApiProperty() @IsInt() delayed!: number;
  @ApiProperty() @IsInt() failed!: number;
  @ApiProperty() @IsInt() completedLastHour!: number;
  @ApiProperty() @IsBoolean() completedLastHourCappedAt500!: boolean;
}

export class WorkerCurrentJobDTO {
  @ApiProperty() @IsString() flowRunId!: string;
  @ApiProperty() @IsString() flowName!: string;
  @ApiProperty() @IsInt() runningForMs!: number;
}

export class WorkerRowDTO {
  @ApiProperty() @IsString() workerId!: string;
  @ApiProperty({ nullable: true }) @IsOptional() @IsString() queue!: string | null;
  @ApiProperty() @IsString() version!: string;
  @ApiProperty() @IsString() startedAt!: string;
  @ApiProperty() @IsString() state!: WorkerLivenessStateValue;
  @ApiProperty({ type: WorkerCurrentJobDTO, nullable: true })
  @IsOptional()
  @ValidateNested()
  @Type(() => WorkerCurrentJobDTO)
  currentJob!: WorkerCurrentJobDTO | null;
}

export class RecentFailureRowDTO {
  @ApiProperty() @IsString() flowRunId!: string;
  @ApiProperty() @IsString() orgName!: string;
  @ApiProperty() @IsString() flowName!: string;
  @ApiProperty({ nullable: true }) @IsOptional() @IsString() errorClass!: string | null;
  @ApiProperty() @IsString() failedAt!: string;
}

export class QueueHealthSnapshotDTO {
  @ApiProperty({ type: [QueueDepthDTO] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => QueueDepthDTO)
  queues!: QueueDepthDTO[];

  @ApiProperty({ type: [WorkerRowDTO] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => WorkerRowDTO)
  workers!: WorkerRowDTO[];

  @ApiProperty() @IsInt() wedgedCount!: number;

  @ApiProperty({ type: [RecentFailureRowDTO] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => RecentFailureRowDTO)
  recentFailures!: RecentFailureRowDTO[];

  @ApiProperty() @IsString() generatedAt!: string;
}

export class QueueHealthEventDTO {
  @ApiProperty() @IsString() type!: QueueHealthEventTypeValue;
  @ApiProperty() @IsString() at!: string;
  @ApiProperty({ type: QueueHealthSnapshotDTO, required: false })
  @IsOptional()
  @ValidateNested()
  @Type(() => QueueHealthSnapshotDTO)
  snapshot?: QueueHealthSnapshotDTO;

  @ApiProperty({ type: WorkerRowDTO, required: false })
  @IsOptional()
  @ValidateNested()
  @Type(() => WorkerRowDTO)
  worker?: WorkerRowDTO;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsObject()
  queueDelta?: Pick<QueueDepthDTO, 'name' | 'wait' | 'active' | 'delayed' | 'failed'>;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsObject()
  wedgedDelta?: { wedgedCount: number };
}

/**
 * Domain event emitted by svc once per detected worker online/offline flip.
 * Picked up by v2b's PlatformEventLog firehose listener automatically.
 */
export interface PlatformWorkerTransitionPayload {
  workerId: string;
  prev: 'offline' | 'online';
  next: 'offline' | 'online';
  queue: string | null;
  version: string;
  at: string;
}
