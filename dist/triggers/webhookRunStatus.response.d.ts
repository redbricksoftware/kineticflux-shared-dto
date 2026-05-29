import { RunStatusENUM } from '../shared/enums/flowRun.enum.js';
export declare class WebhookRunStatusLinksDTO {
    self: string;
}
export declare class WebhookRunStatusResponseDTO {
    flowRunId: string;
    flowId: string;
    triggerId: string;
    status: RunStatusENUM;
    enqueuedAt: string;
    startedAt: string | null;
    finishedAt: string | null;
    durationMs: number | null;
    result: object | null;
    error: object | null;
    links: WebhookRunStatusLinksDTO;
}
