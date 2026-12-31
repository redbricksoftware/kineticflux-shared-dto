/**
 * Snowflake PUT and GET are CLIENT-side commands: snowflake-sdk opens files on
 * the machine it runs on (`FileTransferAgent`). On the runner that lets author
 * SQL read or write runner files, so every statement is checked here before it
 * reaches `conn.execute`. The SDK has no option to turn file transfer off
 * (checked against 3.5.0). (runner-178-01)
 */
/**
 * The SDK's own rule (`Util.isPutCommand` / `isGetCommand`): the first three
 * characters after `trim()`, any case, of the whole text. This is the only
 * thing that starts a transfer in the SDK, so it is mirrored exactly, without
 * a word boundary.
 */
function sdkTransferKeyword(sql) {
    const head = sql.trim().substring(0, 3).toUpperCase();
    return head === 'PUT' || head === 'GET' ? head : null;
}
/** Index just past `terminator`, or the end of the text when it never closes. */
function skipPast(sql, terminator, from) {
    const end = sql.indexOf(terminator, from);
    return end === -1 ? sql.length : end + terminator.length;
}
/** Index just past the closing quote. A doubled quote reopens on the next pass. */
function skipSingleQuoted(sql, from) {
    let i = from;
    while (i < sql.length && sql[i] !== "'")
        i += sql[i] === '\\' ? 2 : 1;
    return i + 1;
}
/** PUT/GET as a whole word. `get := 1` (a scripting variable) is not a command. */
const STATEMENT_KEYWORD = /(PUT|GET)(?![\w$])(?!\s*:=)/iy;
/**
 * Return the file-transfer command `sql` contains, or null.
 *
 * Beyond the SDK's rule this also finds PUT/GET behind leading comments and as
 * a later statement of a multi-statement text. SDK 3.5.0 does not run a
 * transfer for those; refusing them keeps the runner safe if that changes.
 */
export function findFileTransferStatement(sql) {
    const direct = sdkTransferKeyword(sql);
    if (direct)
        return direct;
    let atStatementStart = true;
    let i = 0;
    while (i < sql.length) {
        const ch = sql.charAt(i);
        const pair = sql.substring(i, i + 2);
        if (pair === '--' || pair === '//') {
            i = skipPast(sql, '\n', i + 2);
        }
        else if (pair === '/*') {
            i = skipPast(sql, '*/', i + 2);
        }
        else if (/\s/.test(ch)) {
            i++;
        }
        else if (ch === ';') {
            atStatementStart = true;
            i++;
        }
        else {
            if (atStatementStart) {
                STATEMENT_KEYWORD.lastIndex = i;
                const match = STATEMENT_KEYWORD.exec(sql);
                if (match)
                    return match[0].toUpperCase();
                atStatementStart = false;
            }
            if (ch === "'")
                i = skipSingleQuoted(sql, i + 1);
            else if (ch === '"')
                i = skipPast(sql, '"', i + 1);
            else if (pair === '$$')
                i = skipPast(sql, '$$', i + 2);
            else
                i++;
        }
    }
    return null;
}
