import { parseTemplate } from '../../src/template-expressions/parser.js';
import { formatPathSteps, type RefSegment, type LiteralSegment, type FilterCall } from '../../src/template-expressions/grammar.js';

function lit(text: string, offset: number): LiteralSegment {
  return { kind: 'literal', text, offset };
}

// FilterCall is a discriminated union (default | date); narrow on `.name`
// before reading `.arg`, which only exists on the 'default' arm.
function expectDefaultFilter(f: FilterCall): { readonly name: 'default'; readonly arg: string } {
  expect(f.name).toBe('default');
  if (f.name !== 'default') throw new Error(`expected a 'default' filter, got '${f.name}'`);
  return f;
}

describe('parseTemplate — empty and plain literals', () => {
  it('returns empty segments for empty string', () => {
    const r = parseTemplate('');
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.segments).toEqual([]);
  });

  it('returns a single literal for a string with no refs', () => {
    const r = parseTemplate('hello world');
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.segments).toEqual([lit('hello world', 0)]);
  });
});

describe('parseTemplate — basic ref expressions', () => {
  it('parses a bare identifier ref', () => {
    const r = parseTemplate('{{webhook_in}}');
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.segments).toHaveLength(1);
    const seg = r.segments[0] as RefSegment;
    expect(seg.kind).toBe('ref');
    expect(seg.nodeId).toBe('webhook_in');
    expect(seg.path).toEqual([]);
    expect(seg.filters).toEqual([]);
    expect(seg.offset).toBe(0);
    expect(seg.raw).toBe('{{webhook_in}}');
  });

  it('parses a ref with a dotted path', () => {
    const r = parseTemplate('{{slack_trigger.user.name}}');
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    const seg = r.segments[0] as RefSegment;
    expect(seg.nodeId).toBe('slack_trigger');
    expect(seg.path).toEqual([
      { kind: 'prop', name: 'user' },
      { kind: 'prop', name: 'name' },
    ]);
    expect(seg.raw).toBe('{{slack_trigger.user.name}}');
  });

  it('parses a ref with a bracket index', () => {
    const r = parseTemplate('{{webhook_in.items[0].id}}');
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    const seg = r.segments[0] as RefSegment;
    expect(seg.nodeId).toBe('webhook_in');
    expect(seg.path).toEqual([
      { kind: 'prop', name: 'items' },
      { kind: 'index', index: 0 },
      { kind: 'prop', name: 'id' },
    ]);
  });

  it('parses a ref with a single-quoted default filter', () => {
    const r = parseTemplate("{{webhook_in.maybeMissing | default('Anonymous')}}");
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    const seg = r.segments[0] as RefSegment;
    expect(seg.filters).toEqual([{ name: 'default', arg: 'Anonymous' }]);
  });

  it('parses a ref with a double-quoted default filter', () => {
    const r = parseTemplate('{{webhook_in.user.email | default("noreply@example.com")}}');
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    const seg = r.segments[0] as RefSegment;
    expect(seg.filters).toEqual([{ name: 'default', arg: 'noreply@example.com' }]);
  });
});

describe('parseTemplate — mixed literal and ref', () => {
  it('parses a greeting template with embedded ref and trailing literal', () => {
    const input = "Hi {{slack_trigger.user.name | default('there')}}, you got \"{{slack_trigger.text}}\"";
    const r = parseTemplate(input);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.segments).toHaveLength(5);
    expect(r.segments[0]).toEqual(lit('Hi ', 0));
    const ref1 = r.segments[1] as RefSegment;
    expect(ref1.kind).toBe('ref');
    expect(ref1.nodeId).toBe('slack_trigger');
    expect(expectDefaultFilter(ref1.filters[0]).arg).toBe('there');
    expect(r.segments[2]).toEqual(lit(', you got "', ref1.offset + ref1.raw.length));
    const ref2 = r.segments[3] as RefSegment;
    expect(ref2.kind).toBe('ref');
    expect(ref2.nodeId).toBe('slack_trigger');
    expect(ref2.path).toEqual([{ kind: 'prop', name: 'text' }]);
    expect(r.segments[4]).toEqual(lit('"', ref2.offset + ref2.raw.length));
  });

  it('parses multiple refs in one string', () => {
    const r = parseTemplate('{{a.x}} and {{b.y}}');
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.segments).toHaveLength(3);
    expect((r.segments[0] as RefSegment).nodeId).toBe('a');
    expect(r.segments[1]).toEqual(lit(' and ', 7));
    expect((r.segments[2] as RefSegment).nodeId).toBe('b');
  });

  it('parses JSON with embedded refs', () => {
    const input = '{ "name": "{{slack_trigger.user.name}}", "count": 5 }';
    const r = parseTemplate(input);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    const ref = r.segments.find(s => s.kind === 'ref') as RefSegment;
    expect(ref.nodeId).toBe('slack_trigger');
    expect(ref.path).toEqual([{ kind: 'prop', name: 'user' }, { kind: 'prop', name: 'name' }]);
  });
});

