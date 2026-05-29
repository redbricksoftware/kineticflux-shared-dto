import 'reflect-metadata';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { UpdateOrganizationDTO } from '../../src/auth/organization.dto.js';

async function violations(payload: unknown) {
  const dto = plainToInstance(UpdateOrganizationDTO, payload);
  const errs = await validate(dto as object, { whitelist: true });
  return errs.map((e) => ({ property: e.property, constraints: e.constraints }));
}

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
