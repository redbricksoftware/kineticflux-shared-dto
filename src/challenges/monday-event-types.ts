import { asRecord } from '../shared/utils/objectAccess.js';

/** The name `create_webhook` uses. Deliveries never carry it, see `isMondayStatusChange`. */
export const MONDAY_STATUS_CHANGED = 'change_status_column_value';

/** monday reports a status change as `update_column_value` on a column of type `color`. */
export function isMondayStatusChange(payload: unknown): boolean {
  const event = asRecord(asRecord(payload)['event']);
  return event['type'] === 'update_column_value' && event['columnType'] === 'color';
}
