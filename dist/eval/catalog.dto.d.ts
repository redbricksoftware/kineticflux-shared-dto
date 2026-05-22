import { EvalProviderENUM } from '../shared/enums';
export declare class CatalogModelDTO {
    modelId: string;
    label: string;
    family?: string;
}
export declare class CatalogProviderDTO {
    provider: EvalProviderENUM;
    configured: boolean;
    models: CatalogModelDTO[];
}
export declare class CatalogResponseDTO {
    providers: CatalogProviderDTO[];
}
