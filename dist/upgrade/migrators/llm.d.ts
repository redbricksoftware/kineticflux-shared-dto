import type { Migrator } from '../types.js';
/** The old fields stay until version 3, which reads from them that the step has a provider of its own. */
export declare const llm2: Migrator;
/**
 * Version 3 has the models of Kinetic Flux beside those of the customer, and they are the default:
 * they cost credits, and the content goes to another account. Before, only the customer's own were there.
 * So a step that names none of its own is asked: version 1 could be published without a key or an address.
 */
export declare const llm3: Migrator;
/**
 * New steps use a connection of the organization. One that was made while the tiers were the default used a tier,
 * but not one with an empty text here: a run fills in the default only for a field that is left out, and refused
 * that step. It is refused still, and does not begin to cost credits because of an update.
 */
export declare const llm9: Migrator;
