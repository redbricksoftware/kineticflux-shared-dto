import type { Migrator } from '../types.js';
/**
 * Version 1 asked for cents in its help and sent the number as whole units, so nobody but the
 * author knows which of the two a saved price means.
 */
export declare const createProduct2: Migrator;
