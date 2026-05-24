export declare class AiConfigDTO {
    prompt: string;
    /**
     * Either the literal string `'wholePayload'` (send the entire source object) or
     * an array of field-path strings to extract before sending.
     */
    bindings: 'wholePayload' | string[];
    model: string;
    temperature?: number;
}
