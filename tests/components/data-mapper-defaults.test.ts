/**
 * TDD: createDefaultDataMapperConfig() — a structurally-valid seed config for a
 * freshly-added Data Mapper vertex.
 *
 * Why: `node.data.config` on a `core.data-mapper` vertex is required at flow-graph
 * STRUCTURE validation time. A vertex added without one is un-persistable, which
 * broke Assist mid-build (add node → pause for user input → suspend-persist
 * rejected the partial draft with INVALID_COMPONENT_CONFIG). add_node now seeds
 * this default so the node is valid the moment it is created.
 */
import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { DataMapperConfigDTO } from '../../src/components/data-mapper/data-mapper-config.dto.js';
import { createDefaultDataMapperConfig } from '../../src/components/data-mapper/data-mapper-defaults.js';

describe('createDefaultDataMapperConfig', () => {
  it('returns a config that passes DataMapperConfigDTO class-validation', () => {
    const config = createDefaultDataMapperConfig();
    const errors = validateSync(plainToInstance(DataMapperConfigDTO, config), { stopAtFirstError: false });
    expect(errors).toEqual([]);
  });

  it('defaults to manual mode with empty mappings (no ai config required)', () => {
    const config = createDefaultDataMapperConfig();
    expect(config.mode).toBe('manual');
    expect(config.mappings).toEqual([]);
    expect(config.dynamicFields).toEqual([]);
    expect(config.ai).toBeUndefined();
    expect(config.outputMode).toBe('single');
    expect(config.errorMode).toBe('fail');
    expect(config.cacheMode).toBe('always');
  });

  it('returns a fresh object each call (never a shared singleton)', () => {
    const a = createDefaultDataMapperConfig();
    const b = createDefaultDataMapperConfig();
    expect(a).not.toBe(b);
    expect(a.mappings).not.toBe(b.mappings);
    // Mutating one must not leak into the next caller's default.
    a.mappings.push({} as never);
    expect(b.mappings).toEqual([]);
  });
});
