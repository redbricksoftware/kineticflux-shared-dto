import { readJsonTemplate } from '../../src/template-expressions/jsonTemplate.js';
import { parseTemplate } from '../../src/template-expressions/parser.js';

function read(template: string): ReturnType<typeof readJsonTemplate> {
  const parsed = parseTemplate(template);
  if (!parsed.ok) throw new Error(parsed.error.message);
  return readJsonTemplate(parsed.segments);
}

describe('readJsonTemplate', () => {
  it.each([
    '[INFO] {{a.x}}', '[{{a.x}}]({{a.y}})', '[a link]({{a.x}})', '![{{a.x}}]({{a.y}})',
    '[section]\nkey={{a.x}}', '[{{a.x}}]\nkey={{a.y}}', '[1]\nkey={{a.x}}',
    '[2026-12-22 10:00] {{a.x}}', '[2026-12-22]{{a.x}}', '[1] {{a.x}}', '[nullable {{a.x}}]', '[12:30 {{a.x}}]',
    '{{a.x}}', '{{a.x}} {"a": 1}', 'Order {{a.x}}', '"{{a.x}}"', '{ {{a.x}} }', '{name} {{a.x}}', '{% if {{a.x}} %}',
    '["a"] and {{a.x}}', '{"a": {{a.x}}} more', '{"a": {{a.x}}}\nmore', '{{a.x}}\n{"a": 1}', '',
  ])('takes %j as text', (template) => {
    const r = read(template);
    expect(r.kind).toBe('text');
    expect(r.error).toBeUndefined();
  });

  it.each([
    '{"n": {{a.x}}}', ' \n{"n": "{{a.x}}"}\n ', '[{{a.x}}]', '[ {{a.x}}, 1]', '[1, {{a.x}}]', '[-1.5e3,{{a.x}}]', '[null, {{a.x}}]',
    '{ {{a.x}} : 1}', '{"a": "}] {{a.x}}"}', '{"a": "\\"}", "b": {{a.x}}}', '{\n  "a": {{a.x}},\n  "b": [1]\n}', '{"n": 1{{a.x}}}', '[[{{a.x}}]]',
  ])('takes %j as correct JSON', (template) => {
    expect(read(template)).toMatchObject({ kind: 'json' });
    expect(read(template).error).toBeUndefined();
  });

  it.each(['{"a": 1, "b": {{a.x}}', '[1, {{a.x}}', '{"a": 1 "b": "{{a.x}}"}', '{"a": [{{a.x}}}', '{"a": "{{a.x}}}', '[1 {{a.x}}]', '{"a":1}\n{"b": {{a.x}}'])('finds the mistake in %j', (template) => {
    expect(['json', 'ndjson']).toContain(read(template).kind);
    expect(read(template).error).toEqual(expect.any(String));
  });

  it.each(['{"a":{{a.x}}}\n{"a":{{a.y}}}', '{"a":1}\r\n\r\n["{{a.x}}"]\r\n'])('takes %j as NDJSON', (template) => {
    expect(read(template)).toMatchObject({ kind: 'ndjson' });
    expect(read(template).error).toBeUndefined();
  });

  it('says which variables are between quotes', () => {
    expect(read('{"a": "x{{a.x}}y{{a.y}}", "b": {{a.z}}}').isQuoted).toEqual([false, true, false, true, false, false, false]);
  });

  // The backslash would otherwise hide the closing quote, or change the first character of the value.
  it('refuses a backslash directly before a variable, and keeps count of the quotes behind it (runner-200-03)', () => {
    const r = read('["C:\\{{a.x}}", {{a.y}}]');
    expect(r).toMatchObject({ kind: 'json', error: expect.stringContaining('backslash') });
    expect(r.isQuoted).toEqual([false, true, false, false, false]);
    expect(read('["C:\\\\{{a.x}}", {{a.y}}]').error).toBeUndefined();
  });

  it('is quick for a long template', () => {
    const started = process.cpuUsage();
    read(`[${'[1], "\\\\", '.repeat(50_000)}{{a.x}}]`);
    read(`${'{"a":1}\n'.repeat(50_000)}{"b":{{a.x}}}`);
    read(`["${'\\'.repeat(400_000)}{{a.x}}"]`);
    const { user, system } = process.cpuUsage(started);
    expect((user + system) / 1000).toBeLessThan(5_000);
  });
});
