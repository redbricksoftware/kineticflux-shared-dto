import { RunStatusENUM } from '../../shared/enums/flowRun.enum.js';
export declare const TERMINAL_STATUSES: readonly [RunStatusENUM.SUCCEEDED, RunStatusENUM.FAILED, RunStatusENUM.TIMED_OUT, RunStatusENUM.CANCELLED];
/** Structured error payload carried on a terminal run status. */
export declare class RunErrorDto {
    type: string;
    message: string;
    stack?: string;
}
export declare class RunTerminalDto {
    status: (typeof TERMINAL_STATUSES)[number];
    result?: unknown;
    error?: RunErrorDto;
    retryable?: boolean;
    attempt?: number;
}
