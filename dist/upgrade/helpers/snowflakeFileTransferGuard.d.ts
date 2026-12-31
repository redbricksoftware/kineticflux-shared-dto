/**
 * Snowflake PUT and GET are CLIENT-side commands: snowflake-sdk opens files on
 * the machine it runs on (`FileTransferAgent`). On the runner that lets author
 * SQL read or write runner files, so every statement is checked here before it
 * reaches `conn.execute`. The SDK has no option to turn file transfer off
 * (checked against 3.5.0). (runner-178-01)
 */
type TransferKeyword = 'PUT' | 'GET';
/**
 * Return the file-transfer command `sql` contains, or null.
 *
 * Beyond the SDK's rule this also finds PUT/GET behind leading comments and as
 * a later statement of a multi-statement text. SDK 3.5.0 does not run a
 * transfer for those; refusing them keeps the runner safe if that changes.
 */
export declare function findFileTransferStatement(sql: string): TransferKeyword | null;
export {};
