/** Headers that say what an event is. Add the one that a new filter needs, never one that proves who sent it. */
const FILTER_HEADERS = new Set(['content-type', 'x-github-event', 'x-shopify-topic']);
/**
 * The headers that a filter may see, with names in lower case. A list of what is allowed,
 * as nobody knows the names of all cookies, keys and signatures. svc uses it as well.
 */
export function filterHeaders(headers) {
    if (typeof headers !== 'object' || headers === null)
        return {};
    return Object.fromEntries(Object.entries(headers).map(([name, value]) => [name.toLowerCase(), value]).filter(([name]) => FILTER_HEADERS.has(name)));
}
