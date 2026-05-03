/**
 * Built-in transform operators available in the Data Mapper's per-line
 * transform pill chain. Closed set; users compose more complex behavior via
 * JS transforms or by chaining built-ins.
 *
 * Spec: docs/superpowers/specs/2026-05-03-data-mapper-component-design.md §8.2
 */
export declare enum BuiltinOpENUM {
    TRIM = "TRIM",
    LOWERCASE = "LOWERCASE",
    UPPERCASE = "UPPERCASE",
    IF_BLANK = "IF_BLANK",
    DEFAULT = "DEFAULT",
    PARSE_NUMBER = "PARSE_NUMBER",
    PARSE_DATE = "PARSE_DATE",
    FORMAT_DATE = "FORMAT_DATE",
    REGEX_REPLACE = "REGEX_REPLACE"
}
