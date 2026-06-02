import 'reflect-metadata';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { CreateOrganizationDTO, UpdateOrganizationDTO } from '../../src/auth/organization.dto.js';

async function violations(payload: unknown) {
  const dto = plainToInstance(UpdateOrganizationDTO, payload);
  const errs = await validate(dto as object, { whitelist: true });
  return errs.map((e) => ({ property: e.property, constraints: e.constraints }));
}

describe('slug @MinLength(2)', () => {
  async function createViolations(payload: unknown) {
    const dto = plainToInstance(CreateOrganizationDTO, payload);
    const errs = await validate(dto as object, { whitelist: true });
    return errs.map((e) => ({ property: e.property, constraints: e.constraints }));
  }

  async function updateViolations(payload: unknown) {
    const dto = plainToInstance(UpdateOrganizationDTO, payload);
    const errs = await validate(dto as object, { whitelist: true });
    return errs.map((e) => ({ property: e.property, constraints: e.constraints }));
  }

  it('rejects a 1-char slug on CreateOrganizationDTO', async () => {
    const v = await createViolations({ name: 'Test Org', slug: 'a' });
    expect(v.some((e) => e.property === 'slug')).toBe(true);
  });

  it('accepts a 2-char slug on CreateOrganizationDTO', async () => {
    const v = await createViolations({ name: 'Test Org', slug: 'ab' });
    expect(v.filter((e) => e.property === 'slug')).toHaveLength(0);
  });

  it('rejects a 1-char slug on UpdateOrganizationDTO', async () => {
    const v = await updateViolations({ slug: 'x' });
    expect(v.some((e) => e.property === 'slug')).toBe(true);
  });

  it('accepts a 2-char slug on UpdateOrganizationDTO', async () => {
    const v = await updateViolations({ slug: 'ab' });
    expect(v.filter((e) => e.property === 'slug')).toHaveLength(0);
  });
});

describe('UpdateOrganizationDTO.flowFailureContacts', () => {
  it('accepts an empty array', async () => {
    expect(await violations({ flowFailureContacts: [] })).toEqual([]);
  });

  it('accepts a list of valid emails', async () => {
    expect(
      await violations({
        flowFailureContacts: ['oncall@acme.com', 'eng-manager@acme.com'],
      }),
    ).toEqual([]);
  });

  it('accepts undefined (field is optional)', async () => {
    expect(await violations({})).toEqual([]);
  });

  it('rejects an array containing an invalid email', async () => {
    const v = await violations({
      flowFailureContacts: ['valid@acme.com', 'not-an-email'],
    });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('flowFailureContacts');
  });

  it('rejects an array of 21 emails (above @ArrayMaxSize(20))', async () => {
    const emails = Array.from({ length: 21 }, (_, i) => `u${i}@acme.com`);
    const v = await violations({ flowFailureContacts: emails });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('flowFailureContacts');
  });
});
