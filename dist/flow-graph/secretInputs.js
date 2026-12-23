import { InputTypeENUM } from '../shared/enums/inputType.enum.js';
import { COMPONENT_NODE_TYPE } from '../components/component-node.dto.js';
/**
 * The secret fields of a graph that are filled in: the one rule for which saved
 * secrets a flow uses. By the component's declaration, never by what a value
 * looks like, so an id in another field gets nobody a secret. A field that the
 * chosen settings hide counts as well, because the runner resolves it too.
 */
export function secretInputsOf(graph, manifestById) {
    const found = [];
    for (const node of graph.nodes ?? []) {
        if (node.type !== COMPONENT_NODE_TYPE)
            continue;
        const data = (node.data ?? {});
        const manifest = typeof data.componentId === 'string' ? manifestById.get(data.componentId) : undefined;
        for (const input of manifest?.inputs ?? []) {
            if (input.type !== InputTypeENUM.SECRET && input.type !== InputTypeENUM.SECRET_FILE)
                continue;
            const value = data[input.name];
            if (typeof value === 'string' && value !== '')
                found.push({ nodeId: node.id, inputName: input.name, secretRefId: value });
        }
    }
    return found;
}
