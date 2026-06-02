import { EvalTypeENUM } from '../shared/enums/index.js';
import { ModelSelectionDTO } from './model-selection.dto.js';
export declare class TestCaseDTO {
    id: string;
    name: string;
    description: string | null;
    systemPrompt: string;
    userPrompt: string;
    inputData: string;
    evalType: EvalTypeENUM;
    expectedJson: unknown | null;
    expectedText: string | null;
    evalPrompt: string | null;
    models: ModelSelectionDTO[];
    fieldOverrides: unknown | null;
    tags: string[];
    enabled: boolean;
    createdBy: string | null;
    updatedBy: string | null;
    createdAt: string;
    updatedAt: string;
}
export declare class CreateTestCaseDTO {
    name: string;
    description?: string;
    systemPrompt: string;
    userPrompt: string;
    inputData: string;
    evalType: EvalTypeENUM;
    expectedJson?: unknown;
    expectedText?: string;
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
    expectedText?: string;
    evalPrompt?: string;
    models?: ModelSelectionDTO[];
    fieldOverrides?: unknown;
    tags?: string[];
    enabled?: boolean;
}
