import { adpAcceptsEvent, calendlyAcceptsEvent, clickupAcceptsEvent, gitlabAcceptsEvent, hubspotAcceptsEvent, intercomAcceptsEvent, mondayAcceptsEvent, notionAcceptsEvent, shopifyAcceptsEvent, whatsappAcceptsEvent, zoomAcceptsEvent, EVENT_NAMES, } from './_eventFilters.js';
import { stripeAcceptsEvent } from './stripe-event-filter.js';
import { mondayChallengeResponse } from './monday-challenge.js';
import { zoomChallengeResponse } from './zoom-challenge.js';
import { whatsappVerificationChallenge } from './whatsapp-verification.js';
export { mondayChallengeResponse, MAX_MONDAY_CHALLENGE_LENGTH } from './monday-challenge.js';
export { zoomChallengeResponse, MAX_ZOOM_PLAIN_TOKEN_LENGTH, ZOOM_URL_VALIDATION_EVENT } from './zoom-challenge.js';
export { whatsappVerificationChallenge, HUB_MODE_SUBSCRIBE, MAX_HUB_CHALLENGE_LENGTH, MIN_VERIFY_TOKEN_LENGTH, MAX_VERIFY_TOKEN_LENGTH, VERIFY_TOKEN_CONFIG_KEY, } from './whatsapp-verification.js';
/** Keyed by `componentId`. Two entries today; both vendors documented in their responder module. */
export const CHALLENGE_RESPONDERS = new Map([
    [
        'zoom.zoom_events_trigger',
        {
            componentId: 'zoom.zoom_events_trigger',
            respond: zoomChallengeResponse,
            // Zoom signs endpoint.url_validation exactly like a normal delivery.
            requiresVerifiedSignature: true,
        },
    ],
    [
        'monday.monday_webhook_trigger',
        {
            componentId: 'monday.monday_webhook_trigger',
            respond: mondayChallengeResponse,
            // monday's create_webhook challenge carries no signature at all.
            requiresVerifiedSignature: false,
        },
    ],
]);
/**
 * Resolve the responder for a trigger row's `config.componentId`.
 *
 * Returns `null` for an absent, unknown, or non-string componentId — which is
 * every generic webhook trigger and all 16 connector triggers that declare no
 * hook. That null is what keeps the unchanged 202 envelope the default.
 */
export function challengeResponderFor(componentId) {
    if (typeof componentId !== 'string' || componentId.length === 0)
        return null;
    return CHALLENGE_RESPONDERS.get(componentId) ?? null;
}
/**
 * Keyed by `componentId`. One entry today; `zoom` could adopt the same arm for
 * its own GET validation without any platform change.
 */
export const VERIFICATION_RESPONDERS = new Map([
    [
        'whatsapp.whatsapp_messages_trigger',
        {
            componentId: 'whatsapp.whatsapp_messages_trigger',
            respond: whatsappVerificationChallenge,
        },
    ],
]);
/**
 * Resolve the GET-verification responder for a trigger row's
 * `config.componentId`.
 *
 * Returns `null` for an absent, unknown, or non-string componentId — which is
 * every trigger but WhatsApp. That null is what keeps `GET /webhooks/:flowId/
 * :triggerId` answering nothing for the rest of the catalogue.
 */
export function verificationResponderFor(componentId) {
    if (typeof componentId !== 'string' || componentId.length === 0)
        return null;
    return VERIFICATION_RESPONDERS.get(componentId) ?? null;
}
// ---------------------------------------------------------------------------
// Event filters
// ---------------------------------------------------------------------------
export { filterHeaders } from './triggerEventFilter.js';
/** Keyed by `componentId`: the `static acceptsEvent` of each trigger that has one. */
export const EVENT_FILTERS = new Map([
    ['adp.adp_trigger', adpAcceptsEvent],
    ['calendly.calendly_events_trigger', calendlyAcceptsEvent],
    ['clickup.clickup_events_trigger', clickupAcceptsEvent],
    ['gitlab.gitlab_webhook_trigger', gitlabAcceptsEvent],
    ['hubspot.hubspot_events_trigger', hubspotAcceptsEvent],
    ['intercom.intercom_events_trigger', intercomAcceptsEvent],
    ['monday.monday_webhook_trigger', mondayAcceptsEvent],
    ['notion.notion_webhook_trigger', notionAcceptsEvent],
    ['shopify.shopify_events_trigger', shopifyAcceptsEvent],
    ['stripe.stripe_events_trigger', stripeAcceptsEvent],
    ['whatsapp.whatsapp_messages_trigger', whatsappAcceptsEvent],
    ['zoom.zoom_events_trigger', zoomAcceptsEvent],
]);
/**
 * The filter of a trigger, or `null` when it accepts every event. Give it the
 * headers through `filterHeaders`. When the filter answers `false`, start no run. The engine asks it again before the first step.
 */
export function eventFilterFor(componentId) {
    if (typeof componentId !== 'string' || componentId.length === 0)
        return null;
    return EVENT_FILTERS.get(componentId) ?? null;
}
/**
 * What a verified event is, as the filter of its trigger sees it, for a list that a person reads.
 * Empty for a trigger without a filter and for an event that says nothing. Headers through `filterHeaders`.
 * The names come from outside: they can have any length and any characters.
 */
export function eventNamesOf(componentId, raw, headers) {
    const names = typeof componentId === 'string' ? EVENT_NAMES.get(componentId) : undefined;
    return names ? [...new Set(names({ raw, headers }))].filter((name) => name.length > 0) : [];
}
