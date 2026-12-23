import { InputTypeENUM } from '../shared/enums/inputType.enum.js';
import type { ComponentManifestDTO } from '../components/component.dto.js';
import { COMPONENT_NODE_TYPE } from '../components/component-node.dto.js';

/** Just what is read of a graph, so that the engine's own type fits too. */
export interface GraphWithSecretInputs {
  nodes?: ReadonlyArray<{ id: string; type?: string | undefined; data?: unknown }> | null;
}

export interface SecretInput {
  nodeId: string;
  inputName: string;
  /** What the field holds. A reference if the flow is valid, but it may be anything that was typed in. */
  secretRefId: string;
}

/**
 * The secret fields of a graph that are filled in: the one rule for which saved
 * secrets a flow uses. By the component's declaration, never by what a value
 * looks like, so an id in another field gets nobody a secret. A field that the
 * chosen settings hide counts as well, because the runner resolves it too.
 */
export function secretInputsOf(graph: GraphWithSecretInputs, manifestById: ReadonlyMap<string, Pick<ComponentManifestDTO, 'inputs'>>): SecretInput[] {
  const found: SecretInput[] = [];
  for (const node of graph.nodes ?? []) {
    if (node.type !== COMPONENT_NODE_TYPE) continue;
    const data = (node.data ?? {}) as Record<string, unknown>;
    const manifest = typeof data.componentId === 'string' ? manifestById.get(data.componentId) : undefined;
    for (const input of manifest?.inputs ?? []) {
      if (input.type !== InputTypeENUM.SECRET && input.type !== InputTypeENUM.SECRET_FILE) continue;
      const value = data[input.name];
      if (typeof value === 'string' && value !== '') found.push({ nodeId: node.id, inputName: input.name, secretRefId: value });
    }
  }
  return found;
}
