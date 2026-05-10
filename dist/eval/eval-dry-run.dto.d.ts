import { EvalProviderENUM } from '../shared/enums/eval-provider.enum';
export declare class EvalDryRunRequestDTO {
    provider: EvalProviderENUM;
    modelId: string;
    inputs?: Record<string, unknown>;
}
