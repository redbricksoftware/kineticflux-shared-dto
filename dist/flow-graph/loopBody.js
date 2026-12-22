export function loopScopes(loops, edges) {
    const incoming = groupBy(edges, (e) => e.to);
    const outgoing = groupBy(edges, (e) => e.from);
    const loopIds = new Set(loops.map((l) => l.loopId));
    const loopOfEnd = new Map(loops.map((l) => [l.endId, l.loopId]));
    const scopes = new Map();
    const kept = new Map();
    const sources = new Map(loops.map((l) => [l.loopId, new Set()]));
    /** Per scope: what comes after what, with a loop in place of the steps in its body. */
    const later = new Map();
    const around = (scope) => scopes.get(scope)?.[0];
    /** From the scope itself to the flow. */
    const chain = (scope) => {
        const list = [scope];
        for (let s = scope; s !== undefined && list.length <= loops.length;) {
            s = around(s);
            list.push(s);
        }
        return list;
    };
    /** The loop directly in `outer` that `scope` is in. */
    const loopIn = (outer, scope) => chain(scope)[chain(scope).indexOf(outer) - 1];
    const comesAfter = (scope, first, then) => {
        const next = later.get(scope);
        return reach([first], (id) => next?.get(id) ?? []).has(then);
    };
    const order = (scope, first, then) => {
        let next = later.get(scope);
        if (!next)
            later.set(scope, (next = new Map()));
        let list = next.get(first);
        if (!list)
            next.set(first, (list = new Set()));
        list.add(then);
    };
    const deliversIn = (e) => (isItem(e) ? [e.from] : scopes.get(e.from) ?? [undefined]);
    const isItem = (e) => loopIds.has(e.from) && e.output === 'item';
    /** Where the value of an edge comes from, seen from `scope`. Not from behind the loop that `scope` is in. */
    const sourceIn = (edge, scope, all) => {
        const from = deliversIn(edge);
        const source = all.find((s) => from.includes(s));
        if (source === undefined && !from.includes(undefined))
            return undefined;
        if (source === scope || isItem(edge))
            return { edge, scope: source };
        return comesAfter(source, loopIn(source, scope), edge.from) ? undefined : { edge, scope: source };
    };
    // The loops whose Item and Loop End a step is between.
    const within = new Map();
    for (const { loopId, endId } of loops) {
        const items = (outgoing.get(loopId) ?? []).filter((e) => e.output === 'item').map((e) => e.to);
        const forward = reach(items, (id) => (id === endId ? [] : (outgoing.get(id) ?? []).map((e) => e.to)));
        const back = reach([endId], (id) => (incoming.get(id) ?? []).map((e) => e.from));
        for (const id of forward)
            if (back.has(id) && id !== endId && id !== loopId)
                within.set(id, [...(within.get(id) ?? []), loopId]);
    }
    /** The loops that a step in a scope is behind: its values come from their Done, however many steps later. */
    const behindOf = new Map();
    const loopsBehind = ({ edge, scope }) => {
        const loopId = loopOfEnd.get(edge.from) ?? (loopIds.has(edge.from) && !isItem(edge) ? edge.from : undefined);
        const before = behindOf.get(edge.from)?.get(isItem(edge) ? around(edge.from) : scope) ?? [];
        return loopId === undefined ? [...before] : [...before, loopId];
    };
    const place = (id) => {
        const into = incoming.get(id) ?? [];
        const loopOfThisEnd = loopOfEnd.get(id);
        if (loopOfThisEnd !== undefined) {
            const scope = around(loopOfThisEnd);
            scopes.set(id, [scope]);
            kept.set(id, new Map([[scope, into]]));
            order(scope, loopOfThisEnd, id);
            return;
        }
        const mustBeIn = within.get(id) ?? [];
        const candidates = [...new Set(into.flatMap(deliversIn))]
            .map((scope) => ({ scope, all: chain(scope) }))
            .filter(({ all }) => mustBeIn.every((loopId) => all.includes(loopId)))
            .sort((a, b) => a.all.length - b.all.length);
        const chosen = new Map();
        const behind = new Set();
        for (const { scope, all } of candidates) {
            if (all.some((s) => s !== undefined && behind.has(s)))
                continue;
            const seen = into.flatMap((e) => sourceIn(e, scope, all) ?? []);
            const own = seen.filter((s) => s.scope === scope);
            if (own.length === 0)
                continue;
            const loopsBefore = own.flatMap(loopsBehind).filter((loopId) => around(loopId) === scope);
            // An error that this scope cannot see: of a loop that is over, or of one next to it.
            const cannotCome = (e) => deliversIn(e).every((s) => !all.includes(s)
                && (!chain(s).includes(scope) || chain(s).some((c) => c !== undefined && loopsBefore.includes(c))));
            const has = (input) => seen.some((s) => s.edge.input === input);
            const errors = into.filter((e) => e.isError);
            const startable = into.every((e) => e.isError || has(e.input))
                && (errors.length === 0 || seen.some((s) => s.edge.isError) || errors.every(cannotCome));
            if (!startable)
                continue;
            for (const loopId of loopsBefore)
                behind.add(loopId);
            chosen.set(scope, seen
                .filter(({ edge, scope: from }) => from === scope || !chosen.has(from)
                || !(edge.isError || seen.some((s) => s.edge.input === edge.input && chain(s.scope).length > chain(from).length)))
                .map((s) => s.edge));
            if (loopIds.has(id))
                break;
        }
        if (chosen.size === 0) {
            const chains = [...new Set(into.flatMap(deliversIn))].map(chain);
            const shared = (chains[0] ?? [undefined]).filter((s) => chains.every((c) => c.includes(s)));
            const inner = mustBeIn.map(chain).sort((a, b) => b.length - a.length)[0];
            const scope = inner && !inner.every((s) => shared.includes(s)) ? inner[0] : shared[0];
            const all = chain(scope);
            chosen.set(scope, into.filter((e) => deliversIn(e).some((s) => chain(s).includes(scope)) || sourceIn(e, scope, all) !== undefined));
        }
        scopes.set(id, [...chosen.keys()]);
        kept.set(id, chosen);
        for (const [scope, list] of chosen) {
            const all = chain(scope);
            const found = list.map((edge) => ({ edge, source: sourceIn(edge, scope, all) }));
            let behindHere = behindOf.get(id);
            if (!behindHere)
                behindOf.set(id, (behindHere = new Map()));
            behindHere.set(scope, new Set(found.flatMap(({ source }) => (source ? loopsBehind(source) : []))));
            for (const { edge, source } of found) {
                if (source === undefined) {
                    // Only for a step that nothing can start: it waits for the loop its source is in.
                    for (const s of deliversIn(edge))
                        if (s !== scope && chain(s).includes(scope))
                            order(scope, loopIn(scope, s), id);
                }
                else if (source.scope === scope) {
                    if (!isItem(edge))
                        order(scope, edge.from, id);
                }
                else if (!isItem(edge)) {
                    const loopId = loopIn(source.scope, scope);
                    order(source.scope, edge.from, loopId);
                    sources.get(loopId).add(edge.from);
                }
            }
        }
    };
    // Every step after its sources, and a Loop End after its Loop. Steps on a cycle stay in the flow.
    const waiting = new Map();
    for (const e of edges) {
        if (!waiting.has(e.from))
            waiting.set(e.from, 0);
        waiting.set(e.to, (waiting.get(e.to) ?? 0) + 1);
    }
    for (const { loopId, endId } of loops) {
        if (!waiting.has(loopId))
            waiting.set(loopId, 0);
        waiting.set(endId, (waiting.get(endId) ?? 0) + 1);
    }
    const ready = [...waiting].filter(([, n]) => n === 0).map(([id]) => id);
    // The loop also visits the ids it adds.
    for (const id of ready) {
        place(id);
        const next = [...(outgoing.get(id) ?? []).map((e) => e.to), ...loops.filter((l) => l.loopId === id).map((l) => l.endId)];
        for (const to of next) {
            const left = waiting.get(to) - 1;
            waiting.set(to, left);
            if (left === 0)
                ready.push(to);
        }
    }
    const bodies = new Map(loops.map((l) => [l.loopId, new Set()]));
    for (const [id, list] of scopes) {
        for (const scope of list)
            for (const s of chain(scope))
                if (s !== undefined)
                    bodies.get(s).add(id);
    }
    return {
        scopesOf: (id) => scopes.get(id) ?? [undefined],
        edgesInto: (id, scope) => kept.get(id)?.get(scope) ?? incoming.get(id) ?? [],
        bodyOf: (loopId) => bodies.get(loopId) ?? new Set(),
        loopsAround: (scope) => chain(scope).filter((s) => s !== undefined),
        sourcesOf: (loopId) => [...(sources.get(loopId) ?? [])],
    };
}
function groupBy(list, key) {
    const map = new Map();
    for (const e of list) {
        const group = map.get(key(e));
        if (group)
            group.push(e);
        else
            map.set(key(e), [e]);
    }
    return map;
}
function reach(from, next) {
    const seen = new Set(from);
    // The loop also visits the ids it adds.
    for (const id of seen)
        for (const other of next(id))
            seen.add(other);
    return seen;
}
