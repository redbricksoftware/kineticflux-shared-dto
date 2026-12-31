/**
 * Endpoint-ownership challenge registry — the LIGHT entry svc consumes as
 * `@kineticflux/runner/challenges`.
 *
 * WHY A REGISTRY AND NOT `TriggerCls.challengeResponse`
 * ----------------------------------------------------
 * The contract lives on the Trigger class (`Trigger.challengeResponse`, see
 * `engine/triggerChallenge.ts`) — that is the authored surface, and it is what a
 * connector developer writes. But svc cannot reach a Trigger CLASS without
 * evaluating the connector barrel, which drags every vendor SDK into the
 * service process — the exact cost the F4 metadata/implementation split exists
 * to remove (`manifests/index.ts`). So svc resolves the hook by `componentId`
 * through this module instead.
 *
 * The two cannot drift: the entries below hold the SAME function references the
 * Trigger classes assign to their `static challengeResponse`, and
 * `tests/challenges/registry-drift.test.ts` walks every registered component to
 * assert the mapping is exactly bidirectional and reference-identical. Adding a
 * hook to a Trigger without an entry here fails that test.
 *
 * KEEP THIS ENTRY LIGHT. Its whole transitive closure must resolve ZERO bare
 * specifiers — pinned by `tests/manifests/light-entry-load.test.ts`. That is why
 * the vendor modules imported below are dependency-free files inside their
 * connector bundles rather than the bundle barrels, and why the shared types are
 * imported `type`-only.
 */
import type { ChallengeResponder, ChallengeResponse, ChallengeResponseArgs, VerificationChallengeArgs, VerificationChallengeResponse, VerificationResponder } from './triggerChallenge.js';
import type { EventFilter, EventFilterArgs, EventNames } from './triggerEventFilter.js';
export type { ChallengeResponder, ChallengeResponse, ChallengeResponseArgs, VerificationChallengeArgs, VerificationChallengeResponse, VerificationResponder, EventFilter, EventFilterArgs, EventNames };
export { mondayChallengeResponse, MAX_MONDAY_CHALLENGE_LENGTH } from './monday-challenge.js';
export { zoomChallengeResponse, MAX_ZOOM_PLAIN_TOKEN_LENGTH, ZOOM_URL_VALIDATION_EVENT } from './zoom-challenge.js';
export { whatsappVerificationChallenge, HUB_MODE_SUBSCRIBE, MAX_HUB_CHALLENGE_LENGTH, MIN_VERIFY_TOKEN_LENGTH, MAX_VERIFY_TOKEN_LENGTH, VERIFY_TOKEN_CONFIG_KEY, } from './whatsapp-verification.js';
export interface ChallengeResponderSpec {
    /** `${vendor}.${componentName}` — the key svc reads off `Trigger.config.componentId`. */
    componentId: string;
    respond: ChallengeResponder;
    /**
     * WHEN svc may consult the responder, and the single most security-relevant
     * field in this file.
     *
     * `true`  — consult ONLY after the trigger's signature strategy has verified
     *           the request. The vendor signs its challenge like any other
     *           delivery (Zoom), so there is no reason to relax verification and
     *           every reason not to.
     * `false` — consult BEFORE signature verification, because the vendor sends
     *           the challenge unsigned and it is what bootstraps the subscription
     *           the later signatures depend on (monday). This makes the branch an
     *           unauthenticated reflector; the responder itself is responsible for
     *           bounding what it will echo. Set this ONLY with vendor
     *           documentation in hand showing no signature is sent, and read the
     *           threat write-up in `monday-challenge.ts` first.
     */
    requiresVerifiedSignature: boolean;
}
/** Keyed by `componentId`. Two entries today; both vendors documented in their responder module. */
export declare const CHALLENGE_RESPONDERS: ReadonlyMap<string, ChallengeResponderSpec>;
/**
 * Resolve the responder for a trigger row's `config.componentId`.
 *
 * Returns `null` for an absent, unknown, or non-string componentId — which is
 * every generic webhook trigger and all 16 connector triggers that declare no
 * hook. That null is what keeps the unchanged 202 envelope the default.
 */
export declare function challengeResponderFor(componentId: string | null | undefined): ChallengeResponderSpec | null;
/**
 * The GET-arm counterpart of {@link ChallengeResponderSpec}.
 *
 * There is no `requiresVerifiedSignature` twin and there must never be one: a
 * GET carries no body to sign, and the vendors using this handshake (Meta's
 * Graph products) send no signature header on it, so "verify the signature
 * first" is not an option the platform can offer. The responder IS the gate —
 * see `engine/triggerChallenge.ts` and `whatsapp-verification.ts` for the four
 * properties that makes it responsible for.
 */
export interface VerificationResponderSpec {
    /** `${vendor}.${componentName}` — the key svc reads off `Trigger.config.componentId`. */
    componentId: string;
    respond: VerificationResponder;
}
/**
 * Keyed by `componentId`. One entry today; `zoom` could adopt the same arm for
 * its own GET validation without any platform change.
 */
export declare const VERIFICATION_RESPONDERS: ReadonlyMap<string, VerificationResponderSpec>;
/**
 * Resolve the GET-verification responder for a trigger row's
 * `config.componentId`.
 *
 * Returns `null` for an absent, unknown, or non-string componentId — which is
 * every trigger but WhatsApp. That null is what keeps `GET /webhooks/:flowId/
 * :triggerId` answering nothing for the rest of the catalogue.
 */
export declare function verificationResponderFor(componentId: string | null | undefined): VerificationResponderSpec | null;
export { filterHeaders } from './triggerEventFilter.js';
/** Keyed by `componentId`: the `static acceptsEvent` of each trigger that has one. */
export declare const EVENT_FILTERS: ReadonlyMap<string, EventFilter>;
/**
 * The filter of a trigger, or `null` when it accepts every event. Give it the
 * headers through `filterHeaders`. When the filter answers `false`, start no run. The engine asks it again before the first step.
 */
export declare function eventFilterFor(componentId: string | null | undefined): EventFilter | null;
/**
 * What a verified event is, as the filter of its trigger sees it, for a list that a person reads.
 * Empty for a trigger without a filter and for an event that says nothing. Headers through `filterHeaders`.
 * The names come from outside: they can have any length and any characters.
 */
export declare function eventNamesOf(componentId: string | null | undefined, raw: unknown, headers: Record<string, unknown>): string[];
