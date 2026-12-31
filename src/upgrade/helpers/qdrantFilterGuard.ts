const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
/** One condition or a list of them, as Qdrant accepts both. */
const listOf = (v: unknown): unknown[] => (v == null ? [] : [v].flat());

/**
 * Whether a filter has a condition at every level. Qdrant reads a filter without
 * one, such as `{ must: [] }` or `{ should: [] }`, as "every point", so a delete
 * with it empties the collection. An empty list in a flow usually means that a
 * step before found nothing. (runner-111-03)
 */
export function selectsPoints(filter: unknown): boolean {
  if (!isRecord(filter)) return false;
  const { must, should, must_not: mustNot, min_should: minShould } = filter;
  const least = isRecord(minShould) ? minShould : undefined;
  // "At least 0 of these conditions" is true for every point.
  if (minShould != null && !(Number(least?.min_count) >= 1 && listOf(least?.conditions).length > 0)) return false;
  const conditions = [must, should, mustNot, least?.conditions].flatMap(listOf);
  return conditions.length > 0 && conditions.every(isCondition);
}

const FILTER_KEYS = ['must', 'should', 'must_not', 'min_should'];
const hasValue = (v: unknown): boolean => isRecord(v) && Object.values(v).some((x) => x != null);

/**
 * A full-text index knows only words. A text without a letter or a digit has none, so
 * "does not contain it" is true for every point. (runner-226-03)
 */
function comparesWith(kind: string, value: unknown): boolean {
  if (['text', 'phrase', 'text_any'].includes(kind)) return typeof value === 'string' && /[\p{L}\p{N}]/u.test(value);
  return !Array.isArray(value) || value.length > 0;
}

/** Whether a condition compares with something: "none of []" is true for every point. */
function isCondition(condition: unknown): boolean {
  if (!isRecord(condition)) return false;
  const { key: _key, nested, has_id: hasId, match, range, values_count: valuesCount, ...rest } = condition;
  if (FILTER_KEYS.some((name) => name in condition)) return selectsPoints(condition);
  if (nested != null) return isRecord(nested) && selectsPoints(nested.filter);
  if (hasId != null) return listOf(hasId).length > 0;
  if (match != null) return hasValue(match) && Object.entries(match).every(([kind, v]) => v == null || comparesWith(kind, v));
  if (range != null) return hasValue(range);
  if (valuesCount != null) return hasValue(valuesCount);
  // Another kind of condition: is_empty, is_null, has_vector, geo_radius and so on.
  return Object.values(rest).some((v) => v != null);
}
