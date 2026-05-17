"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InputTypeENUM = void 0;
/**
 * Discriminator for InputDefinitionDTO. Catalog covers the 4 ADP components.
 * NEVER add CODE, EXPRESSION, SCRIPT, EVAL, JS_FUNCTION, or any other type that
 * implies user-controlled code execution — that requires its own design
 * conversation per `meta/.claude/agents/security-engineer.md` and
 * `feedback_no_code_execution.md`.
 */
var InputTypeENUM;
(function (InputTypeENUM) {
    InputTypeENUM["SECRET"] = "SECRET";
    InputTypeENUM["SECRET_FILE"] = "SECRET_FILE";
    InputTypeENUM["STRING"] = "STRING";
    InputTypeENUM["MULTILINE_STRING"] = "MULTILINE_STRING";
    InputTypeENUM["DROPDOWN"] = "DROPDOWN";
    InputTypeENUM["MULTISELECT"] = "MULTISELECT";
    InputTypeENUM["BOOLEAN"] = "BOOLEAN";
    InputTypeENUM["INTEGER"] = "INTEGER";
    InputTypeENUM["TABLE"] = "TABLE";
    InputTypeENUM["DATA"] = "DATA";
    InputTypeENUM["HANDLE"] = "HANDLE";
    InputTypeENUM["TAB"] = "TAB";
    InputTypeENUM["DATA_MAPPER_CONFIG"] = "DATA_MAPPER_CONFIG";
    InputTypeENUM["JSON_SCHEMA"] = "JSON_SCHEMA";
    InputTypeENUM["CONNECTOR_INSTANCE"] = "CONNECTOR_INSTANCE";
})(InputTypeENUM || (exports.InputTypeENUM = InputTypeENUM = {}));
