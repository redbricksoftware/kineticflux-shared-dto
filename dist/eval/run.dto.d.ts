import { EvalRunKindENUM, EvalRunStatusENUM } from '../shared/enums/index.js';
export declare class RunDTO {
    id: string;
    testCaseId: string;
    testCaseSnapshot: unknown;
    kind: EvalRunKindENUM;
    triggeredByUserId: string | null;
    status: EvalRunStatusENUM;
    totalCells: number;
    completedCells: number;
    passedCells: number;
    failedCells: number;
    erroredCells: number;
    totalCostUsd: number;
    startedAt: string | null;
    completedAt: string | null;
    createdAt: string;
}
