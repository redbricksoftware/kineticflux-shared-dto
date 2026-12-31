import { ApiProperty } from '@nestjs/swagger';
import type { RunQueueName } from '../shared/enums/flowRun.enum.js';

export type WorkerLivenessStateValue = 'online' | 'idle' | 'wedged';
export type QueueHealthEventTypeValue =
  | 'snapshot'
  | 'workerOnline'
  | 'workerOffline'
  | 'queueDelta'
  | 'wedgedDelta';

export class QueueDepthDTO {
  @ApiProperty({ type: String }) name!: RunQueueName;
  @ApiProperty() wait!: number;
  @ApiProperty() active!: number;
  @ApiProperty() delayed!: number;
  @ApiProperty() failed!: number;
  @ApiProperty() completedLastHour!: number;
  @ApiProperty() completedLastHourCappedAt500!: boolean;
}

export class WorkerCurrentJobDTO {
  @ApiProperty() flowRunId!: string;
  @ApiProperty() flowName!: string;
  @ApiProperty() runningForMs!: number;
}

export class WorkerRowDTO {
  @ApiProperty() workerId!: string;
  @ApiProperty({ nullable: true, description: 'The names of the tiers that the worker serves, separated by commas.' }) queue!: string | null;
  @ApiProperty() version!: string;
  @ApiProperty() startedAt!: string;
  @ApiProperty() state!: WorkerLivenessStateValue;
  @ApiProperty({ type: WorkerCurrentJobDTO, nullable: true })
  currentJob!: WorkerCurrentJobDTO | null;
}

export class RecentFailureRowDTO {
  @ApiProperty() flowRunId!: string;
  @ApiProperty() orgName!: string;
  @ApiProperty() flowName!: string;
  @ApiProperty({ nullable: true }) errorClass!: string | null;
  @ApiProperty() failedAt!: string;
}

/** Which parts of a snapshot could not be read. Such a part is empty or zero, which says nothing about the queues. */
export class QueueHealthUnavailableDTO {
  @ApiProperty() queues!: boolean;
  @ApiProperty({ description: 'Also `wedgedCount`, which is counted from the workers.' }) workers!: boolean;
  @ApiProperty() recentFailures!: boolean;
}

export class QueueHealthSnapshotDTO {
  @ApiProperty({ type: [QueueDepthDTO] })
  queues!: QueueDepthDTO[];

  @ApiProperty({ type: [WorkerRowDTO] })
  workers!: WorkerRowDTO[];

  @ApiProperty() wedgedCount!: number;

  @ApiProperty({ type: [RecentFailureRowDTO] })
  recentFailures!: RecentFailureRowDTO[];

  @ApiProperty({ type: QueueHealthUnavailableDTO })
  unavailable!: QueueHealthUnavailableDTO;

  @ApiProperty() generatedAt!: string;
}

export class QueueHealthEventDTO {
  @ApiProperty() type!: QueueHealthEventTypeValue;
  @ApiProperty() at!: string;
  @ApiProperty({ type: QueueHealthSnapshotDTO, required: false })
  snapshot?: QueueHealthSnapshotDTO;

  @ApiProperty({ type: WorkerRowDTO, required: false })
  worker?: WorkerRowDTO;

  @ApiProperty({ required: false })
  queueDelta?: Pick<QueueDepthDTO, 'name' | 'wait' | 'active' | 'delayed' | 'failed'>;

  @ApiProperty({ required: false })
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
