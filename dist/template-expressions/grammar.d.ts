export type Segment = LiteralSegment | RefSegment;
export interface LiteralSegment {
    readonly kind: 'literal';
    readonly text: string;
    readonly offset: number;
}
export interface RefSegment {
    readonly kind: 'ref';
    readonly nodeId: string;
    readonly path: PathStep[];
    readonly filters: FilterCall[];
    readonly offset: number;
    readonly raw: string;
}
export type PathStep = {
    readonly kind: 'prop';
    readonly name: string;
} | {
    readonly kind: 'index';
    readonly index: number;
};
/**
 * The text of a path, as parseTemplate reads it after the node: `body['content-type'][0]`.
 * Behind a node it needs a dot unless it begins with a bracket. (shared-dto-017-02)
 */
export declare function formatPathSteps(steps: readonly PathStep[]): string;
/** `.name`, `['any other name']` or `[0]`. */
export declare function formatPathStep(step: PathStep): string;
export type FilterCall = {
    readonly name: 'default';
    readonly arg: string;
} | {
    readonly name: 'date';
    readonly args: readonly string[];
};
export type ParseResult = {
    readonly ok: true;
    readonly segments: Segment[];
} | {
    readonly ok: false;
    readonly error: TemplateParseError;
};
export interface TemplateParseError {
    readonly code: 'TEMPLATE_PARSE_ERROR';
    readonly message: string;
    readonly offset: number;
}
