import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { NotificationTypeENUM } from '../../src/shared/enums/notificationType.enum.js';
import {
  NotificationDTO,
  NotificationListDTO,
  NotificationPreferencesDTO,
  UpdateNotificationPreferencesDTO,
} from '../../src/notification/notification.dto.js';
import { BillingEventDTO } from '../../src/notification/billingEvent.dto.js';

describe('NotificationDTO', () => {
  it('round-trips a well-formed notification', () => {
    const dto = plainToInstance(NotificationDTO, {
      notificationId: '018f1a2b-3c4d-7e5f-8b9c-0d1e2f3a4b5c',
      organizationId: '11111111-1111-1111-1111-111111111111',
      userId: '22222222-2222-2222-2222-222222222222',
      type: NotificationTypeENUM.CREDIT_THRESHOLD,
      title: 'Flux credits below 20%',
      body: 'Your organization has used 82% of its monthly Flux credit allotment.',
      data: { thresholdPercent: 80 },
      readAt: null,
      createdAt: '2026-05-09T12:00:00.000Z',
    });
    expect(dto).toBeInstanceOf(NotificationDTO);
    expect(dto.notificationId).toBe('018f1a2b-3c4d-7e5f-8b9c-0d1e2f3a4b5c');
    expect(dto.type).toBe(NotificationTypeENUM.CREDIT_THRESHOLD);
    expect(dto.data).toEqual({ thresholdPercent: 80 });
    expect(dto.readAt).toBeNull();
  });

  it('round-trips a read notification (readAt populated)', () => {
    const dto = plainToInstance(NotificationDTO, {
      notificationId: '018f1a2b-3c4d-7e5f-8b9c-0d1e2f3a4b5c',
      organizationId: '11111111-1111-1111-1111-111111111111',
      userId: '22222222-2222-2222-2222-222222222222',
      type: NotificationTypeENUM.CREDIT_CUTOFF,
      title: 'Flux credits exhausted',
      body: 'Runs are paused until the next billing period.',
      data: {},
      readAt: '2026-05-10T08:00:00.000Z',
      createdAt: '2026-05-09T12:00:00.000Z',
    });
    expect(dto.readAt).toBe('2026-05-10T08:00:00.000Z');
  });
});

describe('NotificationListDTO', () => {
  it('round-trips an items + nextCursor envelope', () => {
    const dto = plainToInstance(NotificationListDTO, {
      items: [
        {
          notificationId: '018f1a2b-3c4d-7e5f-8b9c-0d1e2f3a4b5c',
          organizationId: '11111111-1111-1111-1111-111111111111',
          userId: '22222222-2222-2222-2222-222222222222',
          type: NotificationTypeENUM.TIER_RATE_CHANGE,
          title: 'Rate change',
          body: 'Your tier rate changed.',
          data: {},
          readAt: null,
          createdAt: '2026-05-09T12:00:00.000Z',
        },
      ],
      nextCursor: 'opaque-cursor',
    });
    expect(dto.items).toHaveLength(1);
    expect(dto.nextCursor).toBe('opaque-cursor');
  });

  it('round-trips a terminal page (nextCursor null)', () => {
    const dto = plainToInstance(NotificationListDTO, { items: [], nextCursor: null });
    expect(dto.items).toEqual([]);
    expect(dto.nextCursor).toBeNull();
  });
});

describe('NotificationPreferencesDTO', () => {
  it('round-trips enabled flags and disabledTypes', () => {
    const dto = plainToInstance(NotificationPreferencesDTO, {
      emailEnabled: true,
      webhookEnabled: false,
      disabledTypes: [NotificationTypeENUM.CREDIT_OVERAGE],
    });
    expect(dto.emailEnabled).toBe(true);
    expect(dto.webhookEnabled).toBe(false);
    expect(dto.disabledTypes).toEqual([NotificationTypeENUM.CREDIT_OVERAGE]);
  });
});

