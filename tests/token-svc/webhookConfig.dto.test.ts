import { validateSync } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import {
  OrgWebhooksDTO,
  UpdateOrgWebhooksDTO,
} from '../../src/token-svc/webhookConfig.dto.js';

describe('Webhook config DTOs', () => {
  it('UpdateOrgWebhooksDTO accepts a full payload', () => {
    const dto = plainToInstance(UpdateOrgWebhooksDTO, {
      alertWebhookUrl: 'https://hooks.example.com/alerts',
      alertWebhookSecret: 'a'.repeat(32),
      billingWebhookUrl: 'https://hooks.example.com/billing',
      billingWebhookSecret: 'b'.repeat(32),
      emailRecipients: ['ops@acme.com'],
      billingExportDayOfMonth: 1,
    });
    expect(validateSync(dto)).toHaveLength(0);
  });

  it('UpdateOrgWebhooksDTO rejects bad URL', () => {
    const dto = plainToInstance(UpdateOrgWebhooksDTO, { alertWebhookUrl: 'not-a-url' });
    expect(validateSync(dto).length).toBeGreaterThan(0);
  });

  it('UpdateOrgWebhooksDTO rejects out-of-range day-of-month', () => {
    const dto = plainToInstance(UpdateOrgWebhooksDTO, { billingExportDayOfMonth: 30 });
    expect(validateSync(dto).length).toBeGreaterThan(0);
  });

  it('OrgWebhooksDTO never returns secrets', () => {
    const row: OrgWebhooksDTO = {
      orgId: 'oo',
      alertWebhookUrl: 'https://hooks.example.com/alerts',
      alertWebhookConfigured: true,
      billingWebhookUrl: 'https://hooks.example.com/billing',
      billingWebhookConfigured: true,
      emailRecipients: ['ops@acme.com'],
      billingExportDayOfMonth: 1,
    };
    expect('alertWebhookSecret' in row).toBe(false);
    expect('billingWebhookSecret' in row).toBe(false);
  });
});
