/**
 * Whether a filter has a condition at every level. Qdrant reads a filter without
 * one, such as `{ must: [] }` or `{ should: [] }`, as "every point", so a delete
 * with it empties the collection. An empty list in a flow usually means that a
 * step before found nothing. (runner-111-03)
 */
export declare function selectsPoints(filter: unknown): boolean;