describe('parseTemplate — whitespace tolerance', () => {
  it('allows spaces around the path inside {{ }}', () => {
    const r = parseTemplate('{{  webhook_in.foo  }}');
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    const seg = r.segments[0] as RefSegment;
    expect(seg.nodeId).toBe('webhook_in');
    expect(seg.raw).toBe('{{  webhook_in.foo  }}');
  });

  it('allows spaces around | in a filter', () => {
    const r = parseTemplate("{{x.y  |  default('z')}}");
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    const seg = r.segments[0] as RefSegment;
    expect(expectDefaultFilter(seg.filters[0]).arg).toBe('z');
  });

  it('allows spaces inside filter parens', () => {
    const r = parseTemplate("{{x | default(  'z'  )}}");
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    const seg = r.segments[0] as RefSegment;
    expect(expectDefaultFilter(seg.filters[0]).arg).toBe('z');
  });
});

describe('parseTemplate — escape sequences in filter args', () => {
  it('handles backslash-escaped single quote in single-quoted string', () => {
    const r = parseTemplate("{{x | default('it\\'s')}}");
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    const seg = r.segments[0] as RefSegment;
    expect(expectDefaultFilter(seg.filters[0]).arg).toBe("it's");
  });

  it('handles backslash-escaped double quote in double-quoted string', () => {
    const r = parseTemplate('{{x | default("say \\"hi\\"")}}');
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    const seg = r.segments[0] as RefSegment;
    expect(expectDefaultFilter(seg.filters[0]).arg).toBe('say "hi"');
  });

  it('interprets a backslash-n escape as a real newline', () => {
    const r = parseTemplate("{{x | default('a\\nb')}}");
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    const seg = r.segments[0] as RefSegment;
    expect(expectDefaultFilter(seg.filters[0]).arg).toBe('a\nb');
  });
});

describe('parseTemplate — offset tracking', () => {
  it('tracks offset of a ref in the middle of a string', () => {
    const input = 'before {{foo.bar}} after';
    const r = parseTemplate(input);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.segments[0]).toEqual(lit('before ', 0));
    const ref = r.segments[1] as RefSegment;
    expect(ref.offset).toBe(7);
    expect(r.segments[2]).toEqual(lit(' after', 7 + ref.raw.length));
  });

  it('tracks raw field containing the full {{...}} text', () => {
    const r = parseTemplate("{{foo.bar | default('x')}}");
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    const seg = r.segments[0] as RefSegment;
    expect(seg.raw).toBe("{{foo.bar | default('x')}}");
  });
});

describe('parseTemplate — $-prefixed node IDs', () => {
  it('parses {{$loop.item}} as nodeId=$loop, path=[item]', () => {
    const r = parseTemplate('{{$loop.item}}');
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.segments).toHaveLength(1);
    const seg = r.segments[0] as RefSegment;
    expect(seg.kind).toBe('ref');
    expect(seg.nodeId).toBe('$loop');
    expect(seg.path).toEqual([{ kind: 'prop', name: 'item' }]);
    expect(seg.raw).toBe('{{$loop.item}}');
  });

  it('parses {{$loop.parent.item.name}} with nested path steps', () => {
    const r = parseTemplate('{{$loop.parent.item.name}}');
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    const seg = r.segments[0] as RefSegment;
    expect(seg.nodeId).toBe('$loop');
    expect(seg.path).toEqual([
      { kind: 'prop', name: 'parent' },
      { kind: 'prop', name: 'item' },
      { kind: 'prop', name: 'name' },
    ]);
  });

  it("parses {{$loop.index | default('0')}} with default filter", () => {
    const r = parseTemplate("{{$loop.index | default('0')}}");
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    const seg = r.segments[0] as RefSegment;
    expect(seg.nodeId).toBe('$loop');
    expect(seg.path).toEqual([{ kind: 'prop', name: 'index' }]);
    expect(seg.filters).toEqual([{ name: 'default', arg: '0' }]);
  });

  it('parses generic $-prefixed identifier {{$foo.bar}}', () => {
    const r = parseTemplate('{{$foo.bar}}');
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    const seg = r.segments[0] as RefSegment;
    expect(seg.nodeId).toBe('$foo');
    expect(seg.path).toEqual([{ kind: 'prop', name: 'bar' }]);
  });

  it('existing templates without $ continue to parse unchanged', () => {
    const r = parseTemplate('Hello {{upstream.result}}!');
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.segments).toHaveLength(3);
    expect((r.segments[1] as RefSegment).nodeId).toBe('upstream');
  });
});

