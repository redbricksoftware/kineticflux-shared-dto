export type PlatformSearchType = 'run' | 'flow' | 'trigger' | 'secret_ref' | 'org' | 'user';
export type PlatformSearchInterpretation = 'uuid-exact' | 'email' | 'external-org-id' | 'free-text';
export declare class PlatformSearchResultDTO {
    type: PlatformSearchType;
    id: string;
    label: string;
    url: string;
    score: number;
    context: Record<string, unknown>;
}
export declare class PlatformSearchListDTO {
    items: PlatformSearchResultDTO[];
    nextCursor: string | null;
    interpretedAs: PlatformSearchInterpretation;
}
