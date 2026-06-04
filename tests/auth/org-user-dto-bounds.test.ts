/**
 * Length-bound validation for org / user DTOs.
 *
 * Covers:
 *   - UpdateOrganizationDTO.flowFailureContacts @MaxLength(254,{each})  (shared-dto-10)
 *   - CreateOrganizationDTO.name / UpdateOrganizationDTO.name @MaxLength(255)  (shared-dto-18)
 *   - CreateUserDTO.name / UpdateUserDTO.name @MaxLength(255)  (shared-dto-18)
 *   - UpdateProfileDTO.name @MaxLength(255)  (shared-dto-18)
 *
 * Audit ref: shared-dto-10 / shared-dto-18 (2026-06-04 review).
 */
import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import {
  CreateOrganizationDTO,
  UpdateOrganizationDTO,
} from '../../src/auth/organization.dto.js';
import { CreateUserDTO, UpdateUserDTO } from '../../src/auth/adminUser.dto.js';
import { UpdateProfileDTO } from '../../src/auth/auth.dto.js';

async function propErrors(instance: object, prop: string): Promise<number> {
  const errs = await validate(instance);
  const e = errs.find((x) => x.property === prop);
  return Object.keys(e?.constraints ?? {}).length;
}

describe('UpdateOrganizationDTO.flowFailureContacts — per-item @MaxLength(254)', () => {
  it('rejects an array element longer than 254 chars (shared-dto-10)', async () => {
    // syntactically an email but the local part is 255+ chars
    const longEmail = 'a'.repeat(250) + '@b.com';
    const inst = plainToInstance(UpdateOrganizationDTO, {
      flowFailureContacts: [longEmail],
    });
    expect(await propErrors(inst, 'flowFailureContacts')).toBeGreaterThan(0);
  });

  it('accepts an array of valid RFC-length addresses', async () => {
    const inst = plainToInstance(UpdateOrganizationDTO, {
      flowFailureContacts: ['oncall@acme.com', 'eng-manager@acme.com'],
    });
    expect(await propErrors(inst, 'flowFailureContacts')).toBe(0);
  });
});

describe('Organization name — @MaxLength(255) (shared-dto-18)', () => {
  it('rejects a 256-char CreateOrganizationDTO.name', async () => {
    const inst = plainToInstance(CreateOrganizationDTO, { name: 'a'.repeat(256) });
    expect(await propErrors(inst, 'name')).toBeGreaterThan(0);
  });

  it('accepts a 255-char CreateOrganizationDTO.name', async () => {
    const inst = plainToInstance(CreateOrganizationDTO, { name: 'a'.repeat(255) });
    expect(await propErrors(inst, 'name')).toBe(0);
  });

  it('rejects a 256-char UpdateOrganizationDTO.name', async () => {
    const inst = plainToInstance(UpdateOrganizationDTO, { name: 'a'.repeat(256) });
    expect(await propErrors(inst, 'name')).toBeGreaterThan(0);
  });
});

describe('User name — @MaxLength(255) (shared-dto-18)', () => {
  it('rejects a 256-char CreateUserDTO.name', async () => {
    const inst = plainToInstance(CreateUserDTO, {
      emailOrUserName: 'jane@acme.com',
      name: 'a'.repeat(256),
      temporaryPassword: 'temp-correct-horse-staple',
    });
    expect(await propErrors(inst, 'name')).toBeGreaterThan(0);
  });

  it('accepts a 255-char CreateUserDTO.name', async () => {
    const inst = plainToInstance(CreateUserDTO, {
      emailOrUserName: 'jane@acme.com',
      name: 'a'.repeat(255),
      temporaryPassword: 'temp-correct-horse-staple',
    });
    expect(await propErrors(inst, 'name')).toBe(0);
  });

  it('rejects a 256-char UpdateUserDTO.name', async () => {
    const inst = plainToInstance(UpdateUserDTO, { name: 'a'.repeat(256) });
    expect(await propErrors(inst, 'name')).toBeGreaterThan(0);
  });

  it('rejects a 256-char UpdateProfileDTO.name', async () => {
    const inst = plainToInstance(UpdateProfileDTO, { name: 'a'.repeat(256) });
    expect(await propErrors(inst, 'name')).toBeGreaterThan(0);
  });
});
