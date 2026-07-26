import * as isProductionLikeModule from '../../src/env/isProductionLike.js';
import { NON_PRODUCTION_NODE_ENVS, isProductionLike } from '../../src/env/isProductionLike.js';

// Exported so consumers (svc's and sse-gateway's config specs) can assert the
// two-list maintenance rule mechanically rather than trusting a comment. These
// tests pin the export's shape, its agreement with the function, and — most
// importantly — that it cannot be used to relax the predicate at runtime.
describe('NON_PRODUCTION_NODE_ENVS', () => {
  it('is exactly the two recognized non-production environments', () => {
    expect([...NON_PRODUCTION_NODE_ENVS].sort()).toEqual(['development', 'test']);
  });

  it('agrees with isProductionLike for every member and non-member', () => {
    for (const env of NON_PRODUCTION_NODE_ENVS) {
      expect(isProductionLike(env)).toBe(false);
    }
    for (const env of ['production', 'staging', 'staging2', '', 'prod']) {
      expect(NON_PRODUCTION_NODE_ENVS.includes(env)).toBe(false);
      expect(isProductionLike(env)).toBe(true);
    }
  });

  it('is frozen at runtime, not merely readonly at compile time', () => {
    expect(Object.isFrozen(NON_PRODUCTION_NODE_ENVS)).toBe(true);
  });

  // Compile-time half of the guard, paired with the runtime half below. The
  // runtime freeze is what actually stops a determined caller; this catches the
  // honest mistake at the type level and fails typecheck:test if the annotation
  // is ever widened from `readonly string[]` to `string[]`. (Do not name the
  // suppression directive in prose — TypeScript honors it from ANY comment
  // line, so writing it out would arm a second, spurious one.)
  it('is typed readonly — mutation does not type-check', () => {
    // Never invoked; declaring it is enough, and calling it would throw anyway.
    const mutate = () => {
      // @ts-expect-error readonly string[] has no push — do not widen to string[].
      NON_PRODUCTION_NODE_ENVS.push('staging2');
      // @ts-expect-error readonly string[] forbids index assignment.
      NON_PRODUCTION_NODE_ENVS[0] = 'staging2';
    };
    expect(mutate).toBeInstanceOf(Function);
    expect(NON_PRODUCTION_NODE_ENVS).not.toContain('staging2');
  });

  // THE REGRESSION GUARD. An earlier revision exported the live Set the helper
  // closes over. Object.freeze does not protect a Set (its contents live in
  // internal slots), and a ReadonlySet type is erased at runtime, so a consumer
  // could `.add('ci')` and permanently flip isProductionLike('ci') from true to
  // false for every gated control in the process — turning R5's "a mistake can
  // only ADD controls" into "code can remove them". A frozen array plus a
  // private Set closes it. This test tampers for real and asserts nothing moved.
  it('cannot be mutated to relax the predicate', () => {
    expect(isProductionLike('ci')).toBe(true);

    const tamper = NON_PRODUCTION_NODE_ENVS as string[];
    expect(() => tamper.push('ci')).toThrow(TypeError);
    expect(() => {
      tamper[0] = 'ci';
    }).toThrow(TypeError);

    expect([...NON_PRODUCTION_NODE_ENVS].sort()).toEqual(['development', 'test']);
    expect(isProductionLike('ci')).toBe(true);
    expect(isProductionLike('development')).toBe(false);
  });

  // The lookup Set must stay module-private — exporting it would reopen the
  // exact hole above, since the helper reads that instance.
  it('does not export the internal lookup Set', () => {
    const mod: Record<string, unknown> = { ...isProductionLikeModule };
    expect(Object.keys(mod).sort()).toEqual(['NON_PRODUCTION_NODE_ENVS', 'isProductionLike']);
    for (const value of Object.values(mod)) {
      expect(value).not.toBeInstanceOf(Set);
    }
  });
});

