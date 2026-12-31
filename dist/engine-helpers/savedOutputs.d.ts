import { type ComponentManifestDTO } from '../components/component.dto.js';
import type { GraphData } from './graphTypes.js';
import { type RepeatSafetyDeclaration } from './repeatSafetyPure.js';
/** What `savedOutputsToMakeAgain` asks about a component. */
export interface SavedOutputComponent {
    manifest: ComponentManifestDTO | undefined;
    repeatSafety?: RepeatSafetyDeclaration | undefined;
}
/**
 * A saved output lacks live connections, files and other secrets. When a step that runs now
 * needs one of those, by a wire or by a template, the step that makes it must run again. Not
 * if it writes: that would happen twice. (runner-157-05)
 *
 * `saved` holds the outputs that would be taken over; every other step of the graph runs.
 * The answer is the ids of the steps in `saved` that must run after all. One rule for the
 * worker, which takes the outputs over, and for svc, which announces and saves them.
 */
export declare function savedOutputsToMakeAgain(graph: GraphData, saved: Readonly<Record<string, unknown>>, componentOf: (componentType: string) => SavedOutputComponent | undefined): Set<string>;