describe('parseTemplate — UUID node ids (C1)', () => {
  it('parses a hyphenated, digit-leading UUID nodeId', () => {
    const r = parseTemplate('{{550e8400-e29b-41d4-a716-446655440000.user.name}}');
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    const seg = r.segments.find((s) => s.kind === 'ref') as RefSegment;
    expect(seg.nodeId).toBe('550e8400-e29b-41d4-a716-446655440000');
    expect(seg.path.map((p) => (p.kind === 'prop' ? p.name : p.index))).toEqual(['user', 'name']);
  });

  it('parses a UUID nodeId with a default filter', () => {
    const r = parseTemplate("{{f47ac10b-58cc-4372-a567-0e02b2c3d479.x | default('z')}}");
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect((r.segments[0] as RefSegment).nodeId).toBe('f47ac10b-58cc-4372-a567-0e02b2c3d479');
  });
});

describe('parseTemplate — bracket index overflow (M25)', () => {
  it('returns a TEMPLATE_PARSE_ERROR for an overflowing bracket index', () => {
    const r = parseTemplate('{{a.items[99999999999999999999].id}}');
    expect(r.ok).toBe(false);
    if (r.ok) return;
    expect(r.error.code).toBe('TEMPLATE_PARSE_ERROR');
  });

  it('still parses valid bracket indices correctly', () => {
    const r = parseTemplate('{{a.items[99].id}}');
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    const seg = r.segments[0] as RefSegment;
    expect(seg.path[1]).toEqual({ kind: 'index', index: 99 });
  });
});

describe('parseTemplate — parse errors', () => {
  it('returns error for empty ref {{}}', () => {
    const r = parseTemplate('{{}}');
    expect(r.ok).toBe(false);
    if (r.ok) return;
    expect(r.error.code).toBe('TEMPLATE_PARSE_ERROR');
  });

  it('returns error for unclosed ref', () => {
    const r = parseTemplate('{{foo.bar');
    expect(r.ok).toBe(false);
    if (r.ok) return;
    expect(r.error.code).toBe('TEMPLATE_PARSE_ERROR');
  });

  it('returns error for double-dot path segment', () => {
    const r = parseTemplate('{{foo..bar}}');
    expect(r.ok).toBe(false);
    if (r.ok) return;
    expect(r.error.code).toBe('TEMPLATE_PARSE_ERROR');
  });

  it('returns error for filter with no arg', () => {
    const r = parseTemplate('{{foo.bar | default()}}');
    expect(r.ok).toBe(false);
    if (r.ok) return;
    expect(r.error.code).toBe('TEMPLATE_PARSE_ERROR');
  });

  it('returns error for unknown filter name', () => {
    const r = parseTemplate('{{foo.bar | upper}}');
    expect(r.ok).toBe(false);
    if (r.ok) return;
    expect(r.error.code).toBe('TEMPLATE_PARSE_ERROR');
  });

  it('returns error for non-integer bracket index', () => {
    const r = parseTemplate('{{foo[bar]}}');
    expect(r.ok).toBe(false);
    if (r.ok) return;
    expect(r.error.code).toBe('TEMPLATE_PARSE_ERROR');
  });

  it('returns error for negative bracket index', () => {
    const r = parseTemplate('{{foo[-1]}}');
    expect(r.ok).toBe(false);
    if (r.ok) return;
    expect(r.error.code).toBe('TEMPLATE_PARSE_ERROR');
  });

  it('returns error with a non-zero offset for a ref later in the string', () => {
    const r = parseTemplate('before {{}}');
    expect(r.ok).toBe(false);
    if (r.ok) return;
    expect(r.error.offset).toBe(7);
  });

  // DTO-SEC-001: __proto__/constructor/prototype path segments must be
  // rejected, mirroring the sibling data-mapper PATH_REGEX denylist —
  // downstream evaluators that walk parsed paths with a naive obj[name]
  // lookup could otherwise be steered onto the prototype chain.
  it('rejects __proto__ as a property segment', () => {
    const r = parseTemplate('{{node.__proto__}}');
    expect(r.ok).toBe(false);
    if (r.ok) return;
    expect(r.error.code).toBe('TEMPLATE_PARSE_ERROR');
  });

  it('rejects constructor as a property segment', () => {
    const r = parseTemplate('{{node.constructor}}');
    expect(r.ok).toBe(false);
    if (r.ok) return;
    expect(r.error.code).toBe('TEMPLATE_PARSE_ERROR');
  });

  it('rejects prototype as a property segment', () => {
    const r = parseTemplate('{{node.constructor.prototype}}');
    expect(r.ok).toBe(false);
    if (r.ok) return;
    expect(r.error.code).toBe('TEMPLATE_PARSE_ERROR');
  });

  it('still accepts a normal property segment that merely contains "proto" as a substring', () => {
    const r = parseTemplate('{{node.protocol}}');
    expect(r.ok).toBe(true);
  });
});