describe('UpdateNotificationPreferencesDTO', () => {
  it('passes validation with all fields provided', async () => {
    const dto = plainToInstance(UpdateNotificationPreferencesDTO, {
      emailEnabled: false,
      webhookEnabled: true,
      disabledTypes: [NotificationTypeENUM.CREDIT_THRESHOLD, NotificationTypeENUM.TIER_RATE_CHANGE],
    });
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
  });

  it('passes validation with no fields provided (fully optional PATCH)', async () => {
    const dto = plainToInstance(UpdateNotificationPreferencesDTO, {});
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
  });

  it('rejects a non-boolean emailEnabled', async () => {
    const dto = plainToInstance(UpdateNotificationPreferencesDTO, { emailEnabled: 'yes' });
    const errors = await validate(dto);
    expect(errors.some((e) => e.property === 'emailEnabled')).toBe(true);
  });

  it('rejects a disabledTypes entry that is not a valid NotificationTypeENUM value', async () => {
    const dto = plainToInstance(UpdateNotificationPreferencesDTO, { disabledTypes: ['NOT_A_TYPE'] });
    const errors = await validate(dto);
    expect(errors.some((e) => e.property === 'disabledTypes')).toBe(true);
  });
});

describe('BillingEventDTO', () => {
  it('passes validation with only required fields', async () => {
    const dto = plainToInstance(BillingEventDTO, {
      organizationId: '11111111-1111-4111-8111-111111111111',
      type: NotificationTypeENUM.CREDIT_THRESHOLD,
      title: 'Flux credits below 20%',
      body: 'Your organization has used 82% of its monthly Flux credit allotment.',
    });
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
  });

  it('passes validation with all optional fields provided', async () => {
    const dto = plainToInstance(BillingEventDTO, {
      organizationId: '11111111-1111-4111-8111-111111111111',
      type: NotificationTypeENUM.CREDIT_OVERAGE,
      title: 'Overage incurred',
      body: 'Your organization exceeded its allotment.',
      data: { overageCredits: '42' },
      recipientUserIds: ['22222222-2222-4222-8222-222222222222'],
      emailRecipients: ['billing@example.com'],
    });
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
  });

  it('rejects a missing organizationId', async () => {
    const dto = plainToInstance(BillingEventDTO, {
      type: NotificationTypeENUM.CREDIT_THRESHOLD,
      title: 'x',
      body: 'y',
    });
    const errors = await validate(dto);
    expect(errors.some((e) => e.property === 'organizationId')).toBe(true);
  });

  it('rejects a malformed emailRecipients entry', async () => {
    const dto = plainToInstance(BillingEventDTO, {
      organizationId: '11111111-1111-4111-8111-111111111111',
      type: NotificationTypeENUM.CREDIT_THRESHOLD,
      title: 'x',
      body: 'y',
      emailRecipients: ['not-an-email'],
    });
    const errors = await validate(dto);
    expect(errors.some((e) => e.property === 'emailRecipients')).toBe(true);
  });

  it('rejects a data payload over the 64KB MaxJsonSize cap', async () => {
    const dto = plainToInstance(BillingEventDTO, {
      organizationId: '11111111-1111-4111-8111-111111111111',
      type: NotificationTypeENUM.CREDIT_THRESHOLD,
      title: 'x',
      body: 'y',
      data: { blob: 'a'.repeat(70 * 1024) },
    });
    const errors = await validate(dto);
    expect(errors.some((e) => e.property === 'data')).toBe(true);
  });

  // SVC-BUG-111: producer-minted eventId, preferred over the content hash by
  // svc's deriveBillingEventKey.
  it('passes validation with a well-formed eventId', async () => {
    const dto = plainToInstance(BillingEventDTO, {
      organizationId: '11111111-1111-4111-8111-111111111111',
      eventId: '33333333-3333-4333-8333-333333333333',
      type: NotificationTypeENUM.CREDIT_THRESHOLD,
      title: 'x',
      body: 'y',
    });
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
  });

  it('rejects a non-UUID eventId', async () => {
    const dto = plainToInstance(BillingEventDTO, {
      organizationId: '11111111-1111-4111-8111-111111111111',
      eventId: 'not-a-uuid',
      type: NotificationTypeENUM.CREDIT_THRESHOLD,
      title: 'x',
      body: 'y',
    });
    const errors = await validate(dto);
    expect(errors.some((e) => e.property === 'eventId')).toBe(true);
  });

  // SVC-BUG-113: oversized fields turned a fan-out into a 500 (title exceeded
  // the notifications.title varchar(255) column; unbounded recipient arrays
  // blew up the per-recipient claim + insert transaction).
  it('passes validation with a title at exactly the 255-char MaxLength boundary', async () => {
    const dto = plainToInstance(BillingEventDTO, {
      organizationId: '11111111-1111-4111-8111-111111111111',
      type: NotificationTypeENUM.CREDIT_THRESHOLD,
      title: 'x'.repeat(255),
      body: 'y',
    });
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
  });

  it('rejects a title over the 255-char MaxLength cap', async () => {
    const dto = plainToInstance(BillingEventDTO, {
      organizationId: '11111111-1111-4111-8111-111111111111',
      type: NotificationTypeENUM.CREDIT_THRESHOLD,
      title: 'x'.repeat(256),
      body: 'y',
    });
    const errors = await validate(dto);
    expect(errors.some((e) => e.property === 'title')).toBe(true);
  });

  it('passes validation with recipientUserIds at exactly the 100-entry ArrayMaxSize boundary', async () => {
    const dto = plainToInstance(BillingEventDTO, {
      organizationId: '11111111-1111-4111-8111-111111111111',
      type: NotificationTypeENUM.CREDIT_THRESHOLD,
      title: 'x',
      body: 'y',
      recipientUserIds: Array.from({ length: 100 }, (_, i) => `00000000-0000-4000-8000-${String(i).padStart(12, '0')}`),
    });
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
  });

  it('rejects recipientUserIds over the 100-entry ArrayMaxSize cap', async () => {
    const dto = plainToInstance(BillingEventDTO, {
      organizationId: '11111111-1111-4111-8111-111111111111',
      type: NotificationTypeENUM.CREDIT_THRESHOLD,
      title: 'x',
      body: 'y',
      recipientUserIds: Array.from({ length: 101 }, (_, i) => `00000000-0000-4000-8000-${String(i).padStart(12, '0')}`),
    });
    const errors = await validate(dto);
    expect(errors.some((e) => e.property === 'recipientUserIds')).toBe(true);
  });

  it('rejects emailRecipients over the 20-entry ArrayMaxSize cap', async () => {
    const dto = plainToInstance(BillingEventDTO, {
      organizationId: '11111111-1111-4111-8111-111111111111',
      type: NotificationTypeENUM.CREDIT_THRESHOLD,
      title: 'x',
      body: 'y',
      emailRecipients: Array.from({ length: 21 }, (_, i) => `user${i}@example.com`),
    });
    const errors = await validate(dto);
    expect(errors.some((e) => e.property === 'emailRecipients')).toBe(true);
  });

  // Negative control: proves the assertion style above actually fires on a
  // real rejection, not a mistargeted property/vacuous check — this deliberately
  // asserts a property name that is NOT what should be reported (organizationId
  // is valid here; the only bad field is emailRecipients), so if the earlier
  // `.some((e) => e.property === 'emailRecipients')` assertions were silently
  // vacuous (e.g. `errors` always empty due to a broken cap), this control
  // would incorrectly pass too — running it alongside confirms `errors` really
  // is non-empty and specifically attributable to the field under test.
  it('negative control: an over-cap emailRecipients array does NOT report organizationId as invalid', async () => {
    const dto = plainToInstance(BillingEventDTO, {
      organizationId: '11111111-1111-4111-8111-111111111111',
      type: NotificationTypeENUM.CREDIT_THRESHOLD,
      title: 'x',
      body: 'y',
      emailRecipients: Array.from({ length: 21 }, (_, i) => `user${i}@example.com`),
    });
    const errors = await validate(dto);
    expect(errors.length).toBeGreaterThan(0);
    expect(errors.some((e) => e.property === 'organizationId')).toBe(false);
    expect(errors.some((e) => e.property === 'emailRecipients')).toBe(true);
  });
});
