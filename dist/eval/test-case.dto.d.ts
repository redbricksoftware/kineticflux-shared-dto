import { EvalTypeENUM } from '../shared/enums/eval-type.enum';
import { ModelSelectionDTO } from './model-selection.dto';
export declare class TestCaseDTO {
    id: string;
    name: string;
    description: string | null;
    systemPrompt: string;
    userPrompt: string;
    inputData: string;
    evalType: EvalTypeENUM;
    expectedJson: unknown | null;
    evalPrompt: string | null;
    models: ModelSelectionDTO[];
    fieldOverrides: unknown | null;
    tags: string[];
    enabled: boolean;
    createdBy: string | null;
    updatedBy: string | null;
    createdAt: Date;
    updatedAt: Date;
}
export declare class CreateTestCaseDTO {
    name: string;
    description?: string;
    systemPrompt: string;
    userPrompt: string;
    inputData: string;
    evalType: EvalTypeENUM;
    expectedJson?: unknown;
    evalPrompt?: string;
    models: ModelSelectionDTO[];
    fieldOverrides?: unknown;
    tags?: string[];
    enabled?: boolean;
}
export declare class UpdateTestCaseDTO {
    name?: string;
    description?: string;
    systemPrompt?: string;
    userPrompt?: string;
    inputData?: string;
    evalType?: EvalTypeENUM;
    expectedJson?: unknown;
    evalPrompt?: string;
    models?: ModelSelectionDTO[];
    fieldOverrides?: unknown;
    tags?: string[];
    enabled?: boolean;
}
