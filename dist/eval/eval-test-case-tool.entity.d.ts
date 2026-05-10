import { EvalTestCase } from './eval-test-case.entity';
export declare class EvalTestCaseTool {
    id: string;
    testCaseId: string;
    testCase: EvalTestCase;
    name: string;
    description: string;
    inputSchema: Record<string, unknown>;
    ordering: number;
}
