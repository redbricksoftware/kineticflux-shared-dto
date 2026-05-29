import type { ComponentManifestDTO } from '../component.dto.js';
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
export declare const loopEndManifest: ComponentManifestDTO;
