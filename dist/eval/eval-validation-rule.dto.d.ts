import { EvalMatcherENUM } from '../shared/enums/eval-matcher.enum.js';
import { EvalPresenceENUM } from '../shared/enums/eval-presence.enum.js';
import { EvalJudgeInvokeWhenENUM } from '../shared/enums/eval-judge-invoke-when.enum.js';
import { EvalToolNameMatcherENUM } from '../shared/enums/eval-tool-name-matcher.enum.js';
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
    invokeWhen: EvalJudgeInvokeWhenENUM;
    judgePrompt?: string;
    judgeModel?: string;
}
export declare class EvalValidationRulesDTO {
    toolNameMatcher?: EvalToolNameMatcherENUM;
    toolNameOneOf?: string[];
    fields: EvalValidationRuleDTO[];
    payloadJudge?: EvalPayloadJudgeConfigDTO;
}
