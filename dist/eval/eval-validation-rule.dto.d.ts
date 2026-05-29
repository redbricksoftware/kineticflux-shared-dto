import { EvalMatcherENUM } from '../shared/enums/eval-matcher.enum.js';
import { EvalPresenceENUM } from '../shared/enums/eval-presence.enum.js';
export declare class EvalValidationRuleDTO {
    path: string;
    presence: EvalPresenceENUM;
    matcher: EvalMatcherENUM;
    expected?: unknown;
    values?: unknown[];
    pattern?: string;
    flags?: string;
    jsonPathExpression?: string;
    judgePrompt?: string;
    judgeModel?: string;
}
export declare class EvalPayloadJudgeConfigDTO {
    enabled: boolean;
    invokeWhen: 'ALWAYS' | 'ANY_FIELD_FAIL';
    judgePrompt?: string;
    judgeModel?: string;
}
export declare class EvalValidationRulesDTO {
    toolNameMatcher?: 'EQUALS' | 'ONE_OF';
    toolNameOneOf?: string[];
    fields: EvalValidationRuleDTO[];
    payloadJudge?: EvalPayloadJudgeConfigDTO;
}
