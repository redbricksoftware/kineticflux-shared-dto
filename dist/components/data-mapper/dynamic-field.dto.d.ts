export declare class TemplateTokenLiteralDTO {
    kind: 'literal';
    value: string;
}
export declare class TemplateTokenFieldRefDTO {
    kind: 'fieldRef';
    path: string;
}
/** Discriminated union of template token shapes. */
export type TemplateTokenDTO = TemplateTokenLiteralDTO | TemplateTokenFieldRefDTO;
export declare class LlmFieldConfigDTO {
    prompt: string;
    bindings: string[];
    model: string;
    temperature?: number;
}
export declare class DynamicFieldTemplateConfigDTO {
    tokens: TemplateTokenDTO[];
}
export declare class DynamicFieldJsConfigDTO {
    source: string;
}
export declare class DynamicFieldDTO {
    /** Stable client-generated identifier. */
    id: string;
    name: string;
    /** JSONPath scope under which this field is evaluated. '$' = root, '$.items[]' = each element of an array. */
    scope: string;
    outputType: 'string' | 'number' | 'boolean';
    kind: 'template' | 'js' | 'llm';
    template?: DynamicFieldTemplateConfigDTO;
    js?: DynamicFieldJsConfigDTO;
    llm?: LlmFieldConfigDTO;
}
