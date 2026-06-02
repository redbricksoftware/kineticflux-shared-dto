// tests/auth/update-profile.dto.test.ts
// M17 — preferredLanguage max 5 chars, preferredTheme max 16 chars

import 'reflect-metadata';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { UpdateProfileDTO } from '../../src/auth/auth.dto.js';

describe('UpdateProfileDTO — preferredLanguage MaxLength(5) (M17)', () => {
  it('FAILS when preferredLanguage is 6 characters', async () => {
    const dto = plainToInstance(UpdateProfileDTO, { preferredLanguage: 'en-USX' });
    const errors = await validate(dto);
    const err = errors.find((e) => e.property === 'preferredLanguage');
    expect(err).toBeDefined();
    expect(Object.keys(err!.constraints ?? {})).toContain('maxLength');
  });

  it('PASSES when preferredLanguage is "en-US" (5 chars)', async () => {
    const dto = plainToInstance(UpdateProfileDTO, { preferredLanguage: 'en-US' });
    const errors = await validate(dto);
    expect(errors.filter((e) => e.property === 'preferredLanguage')).toHaveLength(0);
  });

  it('PASSES when preferredLanguage is "en" (2 chars)', async () => {
    const dto = plainToInstance(UpdateProfileDTO, { preferredLanguage: 'en' });
    const errors = await validate(dto);
    expect(errors.filter((e) => e.property === 'preferredLanguage')).toHaveLength(0);
  });
});

describe('UpdateProfileDTO — preferredTheme MaxLength(16) (M17)', () => {
  it('FAILS when preferredTheme is 17 characters', async () => {
    const dto = plainToInstance(UpdateProfileDTO, { preferredTheme: 'a'.repeat(17) });
    const errors = await validate(dto);
    const err = errors.find((e) => e.property === 'preferredTheme');
    expect(err).toBeDefined();
    expect(Object.keys(err!.constraints ?? {})).toContain('maxLength');
  });

  it('PASSES when preferredTheme is "dark" (4 chars)', async () => {
    const dto = plainToInstance(UpdateProfileDTO, { preferredTheme: 'dark' });
    const errors = await validate(dto);
    expect(errors.filter((e) => e.property === 'preferredTheme')).toHaveLength(0);
  });

  it('PASSES when preferredTheme is "light" (5 chars)', async () => {
    const dto = plainToInstance(UpdateProfileDTO, { preferredTheme: 'light' });
    const errors = await validate(dto);
    expect(errors.filter((e) => e.property === 'preferredTheme')).toHaveLength(0);
  });

  it('PASSES when preferredTheme is exactly 16 characters', async () => {
    const dto = plainToInstance(UpdateProfileDTO, { preferredTheme: 'a'.repeat(16) });
    const errors = await validate(dto);
    expect(errors.filter((e) => e.property === 'preferredTheme')).toHaveLength(0);
  });
});
