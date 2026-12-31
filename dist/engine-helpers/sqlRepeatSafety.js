/**
 * Words that write, or that run something else. `into` covers INSERT, MERGE,
 * SELECT INTO and INTO OUTFILE.
 */
const WRITING_WORDS = new RegExp(`\\b(?:${[
    ...['insert', 'update', 'delete', 'merge', 'replace\\s+into', 'into', 'upsert', 'create', 'alter', 'drop', 'truncate'],
    ...['grant', 'revoke', 'deny', 'call', 'exec', 'execute', 'copy', 'unload', 'export', 'analyze', 'begin', 'declare'],
    ...['nextval', 'setval', 'next\\s+value\\s+for', 'backup', 'restore', 'dbcc', 'kill', 'shutdown', 'reconfigure', 'writetext'],
    // SQL Server needs no ";" before the next statement.
    ...['updatetext', '(?:dis|en)able\\s+trigger', 'checkpoint', 'receive\\s+top', '(?:end|move)\\s+conversation', 'send\\s+on\\s+conversation'],
].join('|')})\\b`, 'i');
const words = (list) => list.trim().split(/\s+/);
/** What may stand before "(" in a query that only reads: keywords, types and built-in functions without side effects. */
const PURE_BEFORE_PAREN = new Set([
    ...words(`
    select from where and or not in exists any all some on using as over by then else when case like ilike rlike regexp
    between union except intersect minus join lateral distinct filter within group partition having limit offset top
    values table with recursive materialized interval cube rollup sets is qualify window tablesample unnest flatten
    pivot unpivot row array struct map object order
    varchar nvarchar char nchar character varying numeric decimal number float time timestamp timestamptz datetime2 datetimeoffset
    binary varbinary vector`),
    ...words(`
    count sum avg min max median mode stddev stddev_pop stddev_samp variance var_pop var_samp stdev var corr covar_pop covar_samp
    count_if countif sum_if any_value approx_count_distinct approx_quantiles percentile_cont percentile_disc
    array_agg string_agg listagg group_concat json_agg jsonb_agg json_object_agg jsonb_object_agg object_agg
    json_arrayagg json_objectagg bool_and bool_or every bit_and bit_or logical_and logical_or grouping
    row_number rank dense_rank ntile lag lead first_value last_value nth_value percent_rank cume_dist
    coalesce nullif ifnull isnull nvl nvl2 iif if decode greatest least cast try_cast safe_cast convert try_convert
    abs ceil ceiling floor round trunc mod power pow sqrt exp ln log log10 log2 sign sin cos tan asin acos atan atan2 pi
    degrees radians div width_bucket div0
    length len char_length character_length octet_length datalength upper lower initcap trim ltrim rtrim btrim lpad rpad
    left right substring substr position strpos charindex instr locate replace translate reverse repeat replicate space
    concat concat_ws split split_part starts_with startswith endswith contains format to_char to_varchar to_date to_timestamp
    to_number to_json to_jsonb to_variant ascii chr md5 sha1 sha2 sha256 sha512 hex unhex encode quote_literal
    regexp_replace regexp_matches regexp_match regexp_substr regexp_like regexp_extract regexp_extract_all regexp_contains
    regexp_instr regexp_count regexp_split_to_array regexp_split_to_table string_to_array array_to_string stuff string_split
    now current_timestamp current_date current_time localtime localtimestamp getdate getutcdate sysdate sysdatetime
    sysutcdatetime curdate curtime utc_timestamp date datetime year quarter month week day hour minute second dayofweek
    dayofmonth dayofyear weekday extract date_part date_trunc datepart datename datediff date_diff dateadd date_add date_sub
    timestampdiff timestampadd timestamp_diff timestamp_add timestamp_sub timestamp_trunc datetime_diff datetime_add
    datetime_sub datetime_trunc add_months months_between last_day eomonth date_format str_to_date parse_date
    parse_timestamp parse_datetime format_date format_timestamp format_datetime from_unixtime unix_timestamp unix_seconds
    unix_millis unix_micros timestamp_seconds timestamp_millis timestamp_micros make_date make_timestamp make_interval age
    generate_series generate_date_array generate_timestamp_array generate_array
    json_extract json_extract_scalar json_extract_path json_extract_path_text jsonb_extract_path jsonb_extract_path_text
    json_value json_query json_unquote json_object json_array json_build_object jsonb_build_object json_build_array
    jsonb_build_array json_array_elements jsonb_array_elements json_array_elements_text jsonb_array_elements_text json_each
    jsonb_each json_each_text jsonb_each_text json_array_length jsonb_array_length json_typeof jsonb_typeof
    jsonb_path_query jsonb_path_exists jsonb_strip_nulls json_contains json_length json_keys json_table openjson isjson
    parse_json try_parse_json get_path get_json_object to_json_string row_to_json
    array_length cardinality array_size array_contains array_position array_cat array_append array_concat array_to_json
    explode posexplode size collect_list collect_set
    uuid gen_random_uuid uuid_generate_v4 newid rand random generate_uuid hash version database current_database
    current_schema schema current_user session_user user object_id col_length`),
]);
/**
 * Take out what cannot hold code, but only where every SQL dialect agrees on it.
 * Dialects differ on backslashes, "#", dollar quotes, nested comments and [names],
 * so with any of these the text stays as it is and all of it is searched.
 */
