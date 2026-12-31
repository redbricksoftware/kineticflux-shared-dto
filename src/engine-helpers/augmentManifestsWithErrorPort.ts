import { ERROR_OUTPUT_HANDLE, type ComponentManifestDTO } from '../components/component.dto.js';
import { ComponentKindENUM } from '../shared/enums/componentKind.enum.js';

/**
 * Build a per-run manifest map where every ACTION manifest gains a synthetic
 * error-port HANDLE if it lacks one. The input map is the process-wide
 * canonical singleton, so this NEVER mutates it: it shallow-clones only the
 * manifests that need a fresh `outputs` array. `componentTypes` is the set of
 * component types referenced by the graph being executed (e.g. a topo order).
 * Computed ONCE per top-level run and threaded into sub-graph execution so a
 * loop over N items does not re-clone the full manifest map N times.
 */
export function augmentManifestsWithErrorPort(
  componentTypes: Iterable<string>,
  manifestById: ReadonlyMap<string, ComponentManifestDTO>,
): ReadonlyMap<string, ComponentManifestDTO> {
  const cloned = new Map(manifestById);
  for (const type of componentTypes) {
    const m = cloned.get(type);
    if (m?.kind !== ComponentKindENUM.ACTION) continue;
    const hasErrorPort = m.outputs.some((o) => o.type === 'HANDLE' && o.errorPort === true);
    if (hasErrorPort) continue;
    cloned.set(type, {
      ...m,
      outputs: [
        ...m.outputs,
        {
          type: 'HANDLE' as const,
          name: ERROR_OUTPUT_HANDLE,
          displayName: 'Error',
          handleType: 'RunError',
          errorPort: true,
        },
      ],
    });
  }
  return cloned;
}

/**
 * Array-shaped convenience over augmentManifestsWithErrorPort for callers that
 * hold the full manifest catalog rather than a per-run map — the intended use
 * is svc's COMPONENT_MANIFESTS_TOKEN provider, so the manifests svc SERVES to
 * the canvas and VALIDATES saves against carry the same `__error__` port the
 * executor injects at run time (spec 2026-05-24 §Canvas). Non-ACTION manifests
 * and manifests that already declare an error port pass through untouched;
 * input is never mutated. Preserves array order.
 */
export function augmentAllManifestsWithErrorPort(
  manifests: ReadonlyArray<ComponentManifestDTO>,
): ComponentManifestDTO[] {
  const byId = new Map(manifests.map((m) => [m.componentId, m]));
  const augmented = augmentManifestsWithErrorPort(byId.keys(), byId);
  return manifests.map((m) => augmented.get(m.componentId) ?? m);
}
