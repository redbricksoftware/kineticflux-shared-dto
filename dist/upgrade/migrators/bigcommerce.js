import { numbersToText } from './shared.js';
/**
 * Version 1 asked for cents in its help and sent the number as whole units, so nobody but the
 * author knows which of the two a saved price means.
 */
export const createProduct2 = ({ values, wired }) => {
    const notes = [];
    const next = numbersToText(values, ['weight']);
    const { price } = values;
    if (wired.has('price')) {
        notes.push({
            kind: 'decide', input: 'price', about: 'wire',
            reason: 'Price takes an amount such as 19.99 now. The old field asked for cents. Check that the wire brings the amount and not cents.',
        });
    }
    else if (typeof price === 'string' && price.includes('{{')) {
        notes.push({
            kind: 'decide', input: 'price', about: 'value',
            reason: 'Price takes an amount such as 19.99 now. The old field asked for cents. Check that the variable gives the amount and not cents.',
        });
    }
    else if (typeof price === 'number') {
        // Nothing is nothing in both.
        if (price === 0)
            next.price = '0';
        else {
            notes.push({
                kind: 'decide', input: 'price', about: 'value',
                reason: 'The old field asked for cents, but the shop took the number as whole units of its currency. Choose the price that you mean.',
                // There is no fraction of a cent, so a price that has one was no cents.
                proposed: Number.isInteger(price) ? (price / 100).toFixed(2) : String(price),
            });
        }
    }
    return { values: next, notes };
};