function withoutTextAndComments(sql) {
    // The comment must hold no quote. If "-- " is itself inside a string, the end of
    // that string is on a later line, and what is removed is only text.
    let code = sql.replace(/--[ \t][^\n\r]*/g, (comment) => (/['"`\]$]|\*\//.test(comment) ? comment : ' '));
    if (/--|#/.test(code))
        return code;
    code = code.replace(/\/\*(?![!+])(?:(?!\/\*|\*\/)[^'"`$])*\*\//g, ' ');
    if (/\/\*|\\|\$\w*\$|'''|"""|\[[^\][]*['"`]/.test(code))
        return code;
    const bare = code.replace(/'(?:[^']|'')*'|"(?:[^"]|"")*"|`[^`]*`/g, ' x ');
    return /['"`]/.test(bare) ? code : bare;
}
/**
 * The answer for a SQL step. Read-only is one single statement that starts like a
 * query, holds no word that writes, and calls only functions known to have no side
 * effects. Everything else counts as a write: that may cost a retry, never a
 * duplicate.
 */
export function repeatSafetyOfSql(sql) {
    if (typeof sql !== 'string')
        return 'unsafe';
    const code = withoutTextAndComments(sql).trim().replace(/;\s*$/, '');
    if (!/^[(\s]*(select|with|show|describe|desc|explain|values|table)\b/i.test(code))
        return 'unsafe';
    if (code.includes(';') || WRITING_WORDS.test(code))
        return 'unsafe';
    for (const name of namesBeforeParen(code)) {
        if (!PURE_BEFORE_PAREN.has(name.toLowerCase().replace(/^safe\./, '')))
            return 'unsafe';
    }
    return 'read-only';
}
/** How a statement starts that is applied as a whole or not at all. Not among them: DO, CALL, EXEC, BEGIN, or the name of a procedure. */
const ONE_PIECE = /^[(\s]*(?:select|with|insert|update|delete|merge|replace|create|alter|drop|truncate|grant|revoke|comment)\b/i;
const CHANGES_STRUCTURE = /^\s*(?:create|alter|drop|truncate|grant|revoke|comment)\b/i;
/** They run something that can commit by itself, or leave a part of the work (CONCURRENTLY). */
const MAY_COMMIT = /\b(?:call|exec|execute|do(?!\s+(?:nothing|update)\b)|begin|declare|transaction|commit|nocount|concurrently)\b|->>/i;
const ANOTHER_STATEMENT = /\b(?:select|insert|update|delete|merge|create|alter|drop|truncate|grant|revoke)\b/i;
/** Before "(" in a statement that writes. */
const HARMLESS_BEFORE_PAREN = new Set(words(`
  into conflict set insert update delete returning output nextval currval lastval last_insert_id scope_identity
  jsonb_set json_set json_insert json_replace to_tsvector to_tsquery hashbytes crypt gen_salt`));
/**
 * Can the database have applied a part of `sql`, although it refused it? Only one statement
 * that calls nothing unknown is applied as a whole or not at all: procedures and scripts can
 * commit on the way, and a function can call out. Any doubt counts as yes (runner-235-01).
 */
export function mayApplyInPart(sql) {
    const code = withoutTextAndComments(sql).trim().replace(/;\s*$/, '');
    if (!ONE_PIECE.test(code) || code.includes(';') || MAY_COMMIT.test(code))
        return true;
    if (CHANGES_STRUCTURE.test(code)) {
        // SQL Server needs no ";" between statements. MySQL drops the tables before a missing one.
        return ANOTHER_STATEMENT.test(code.replace(/^\s*\w+/, '')) || /^\s*drop\b[^]*,/i.test(code);
    }
    // A quoted name with a schema is " x . x " by now.
    const calls = code.replace(/::/g, ' ').replace(/\b(into)\s+[^\s(.]+(?:\s*\.\s*[^\s(.]+){0,3}\s*\(/gi, '$1 (');
    for (const name of namesBeforeParen(calls)) {
        const lower = name.toLowerCase();
        if (!PURE_BEFORE_PAREN.has(lower) && !HARMLESS_BEFORE_PAREN.has(lower))
            return true;
    }
    return false;
}
/** Does `sql` change one row at most, so that no engine can leave a part of it? */
export function changesOneRow(sql) {
    const code = withoutTextAndComments(sql);
    if (/^[(\s]*select\b/i.test(code))
        return !/\binto\b/i.test(code);
    return /^\s*insert\b/i.test(code) && !/\bselect\b|\)\s*,\s*\(/i.test(code);
}
/** Each name that a "(" follows. White space and comments of any dialect may stand between them. */
function* namesBeforeParen(sql) {
    // For each position, whether only those come before the next "(". From the end,
    // so that every character is read once (runner-188-05).
    const leadsToParen = new Uint8Array(sql.length + 2);
    /** The same for the end of any later comment, as they may be nested or not. */
    const commentLeadsToParen = new Uint8Array(sql.length + 3);
    let newline = sql.length;
    for (let i = sql.length - 1; i >= 0; i--) {
        const char = sql[i];
        const two = sql.slice(i, i + 2);
        if (char === '\n')
            newline = i;
        commentLeadsToParen[i] = commentLeadsToParen[i + 1] | (two === '*/' ? leadsToParen[i + 2] : 0);
        if (char === '(')
            leadsToParen[i] = 1;
        else if (/\s/.test(char))
            leadsToParen[i] = leadsToParen[i + 1];
        else if (char === '#' || two === '--')
            leadsToParen[i] = leadsToParen[newline + 1];
        else if (two === '/*')
            leadsToParen[i] = commentLeadsToParen[i + 2];
    }
    for (const { 0: name, index } of sql.matchAll(/[^\s(),=<>+*/%|&!~^-]+/g)) {
        // A "#" may belong to the name or start a comment.
        for (let end = 1; end <= name.length; end++) {
            if ((end === name.length || name[end] === '#') && leadsToParen[index + end])
                yield name.slice(0, end);
        }
    }
}
