"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateSecretRefBindings = validateSecretRefBindings;
exports.collectSecretRefs = collectSecretRefs;
function collectSecretRefs(graph, registry) {
    const refs = [];
    for (const node of graph.nodes) {
        const def = node.type ? registry[node.type] : undefined;
        if (!def)
            continue;
        const data = (node.data ?? {});
        for (const field of def.fields) {
            if (field.field.kind !== 'secret')
                continue;
            const value = data[field.name];
            if (typeof value !== 'string')
                continue;
            refs.push({ nodeId: node.id, fieldName: field.name, secretRefId: value });
        }
    }
    return refs;
}
function validateSecretRefBindings(graph, registry, fetched, expectedOrgId) {
    const lookup = new Map(fetched.map(r => [r.secretRefId, r]));
    const errors = [];
    for (const ref of collectSecretRefs(graph, registry)) {
        const row = lookup.get(ref.secretRefId);
        if (!row) {
            errors.push({ code: 'SECRET_REF_NOT_FOUND', ...ref });
            continue;
        }
        if (row.organizationId !== expectedOrgId) {
            errors.push({ code: 'SECRET_REF_WRONG_ORG', ...ref });
            continue;
        }
        if (!row.isActive) {
            errors.push({ code: 'SECRET_REF_INACTIVE', ...ref });
        }
    }
    return errors;
}
