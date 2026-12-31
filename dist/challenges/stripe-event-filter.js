/** Is the event one of the selected types? No selection means all of them. */
export function stripeAcceptsEvent({ settings, raw }) {
    const selected = settings['eventTypes'];
    if (!Array.isArray(selected) || selected.length === 0)
        return true;
    const type = typeof raw === 'object' && raw !== null ? raw.type : undefined;
    return typeof type === 'string' && selected.includes(type);
}
