import type { RunQueueName } from '../shared/enums/flowRun.enum.js';
export type WorkerLivenessStateValue = 'online' | 'idle' | 'wedged';
export type QueueHealthEventTypeValue = 'snapshot' | 'workerOnline' | 'workerOffline' | 'queueDelta' | 'wedgedDelta';
export declare class QueueDepthDTO {
    name: RunQueueName;
    wait: number;
    active: number;
    delayed: number;
    failed: number;
    completedLastHour: number;
    completedLastHourCappedAt500: boolean;
}
export declare class WorkerCurrentJobDTO {
    flowRunId: string;
    flowName: string;
    runningForMs: number;
}
export declare class WorkerRowDTO {
    workerId: string;
    queue: string | null;
    version: string;
    startedAt: string;
    state: WorkerLivenessStateValue;
    currentJob: WorkerCurrentJobDTO | null;
}
export declare class RecentFailureRowDTO {
    flowRunId: string;
    orgName: string;
    flowName: string;
    errorClass: string | null;
    failedAt: string;
}
/** Which parts of a snapshot could not be read. Such a part is empty or zero, which says nothing about the queues. */
export declare class QueueHealthUnavailableDTO {
    queues: boolean;
    workers: boolean;
    recentFailures: boolean;
}
export declare class QueueHealthSnapshotDTO {
    queues: QueueDepthDTO[];
    workers: WorkerRowDTO[];
    wedgedCount: number;
    recentFailures: RecentFailureRowDTO[];
    unavailable: QueueHealthUnavailableDTO;
    generatedAt: string;
}
export declare class QueueHealthEventDTO {
    type: QueueHealthEventTypeValue;
    at: string;
    snapshot?: QueueHealthSnapshotDTO;
    worker?: WorkerRowDTO;
    queueDelta?: Pick<QueueDepthDTO, 'name' | 'wait' | 'active' | 'delayed' | 'failed'>;
    wedgedDelta?: {
        wedgedCount: number;
    };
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
