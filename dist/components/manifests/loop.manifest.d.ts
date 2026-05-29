import type { ComponentManifestDTO } from '../component.dto.js';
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
export declare const loopManifest: ComponentManifestDTO;
