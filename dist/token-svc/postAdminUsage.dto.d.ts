import { PostUsageDTO } from './usageEvent.dto.js';
import { ProviderSourceENUM } from '../shared/enums/providerSource.enum.js';
import { TierKeyENUM } from '../shared/enums/tierKey.enum.js';
/**
 * Admin-scoped usage POST. Used by internal services that authenticate as
 * admin and pass the target org as a body parameter.
 *
 * See: meta/docs/superpowers/specs/2026-05-21-agent-runtime-cache-tokens-and-post-run-cost-design.md §6.9
 */
export declare class PostAdminUsageDTO extends PostUsageDTO {
    orgId: string;
    providerSource?: ProviderSourceENUM;
    tierKey?: TierKeyENUM;
    tierVersion?: string;
    assistant?: boolean;
}