describe('isProductionLike', () => {
  it('treats production and staging as production-like, dev as not', () => {
    expect(isProductionLike('production')).toBe(true);
    expect(isProductionLike('staging')).toBe(true);
    expect(isProductionLike('development')).toBe(false);
  });

  it('treats test as not production-like', () => {
    expect(isProductionLike('test')).toBe(false);
  });

  // DTO-SEC-006: casing/whitespace must not fail OPEN. Every value below must
  // still be treated as production-like, or a deploy typo silently disables
  // every security control gated on this function.
  it('is case-insensitive — PRODUCTION/Staging are still production-like', () => {
    expect(isProductionLike('PRODUCTION')).toBe(true);
    expect(isProductionLike('Staging')).toBe(true);
    expect(isProductionLike('PrOdUcTiOn')).toBe(true);
  });

  it('trims surrounding whitespace before comparing', () => {
    expect(isProductionLike(' production')).toBe(true);
    expect(isProductionLike('staging ')).toBe(true);
    expect(isProductionLike('\tproduction\n')).toBe(true);
  });

  // R5 — FAIL-CLOSED. The allowlist is {development, test}; everything else,
  // recognized or not, is production-like. These four cases all returned FALSE
  // under the previous denylist implementation, which meant a service booted
  // with NODE_ENV absent or misspelled silently ran the full dev posture.
  describe('fail-closed on unset / unrecognized values', () => {
    it('treats an unset NODE_ENV as production-like', () => {
      const original = process.env.NODE_ENV;
      try {
        delete process.env.NODE_ENV;
        expect(isProductionLike()).toBe(true);
        // Passing the (undefined) env value explicitly must agree — this is the
        // shape sse-gateway's validateJwtAccessSecret uses.
        expect(isProductionLike(process.env.NODE_ENV)).toBe(true);
      } finally {
        if (original === undefined) delete process.env.NODE_ENV;
        else process.env.NODE_ENV = original;
      }
    });

    // An explicit `undefined` ARGUMENT is indistinguishable from omission in JS,
    // so it triggers the default parameter and re-reads process.env.NODE_ENV
    // rather than being judged as "unset". Under jest that ambient value is
    // 'test', hence false. Callers that hold their own env value and want the
    // fail-closed answer must not rely on this fallback masking a set NODE_ENV.
    it('an explicit undefined argument falls back to the ambient process.env.NODE_ENV', () => {
      const original = process.env.NODE_ENV;
      try {
        process.env.NODE_ENV = 'test';
        expect(isProductionLike(undefined)).toBe(false);
        process.env.NODE_ENV = 'production';
        expect(isProductionLike(undefined)).toBe(true);
      } finally {
        if (original === undefined) delete process.env.NODE_ENV;
        else process.env.NODE_ENV = original;
      }
    });

    it('treats an empty string as production-like', () => {
      expect(isProductionLike('')).toBe(true);
    });

    it('treats a whitespace-only string as production-like', () => {
      expect(isProductionLike('   ')).toBe(true);
    });

    it.each(['prod', 'prodution', 'staign', 'stage', 'dev', 'develop', 'testing', 'ci', 'qa', 'local'])(
      'treats the unrecognized value %p as production-like',
      (value) => {
        expect(isProductionLike(value)).toBe(true);
      },
    );
  });

  // The allowlist is normalized too — a dev value with stray case/whitespace
  // must not fall through to the production-like branch.
  it.each(['DEVELOPMENT', 'Development', ' development ', 'TEST', '\ttest\n'])(
    'still recognizes the normalized non-production value %p',
    (value) => {
      expect(isProductionLike(value)).toBe(false);
    },
  );

  it('reads process.env.NODE_ENV when no argument is given', () => {
    const original = process.env.NODE_ENV;
    try {
      process.env.NODE_ENV = 'production';
      expect(isProductionLike()).toBe(true);

      process.env.NODE_ENV = 'development';
      expect(isProductionLike()).toBe(false);

      delete process.env.NODE_ENV;
      expect(isProductionLike()).toBe(true);
    } finally {
      if (original === undefined) delete process.env.NODE_ENV;
      else process.env.NODE_ENV = original;
    }
  });
});
