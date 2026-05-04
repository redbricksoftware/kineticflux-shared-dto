export type ReuseStrategy = 'REUSE' | 'RERUN_ALL';
export declare const REUSE_STRATEGY_VALUES: readonly ReuseStrategy[];
export declare class CreatePartialRunDTO {
    targetVertexId: string;
    reuseStrategy?: ReuseStrategy;
}
