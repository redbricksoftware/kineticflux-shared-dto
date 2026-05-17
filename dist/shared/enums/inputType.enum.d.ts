/**
 * Discriminator for InputDefinitionDTO. Catalog covers the 4 ADP components.
 * NEVER add CODE, EXPRESSION, SCRIPT, EVAL, JS_FUNCTION, or any other type that
 * implies user-controlled code execution — that requires its own design
 * conversation per `meta/.claude/agents/security-engineer.md` and
 * `feedback_no_code_execution.md`.
 */
export declare enum InputTypeENUM {
    SECRET = "SECRET",
    SECRET_FILE = "SECRET_FILE",
    STRING = "STRING",
    MULTILINE_STRING = "MULTILINE_STRING",
    DROPDOWN = "DROPDOWN",
    MULTISELECT = "MULTISELECT",
    BOOLEAN = "BOOLEAN",
    INTEGER = "INTEGER",
    TABLE = "TABLE",
    DATA = "DATA",
    HANDLE = "HANDLE",
    TAB = "TAB",
    DATA_MAPPER_CONFIG = "DATA_MAPPER_CONFIG",
    JSON_SCHEMA = "JSON_SCHEMA",
    CONNECTOR_INSTANCE = "CONNECTOR_INSTANCE"
}