// tests/template-expressions/parser.test.ts — append
import { RESERVED_NOW_REF } from '../../src/template-expressions/date-presets.js';

describe('parseTemplate — date filter', () => {
  it('parses date with one arg', () => {
    const r = parseTemplate("{{now | date('yyyy-MM-dd')}}");
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    const seg = r.segments[0];
    expect(seg).toMatchObject({
      kind: 'ref',
      nodeId: 'now',
      path: [],
      filters: [{ name: 'date', args: ['yyyy-MM-dd'] }],
    });
  });

  it('parses date with two args (format + zone), tolerating whitespace', () => {
    const r = parseTemplate("{{ now | date( 'datestamp' , 'America/New_York' ) }}");
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.segments[0]).toMatchObject({
      kind: 'ref',
      nodeId: 'now',
      filters: [{ name: 'date', args: ['datestamp', 'America/New_York'] }],
    });
  });

  it('parses date on an upstream ref and chains with default', () => {
    const r = parseTemplate("{{trigger.createdAt | date('yyyy-MM-dd') | default('n/a')}}");
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.segments[0]).toMatchObject({
      kind: 'ref',
      nodeId: 'trigger',
      filters: [
        { name: 'date', args: ['yyyy-MM-dd'] },
        { name: 'default', arg: 'n/a' },
      ],
    });
  });

  it('rejects date with zero args', () => {
    const r = parseTemplate('{{now | date()}}');
    expect(r.ok).toBe(false);
    if (r.ok) return;
    expect(r.error.code).toBe('TEMPLATE_PARSE_ERROR');
  });

  it('rejects date with three args', () => {
    const r = parseTemplate("{{now | date('a', 'b', 'c')}}");
    expect(r.ok).toBe(false);
    if (r.ok) return;
    expect(r.error.code).toBe('TEMPLATE_PARSE_ERROR');
    expect(r.error.message).toContain('one or two arguments');
  });

  it('rejects default with two args (unchanged single-arg contract)', () => {
    const r = parseTemplate("{{foo.bar | default('a', 'b')}}");
    expect(r.ok).toBe(false);
    if (r.ok) return;
    expect(r.error.message).toContain('exactly one argument');
  });

  it('rejects a non-string date arg', () => {
    const r = parseTemplate('{{now | date(5)}}');
    expect(r.ok).toBe(false);
    if (r.ok) return;
    expect(r.error.message).toContain('quoted string literal');
  });
});

describe('parseTemplate — reserved now ref', () => {
  it('parses bare {{now}} with an empty path', () => {
    const r = parseTemplate('{{now}}');
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.segments[0]).toMatchObject({ kind: 'ref', nodeId: RESERVED_NOW_REF, path: [], filters: [] });
  });

  it('rejects a property path on now', () => {
    const r = parseTemplate('{{now.foo}}');
    expect(r.ok).toBe(false);
    if (r.ok) return;
    expect(r.error.code).toBe('TEMPLATE_PARSE_ERROR');
    expect(r.error.message).toContain('reserved');
  });

  it('rejects a bracket index on now', () => {
    const r = parseTemplate('{{now[0]}}');
    expect(r.ok).toBe(false);
    if (r.ok) return;
    expect(r.error.message).toContain('reserved');
  });

  it('still parses a node id merely STARTING with now (nowhere) normally', () => {
    const r = parseTemplate('{{nowhere.value}}');
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.segments[0]).toMatchObject({ kind: 'ref', nodeId: 'nowhere' });
  });
});

describe('names that are no identifiers (shared-dto-017-02)', () => {
  it.each(['content-type', 'first name', 'a.b', '1st', 'größe', '', "it's", 'back\\slash', 'a"b', 'x}}y', 'plain', '$id'])('%j', (name) => {
    const path = [{ kind: 'prop', name }, { kind: 'index', index: 0 }, { kind: 'prop', name }] as const;
    const text = formatPathSteps(path);
    const r = parseTemplate(`a {{node${text.startsWith('[') ? '' : '.'}${text} | default('x')}} b`);
    expect(r).toMatchObject({ ok: true, segments: [{ kind: 'literal' }, { kind: 'ref', nodeId: 'node', path, filters: [{ name: 'default', arg: 'x' }] }, { kind: 'literal', text: ' b' }] });
  });

  it('reads double quotes too', () => {
    expect(parseTemplate('{{node.headers["content-type"]}}')).toMatchObject({ ok: true, segments: [{ path: [{ name: 'headers' }, { name: 'content-type' }] }] });
  });

  it.each(['{{n["__proto__"]}}', "{{n['constructor'].x}}", '{{n["a]}}', '{{n["a"}}', '{{now["a"]}}'])('refuses %s', (text) => {
    expect(parseTemplate(text).ok).toBe(false);
  });
});
