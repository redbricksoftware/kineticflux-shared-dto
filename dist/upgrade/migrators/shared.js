/** A field that held a number holds a text with a decimal number now. The size stays the same. */
export function numbersToText(values, names) {
    const next = { ...values };
    for (const name of names)
        if (typeof next[name] === 'number')
            next[name] = String(next[name]);
    return next;
}
/** Was nothing chosen, by hand or by a wire? Then the step had the default of its version. */
export const isLeftEmpty = (values, wired, name) => (values[name] === undefined || values[name] === null || values[name] === '') && !wired.has(name);
/** The default is another one now. A step that left the field empty goes on with the one of its version. */
export const keepDefault = (input, value, text) => ({ values, wired }) => isLeftEmpty(values, wired, input) ? { values: { ...values, [input]: value }, notes: [{ kind: 'changed', input, text }] } : { values: { ...values } };
/**
 * For some days the editor wrote one `eventType` instead of the list `eventTypes`. Without this,
 * the trigger would lose its filter and start the flow for every event.
 */
export function oneEventTypeToList(values) {
    const { eventType, ...rest } = values;
    const hasList = Array.isArray(rest.eventTypes) && rest.eventTypes.length > 0;
    return typeof eventType === 'string' && eventType !== '' && !hasList ? { ...rest, eventTypes: [eventType] } : rest;
}
/** These fields did nothing for the result, so their values can go. */
export const without = (...names) => ({ values }) => {
    const next = { ...values };
    for (const name of names)
        delete next[name];
    return { values: next };
};
/**
 * The list has a cursor in place of page numbers or an offset. The value of the first page says nothing
 * and goes; another one stays, and is asked about because its field is gone.
 */
export const withoutFirstPage = (name, first) => (step) => (String(step.values[name]) === String(first) ? without(name)(step) : { values: { ...step.values } });
