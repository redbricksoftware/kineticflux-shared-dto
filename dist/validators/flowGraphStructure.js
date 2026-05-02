"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateFlowGraphStructure = validateFlowGraphStructure;
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function expectedDescription(field) {
    switch (field.kind) {
        case 'text': return 'text';
        case 'number': return 'number';
        case 'boolean': return 'boolean';
        case 'json': return 'json';
        case 'enum': return `enum:${field.values.join('|')}`;
        case 'secret': return 'secret:uuid';
    }
}
function valueMatchesField(value, field) {
    switch (field.kind) {
        case 'text': return typeof value === 'string';
        case 'number': return typeof value === 'number' && Number.isFinite(value);
        case 'boolean': return typeof value === 'boolean';
        case 'json': return value !== undefined;
        case 'enum': return typeof value === 'string' && field.values.includes(value);
        case 'secret': return typeof value === 'string' && UUID_RE.test(value);
    }
}
function validateNode(node, def) {
    const errors = [];
    const data = (node.data ?? {});
    const declared = new Map(def.fields.map(f => [f.name, f]));
    for (const fieldDef of def.fields) {
        const present = Object.prototype.hasOwnProperty.call(data, fieldDef.name);
        if (!present) {
            if (fieldDef.required) {
                errors.push({ code: 'MISSING_REQUIRED_FIELD', nodeId: node.id, fieldName: fieldDef.name });
            }
            continue;
        }
        if (!valueMatchesField(data[fieldDef.name], fieldDef.field)) {
            errors.push({
                code: 'INVALID_FIELD_VALUE',
                nodeId: node.id,
                fieldName: fieldDef.name,
                expected: expectedDescription(fieldDef.field),
            });
        }
    }
    for (const key of Object.keys(data)) {
        if (!declared.has(key)) {
            errors.push({ code: 'UNKNOWN_FIELD', nodeId: node.id, fieldName: key });
        }
    }
    return errors;
}
function validateFlowGraphStructure(graph, registry) {
    const errors = [];
    const nodeIds = new Set();
    for (const node of graph.nodes) {
        if (nodeIds.has(node.id)) {
            errors.push({ code: 'DUPLICATE_NODE_ID', nodeId: node.id });
            continue;
        }
        nodeIds.add(node.id);
        const typeId = node.type;
        if (!typeId || !registry[typeId]) {
            errors.push({ code: 'UNKNOWN_NODE_TYPE', nodeId: node.id, typeId: typeId ?? '' });
            continue;
        }
        errors.push(...validateNode(node, registry[typeId]));
    }
    const edgeIds = new Set();
    for (const edge of graph.edges) {
        if (edgeIds.has(edge.id)) {
            errors.push({ code: 'DUPLICATE_EDGE_ID', edgeId: edge.id });
            continue;
        }
        edgeIds.add(edge.id);
        if (!nodeIds.has(edge.source)) {
            errors.push({ code: 'EDGE_DANGLING_SOURCE', edgeId: edge.id, nodeId: edge.source });
        }
        if (!nodeIds.has(edge.target)) {
            errors.push({ code: 'EDGE_DANGLING_TARGET', edgeId: edge.id, nodeId: edge.target });
        }
    }
    // Acyclicity: Kahn's algorithm. Only meaningful when there are no dangling edges.
    if (graph.nodes.length > 0 && graph.edges.length > 0) {
        const inDegree = new Map();
        const adj = new Map();
        for (const node of graph.nodes) {
            inDegree.set(node.id, 0);
            adj.set(node.id, []);
        }
        for (const edge of graph.edges) {
            if (!nodeIds.has(edge.source) || !nodeIds.has(edge.target))
                continue;
            adj.get(edge.source).push(edge.target);
            inDegree.set(edge.target, (inDegree.get(edge.target) ?? 0) + 1);
        }
        const queue = [];
        for (const [id, d] of inDegree)
            if (d === 0)
                queue.push(id);
        let processed = 0;
        while (queue.length) {
            const id = queue.shift();
            processed++;
            for (const nxt of adj.get(id) ?? []) {
                const d = (inDegree.get(nxt) ?? 0) - 1;
                inDegree.set(nxt, d);
                if (d === 0)
                    queue.push(nxt);
            }
        }
        if (processed !== nodeIds.size) {
            const stuck = [...inDegree.entries()].filter(([, d]) => d > 0).map(([id]) => id);
            if (stuck.length > 0) {
                errors.push({ code: 'CYCLE_DETECTED', nodeIds: stuck });
            }
        }
    }
    return errors;
}
