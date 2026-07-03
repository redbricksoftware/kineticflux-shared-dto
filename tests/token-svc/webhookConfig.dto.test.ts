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

  // DTO-SEC-002/DTO-SEC-007: alert/billing webhook targets are org-admin
  // controlled outbound URLs — token-svc POSTs signed payloads to them, so an
  // internal/private target is an SSRF-into-the-VPC vector. Every other
  // admin-supplied outbound URL in this package already rejects these.
  describe('SSRF guard on alertWebhookUrl / billingWebhookUrl', () => {
    it.each(['https://10.0.0.1/hook', 'https://169.254.169.254/hook', 'https://127.0.0.1/hook', 'https://localhost/hook'])(
      'rejects alertWebhookUrl pointing at %s',
      (url) => {
        const dto = plainToInstance(UpdateOrgWebhooksDTO, { alertWebhookUrl: url });
        expect(validateSync(dto).length).toBeGreaterThan(0);
      },
    );

    it.each(['https://10.0.0.1/hook', 'https://169.254.169.254/hook', 'https://127.0.0.1/hook', 'https://localhost/hook'])(
      'rejects billingWebhookUrl pointing at %s',
      (url) => {
        const dto = plainToInstance(UpdateOrgWebhooksDTO, { billingWebhookUrl: url });
        expect(validateSync(dto).length).toBeGreaterThan(0);
      },
    );

    it('accepts a public alertWebhookUrl', () => {
      const dto = plainToInstance(UpdateOrgWebhooksDTO, { alertWebhookUrl: 'https://hooks.example.com/alerts' });
      expect(validateSync(dto).filter((e) => e.property === 'alertWebhookUrl')).toHaveLength(0);
    });

    it('accepts a public billingWebhookUrl', () => {
      const dto = plainToInstance(UpdateOrgWebhooksDTO, { billingWebhookUrl: 'https://hooks.example.com/billing' });
      expect(validateSync(dto).filter((e) => e.property === 'billingWebhookUrl')).toHaveLength(0);
    });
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
