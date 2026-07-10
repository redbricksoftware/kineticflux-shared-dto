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
