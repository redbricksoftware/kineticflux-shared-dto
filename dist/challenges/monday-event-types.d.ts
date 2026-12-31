/** The name `create_webhook` uses. Deliveries never carry it, see `isMondayStatusChange`. */
export declare const MONDAY_STATUS_CHANGED = "change_status_column_value";
/** monday reports a status change as `update_column_value` on a column of type `color`. */
export declare function isMondayStatusChange(payload: unknown): boolean;
