import { EvalRunKindENUM } from '../shared/enums/eval-run-kind.enum';
import { EvalRunStatusENUM } from '../shared/enums/eval-run-status.enum';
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
    startedAt: Date | null;
    completedAt: Date | null;
    createdAt: Date;
}
