import { RunStatusENUM } from '../../shared/enums/flowRun.enum.js';
export declare const TERMINAL_STATUSES: readonly [RunStatusENUM.SUCCEEDED, RunStatusENUM.FAILED, RunStatusENUM.TIMED_OUT, RunStatusENUM.CANCELLED];
export declare class RunTerminalDto {
    status: (typeof TERMINAL_STATUSES)[number];
    result?: unknown;
    error?: {
        type: string;
        message: string;
        stack?: string;
    };
}
