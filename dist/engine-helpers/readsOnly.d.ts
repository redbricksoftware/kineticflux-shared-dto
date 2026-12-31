import type { ComponentManifestDTO, ReadsOnlyDTO } from '../components/component.dto.js';
import { type RepeatSafety, type RepeatSafetyDeclaration } from './repeatSafetyPure.js';
/** For a step whose input `method` is the HTTP method of its request. GET is what an input that is not set stands for. */
export declare const READS_BY_METHOD: ReadsOnlyDTO;
/**
 * Whether a step with these inputs changes nothing outside the run, by what its manifest says (svc-016-05).
 * An input that comes from another step is given as null, and one that is not set as undefined. Whatever is
 * not known counts as a change.
 */
export declare function stepReadsOnly(manifest: Pick<ComponentManifestDTO, 'readsOnly'> | undefined, inputs: Record<string, unknown>, manifestOf: (componentId: string) => Pick<ComponentManifestDTO, 'readsOnly'> | undefined): boolean;
/**
 * Whether a step that is about to run changes something outside the run, for its charge (svc-986-03, D96).
 * `safety` says only whether a repeat is harmless: a file that stays in the run counts there as a write,
 * and a GET that calls a function of Slack as a read. The inputs are final, so one without a value is not set.
 */
export declare function stepWrites(manifest: Pick<ComponentManifestDTO, 'readsOnly' | 'outputs'> | undefined, safety: RepeatSafety, inputs: unknown): boolean;
/**
 * For svc, which has the manifests and not the classes: whether a step whose saved output lacks a secret
 * part may run again to make it (`savedOutputsToMakeAgain`). For such steps the answer is that of the class.
 */
export declare function mayMakeAgain(manifest: Pick<ComponentManifestDTO, 'readsOnly' | 'outputs'>, manifestOf: (componentId: string) => Pick<ComponentManifestDTO, 'readsOnly'> | undefined): RepeatSafetyDeclaration;
