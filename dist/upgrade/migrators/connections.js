import { isLeftEmpty } from './shared.js';
/**
 * A key, a password or an address in the step itself moved into a connection. The old field goes; a step
 * without a connection is asked for one. A step that has one was updated by hand.
 */
export const intoConnection = (oldFields, connectionOf) => ({ values, wired }) => {
    const next = { ...values };
    for (const name of oldFields)
        delete next[name];
    const connection = connectionOf(values);
    const isAsked = connection !== undefined && isLeftEmpty(values, wired, connection) && oldFields.some((name) => !isLeftEmpty(values, wired, name));
    return {
        values: next,
        notes: isAsked
            ? [{
                    kind: 'decide', input: connection, about: 'missing',
                    reason: 'The sign-in or address of this step is kept in a connection now. Choose or create one with the same; the old field is removed from the step.',
                }]
            : [],
    };
};
/** The connection of the chosen provider; undefined for one that needs none. */
export const byProvider = (field, first, connections) => (values) => {
    const provider = typeof values[field] === 'string' && values[field] !== '' ? values[field] : first;
    return Object.hasOwn(connections, provider) ? connections[provider] : undefined;
};
