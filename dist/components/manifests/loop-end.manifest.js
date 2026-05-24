"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loopEndManifest = void 0;
const componentCategory_enum_1 = require("../../shared/enums/componentCategory.enum");
const componentKind_enum_1 = require("../../shared/enums/componentKind.enum");
const inputType_enum_1 = require("../../shared/enums/inputType.enum");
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
exports.loopEndManifest = {
    componentId: 'core.loop-end',
    vendor: 'core',
    name: 'loop-end',
    displayName: 'Loop End',
    description: 'Marks the end of a loop body. Wired from the last node of the body. Has no outputs — the paired Loop\'s "done" handle carries the aggregated result.',
    icon: 'square-arrow-right',
    category: componentCategory_enum_1.ComponentCategoryENUM.LOGIC,
    kind: componentKind_enum_1.ComponentKindENUM.ACTION,
    version: 1,
    changelog: [],
    inputs: [
        {
            type: inputType_enum_1.InputTypeENUM.HANDLE,
            name: 'bodyResult',
            displayName: 'Body Result',
            required: true,
            info: 'The output of the last node in the loop body. Becomes results[i] for iteration i.',
            accepts: 'json',
        },
        {
            type: inputType_enum_1.InputTypeENUM.STRING,
            name: 'loopId',
            displayName: 'Loop Id',
            required: true,
            info: 'The paired Loop vertex id. Set by the editor on palette drop; not user-editable.',
            advanced: true,
        },
    ],
    outputs: [],
    paletteHidden: true,
};
