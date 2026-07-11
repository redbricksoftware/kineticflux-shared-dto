import 'reflect-metadata';
import * as NotificationIndex from '../../src/notification/index.js';

describe('notification barrel (src/notification/index.ts)', () => {
  it('re-exports the entity and every notification DTO class', () => {
    expect(NotificationIndex.Notification).toBeDefined();
    expect(NotificationIndex.NotificationDTO).toBeDefined();
    expect(NotificationIndex.NotificationListDTO).toBeDefined();
    expect(NotificationIndex.NotificationPreferencesDTO).toBeDefined();
    expect(NotificationIndex.UpdateNotificationPreferencesDTO).toBeDefined();
    expect(NotificationIndex.BillingEventDTO).toBeDefined();
  });
});
