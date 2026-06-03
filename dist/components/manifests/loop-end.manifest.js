import { ComponentCategoryENUM } from '../../shared/enums/componentCategory.enum.js';
import { ComponentKindENUM } from '../../shared/enums/componentKind.enum.js';
import { InputTypeENUM } from '../../shared/enums/inputType.enum.js';
/**
 * Manifest snapshot for the LoopEnd component (`core.loop-end`). Hand-authored
 * to mirror the runtime-derived manifest produced by `runner/src/engine/manifest.ts`
 * when applied to `runner/src/components/loop/loop-end.component.ts`.
 *
 * LoopEnd has zero outputs — the paired Loop's "done" handle carries the
 * aggregated result.
 *
 * See: meta/docs/superpowers/specs/2026-05-08-loop-component-design.md §4.2
 */
export const loopEndManifest = {
    componentId: 'core.loop-end',
    vendor: 'core',
    name: 'loop-end',
    displayName: 'Loop End',
    description: 'Marks the end of a loop body. Wired from the last node of the body. Has no outputs — the paired Loop\'s "done" handle carries the aggregated result.',
    icon: 'square-arrow-right',
    category: ComponentCategoryENUM.LOGIC,
    kind: ComponentKindENUM.ACTION,
    version: 1,
    changelog: [],
    inputs: [
        {
            type: InputTypeENUM.HANDLE,
            name: 'bodyResult',
            displayName: 'Body Result',
            required: true,
            info: 'The output of the last node in the loop body. Becomes results[i] for iteration i.',
            accepts: 'json',
        },
        {
            type: InputTypeENUM.STRING,
            name: 'loopId',
            displayName: 'Loop Id',
            required: true,
            info: 'The paired Loop vertex id. Set by the editor on palette drop; not user-editable.',
            advanced: true,
            // N10: editor-set wiring ref, not a connectable data input — no canvas handle.
            // Kept in sync with runner LoopEndComponent.inputDefinitions (Input.string noHandle).
            noHandle: true,
        },
    ],
    outputs: [],
    paletteHidden: true,
};
