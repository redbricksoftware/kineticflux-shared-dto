"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loopManifest = void 0;
const componentCategory_enum_1 = require("../../shared/enums/componentCategory.enum");
const componentKind_enum_1 = require("../../shared/enums/componentKind.enum");
const inputType_enum_1 = require("../../shared/enums/inputType.enum");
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
exports.loopManifest = {
    componentId: 'core.loop',
    vendor: 'core',
    name: 'loop',
    displayName: 'Loop',
    description: 'Iterate over an array, running the paired body once per item. Aggregates results 1:1.',
    icon: 'repeat',
    category: componentCategory_enum_1.ComponentCategoryENUM.LOGIC,
    kind: componentKind_enum_1.ComponentKindENUM.ACTION,
    version: 1,
    changelog: [],
    inputs: [
        {
            type: inputType_enum_1.InputTypeENUM.HANDLE,
            name: 'items',
            displayName: 'Items',
            required: true,
            info: 'The array — or an object containing the array at itemsPath.',
            accepts: 'json',
        },
        {
            type: inputType_enum_1.InputTypeENUM.STRING,
            name: 'itemsPath',
            displayName: 'Items Path',
            required: false,
            info: 'Optional dot-path to the array within the items input. Empty string treats items as the array directly.',
            value: '',
        },
        {
            type: inputType_enum_1.InputTypeENUM.INTEGER,
            name: 'concurrency',
            displayName: 'Concurrency',
            required: false,
            info: 'Maximum simultaneous iterations (1–10). Default 1 (sequential).',
            value: 1,
        },
        {
            type: inputType_enum_1.InputTypeENUM.DROPDOWN,
            name: 'errorMode',
            displayName: 'Error Mode',
            required: false,
            info: 'fail-fast halts the loop on first failure; continue collects errors and proceeds.',
            options: ['fail-fast', 'continue'],
            value: 'fail-fast',
        },
        {
            type: inputType_enum_1.InputTypeENUM.STRING,
            name: 'endVertexId',
            displayName: 'End Vertex Id',
            required: true,
            info: 'The paired LoopEnd vertex id. Set by the editor on palette drop; not user-editable.',
            advanced: true,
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
