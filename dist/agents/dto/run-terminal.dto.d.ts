import { RunStatusENUM } from '../../shared/enums/flowRun.enum.js';
declare const TERMINAL_STATUSES: readonly [RunStatusENUM.SUCCEEDED, RunStatusENUM.FAILED, RunStatusENUM.TIMED_OUT];
export declare class RunTerminalDto {
    status: (typeof TERMINAL_STATUSES)[number];
    result?: unknown;
    error?: {
        type: string;
        message: string;
        stack?: string;
    };
}
export {};
