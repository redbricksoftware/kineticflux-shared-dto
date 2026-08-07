/**
 * PatchTemplateDTO length caps (roulette F2): PATCH must enforce the SAME
 * @MaxLength ceilings the Create/Update DTOs do, so a PATCH can't bypass the
 * cap and write an oversized value straight to the unbounded `text` columns
 * (description 2000, aiSummary 2000, aiUsageNotes 4000). The `null`-clear and
 * absence-leaves-alone semantics (@ValidateIf((_, v) => v !== null) + @IsOptional)
 * must stay intact.
 */
import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { PatchTemplateDTO } from '../../src/templates/template.entity.js';

async function propsOf(payload: Record<string, unknown>): Promise<string[]> {
  const errs = await validate(plainToInstance(PatchTemplateDTO, payload));
  return errs.map((e) => e.property);
}

describe('PatchTemplateDTO length caps (roulette F2)', () => {
  it.each([
    ['description', 2000],
    ['aiSummary', 2000],
    ['aiUsageNotes', 4000],
  ])('rejects %s over %d chars', async (field, cap) => {
    expect(await propsOf({ [field]: 'x'.repeat(cap + 1) })).toContain(field);
  });

  it.each([
    ['description', 2000],
    ['aiSummary', 2000],
    ['aiUsageNotes', 4000],
  ])('accepts %s exactly at %d chars', async (field, cap) => {
    expect(await propsOf({ [field]: 'x'.repeat(cap) })).not.toContain(field);
  });

  it.each(['description', 'aiSummary', 'aiUsageNotes'])('accepts null %s (clear semantics preserved)', async (field) => {
    expect(await propsOf({ [field]: null })).not.toContain(field);
  });

  it('accepts an empty patch (every field absent)', async () => {
    expect(await validate(plainToInstance(PatchTemplateDTO, {}))).toHaveLength(0);
  });
});
