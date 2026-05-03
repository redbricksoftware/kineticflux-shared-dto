"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BuiltinOpENUM = void 0;
/**
 * Built-in transform operators available in the Data Mapper's per-line
 * transform pill chain. Closed set; users compose more complex behavior via
 * JS transforms or by chaining built-ins.
 *
 * Spec: docs/superpowers/specs/2026-05-03-data-mapper-component-design.md §8.2
 */
var BuiltinOpENUM;
(function (BuiltinOpENUM) {
    BuiltinOpENUM["TRIM"] = "TRIM";
    BuiltinOpENUM["LOWERCASE"] = "LOWERCASE";
    BuiltinOpENUM["UPPERCASE"] = "UPPERCASE";
    BuiltinOpENUM["IF_BLANK"] = "IF_BLANK";
    BuiltinOpENUM["DEFAULT"] = "DEFAULT";
    BuiltinOpENUM["PARSE_NUMBER"] = "PARSE_NUMBER";
    BuiltinOpENUM["PARSE_DATE"] = "PARSE_DATE";
    BuiltinOpENUM["FORMAT_DATE"] = "FORMAT_DATE";
    BuiltinOpENUM["REGEX_REPLACE"] = "REGEX_REPLACE";
})(BuiltinOpENUM || (exports.BuiltinOpENUM = BuiltinOpENUM = {}));
