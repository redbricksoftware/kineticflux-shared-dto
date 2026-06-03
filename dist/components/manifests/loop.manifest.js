import { ComponentCategoryENUM } from '../../shared/enums/componentCategory.enum.js';
import { ComponentKindENUM } from '../../shared/enums/componentKind.enum.js';
import { InputTypeENUM } from '../../shared/enums/inputType.enum.js';
/**
 * Manifest snapshot for the Loop component (`core.loop`). Hand-authored to
 * mirror the runtime-derived manifest produced by `runner/src/engine/manifest.ts`
 * when applied to `runner/src/components/loop/loop.component.ts`.
 *
 * The flow editor + AI tooling consume this snapshot statically; the runtime
 * still derives a manifest via `manifestOf()` and uses it for input validation.
 *
 * See: meta/docs/superpowers/specs/2026-05-08-loop-component-design.md §4.1
 */
export const loopManifest = {
    componentId: 'core.loop',
    vendor: 'core',
    name: 'loop',
    displayName: 'Loop',
    description: 'Iterate over an array, running the paired body once per item. Aggregates results 1:1.',
    icon: 'repeat',
    category: ComponentCategoryENUM.LOGIC,
    kind: ComponentKindENUM.ACTION,
    version: 1,
    changelog: [],
    inputs: [
        {
            type: InputTypeENUM.HANDLE,
            name: 'items',
            displayName: 'Items',
            required: true,
            info: 'The array — or an object containing the array at itemsPath.',
            accepts: 'json',
        },
        {
            type: InputTypeENUM.STRING,
            name: 'itemsPath',
            displayName: 'Items Path',
            required: false,
            info: 'Optional dot-path to the array within the items input. Empty string treats items as the array directly.',
            value: '',
        },
        {
            type: InputTypeENUM.INTEGER,
            name: 'concurrency',
            displayName: 'Concurrency',
            required: false,
            info: 'Maximum simultaneous iterations (1–10). Default 1 (sequential).',
            value: 1,
        },
        {
            type: InputTypeENUM.DROPDOWN,
            name: 'errorMode',
            displayName: 'Error Mode',
            required: false,
            info: 'fail-fast halts the loop on first failure; continue collects errors and proceeds.',
            options: ['fail-fast', 'continue'],
            value: 'fail-fast',
        },
        {
            type: InputTypeENUM.STRING,
            name: 'endVertexId',
            displayName: 'End Vertex Id',
            required: true,
            info: 'The paired LoopEnd vertex id. Set by the editor on palette drop; not user-editable.',
            advanced: true,
            // N10: editor-set wiring ref, not a connectable data input — no canvas handle.
            // Kept in sync with runner LoopComponent.inputDefinitions (Input.string noHandle).
            noHandle: true,
        },
    ],
    outputs: [
        {
            type: 'HANDLE',
            name: 'item',
            displayName: 'Item',
            handleType: 'json',
            conditionalOutput: true,
        },
        {
            type: 'HANDLE',
            name: 'done',
            displayName: 'Done',
            handleType: 'json',
            conditionalOutput: true,
        },
    ],
};
