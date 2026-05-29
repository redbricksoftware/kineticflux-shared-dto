import { validateSync } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { CreateOrgDTO, UpdateOrgDTO, OrgRowDTO } from '../../src/token-svc/org.dto.js';

describe('Org DTOs', () => {
  it('CreateOrgDTO accepts a valid payload', () => {
    const dto = plainToInstance(CreateOrgDTO, {
      name: 'Acme',
      emailRecipients: ['ops@acme.com'],
    });
    expect(validateSync(dto)).toHaveLength(0);
  });

  it('CreateOrgDTO rejects an empty name', () => {
    const dto = plainToInstance(CreateOrgDTO, { name: '', emailRecipients: [] });
    const errs = validateSync(dto);
    expect(errs.length).toBeGreaterThan(0);
    expect(errs.some((e) => e.property === 'name')).toBe(true);
  });

  it('UpdateOrgDTO leaves all fields optional', () => {
    expect(validateSync(plainToInstance(UpdateOrgDTO, {}))).toHaveLength(0);
  });

  it('OrgRowDTO is shape-compatible with a server response', () => {
    const row: OrgRowDTO = {
      id: '11111111-2222-3333-4444-555555555555',
      name: 'Acme',
      emailRecipients: ['ops@acme.com'],
      currency: 'USD',
      isActive: true,
      billingExportDayOfMonth: 1,
      createdAt: '2026-05-09T00:00:00.000Z',
      updatedAt: '2026-05-09T00:00:00.000Z',
    };
    expect(row.id).toBe('11111111-2222-3333-4444-555555555555');
  });
});
