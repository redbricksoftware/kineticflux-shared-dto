import type { RepeatSafety } from './repeatSafetyPure.js';
/**
 * The answer for a SQL step. Read-only is one single statement that starts like a
 * query, holds no word that writes, and calls only functions known to have no side
 * effects. Everything else counts as a write: that may cost a retry, never a
 * duplicate.
 */
export declare function repeatSafetyOfSql(sql: unknown): RepeatSafety;
/**
 * Can the database have applied a part of `sql`, although it refused it? Only one statement
 * that calls nothing unknown is applied as a whole or not at all: procedures and scripts can
 * commit on the way, and a function can call out. Any doubt counts as yes (runner-235-01).
 */
export declare function mayApplyInPart(sql: string): boolean;
/** Does `sql` change one row at most, so that no engine can leave a part of it? */
export declare function changesOneRow(sql: string): boolean;
