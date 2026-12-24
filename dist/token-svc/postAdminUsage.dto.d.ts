import type { PostUsageDTO as SdkPostUsageDTO } from '@redbricksoftware/token-svc-sdk/types';
import { ProviderSourceENUM } from '../shared/enums/providerSource.enum.js';
import { TierKeyENUM } from '../shared/enums/tierKey.enum.js';
/**
 * Admin-scoped usage POST. Used by internal services that authenticate as
 * admin and pass the target org as a body parameter.
 *
 * Implements `@redbricksoftware/token-svc-sdk/types`'s `PostUsageDTO` so the
 * wire contract stays compile-time pinned without pulling NestJS decorators
 * into the standalone SDK.
 *
 * See: meta/docs/superpowers/specs/2026-05-21-agent-runtime-cache-tokens-and-post-run-cost-design.md §6.9
 */
export declare class PostAdminUsageDTO implements SdkPostUsageDTO {
    name: string;
    description?: string;
    occurredAt: string;
    llm: string;
    model: string;
    inputTokens: string;
    outputTokens: string;
    cacheWriteTokens?: string;
    cacheReadTokens?: string;
    durationSec?: string;
    characterCount?: string;
    idempotencyKey?: string;
    metadata?: Record<string, unknown>;
    orgId: string;
    providerSource?: ProviderSourceENUM;
    tierKey?: TierKeyENUM;
    tierVersion?: string;
    assistant?: boolean;
}
