"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EvalInputTypeENUM = void 0;
/**
 * Discriminator for EvalTestCase.inputs payload shape.
 * JSON  → inputs is an arbitrary JSON object the LLM should map.
 * TEXT  → inputs is { text: string }, an unstructured prompt string.
 */
var EvalInputTypeENUM;
(function (EvalInputTypeENUM) {
    EvalInputTypeENUM["JSON"] = "JSON";
    EvalInputTypeENUM["TEXT"] = "TEXT";
})(EvalInputTypeENUM || (exports.EvalInputTypeENUM = EvalInputTypeENUM = {}));
