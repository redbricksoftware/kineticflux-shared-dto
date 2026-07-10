import { ModelSourceENUM } from '../../src/shared/enums/modelSource.enum.js';
import { LlmVendorENUM } from '../../src/shared/enums/llmVendor.enum.js';
import { PermissionENUM } from '../../src/shared/enums/permission.enum.js';
import { TierKeyENUM } from '../../src/shared/enums/tierKey.enum.js';
import { CapabilityFloorDTO } from '../../src/tiers/capabilityFloor.dto.js';
import { ModelCapabilityDTO } from '../../src/tiers/modelCapability.dto.js';
import { TierCandidateDTO } from '../../src/tiers/tierCandidate.dto.js';
import { ResolveTierRequestDTO } from '../../src/tiers/resolveTier.dto.js';
import { validateSync } from 'class-validator';
import { plainToInstance } from 'class-transformer';

describe('tier enums + DTOs', () => {
  it('ModelSourceENUM distinguishes KF_TIER from BYO (key===value)', () => {
    expect(ModelSourceENUM.KF_TIER).toBe('KF_TIER');
    expect(Object.values(ModelSourceENUM)).toEqual(['KF_TIER', 'BYO']);
  });
  it('LlmVendorENUM covers the KF-tier vendor set', () => {
    expect(Object.values(LlmVendorENUM)).toEqual(['ANTHROPIC', 'OPENAI', 'BEDROCK']);
  });
  it('adds the four tier permissions', () => {
    expect(PermissionENUM.TIER_CONFIGURE).toBe('TIER_CONFIGURE');
    expect(PermissionENUM.TIER_VIEW).toBe('TIER_VIEW');
    expect(PermissionENUM.TIER_MODEL_DISCLOSE).toBe('TIER_MODEL_DISCLOSE');
    expect(PermissionENUM.PROVIDER_ALLOWLIST_MANAGE).toBe('PROVIDER_ALLOWLIST_MANAGE');
  });
  it('CapabilityFloorDTO validates its five flags + minContextTokens', () => {
    const dto = plainToInstance(CapabilityFloorDTO, {
      minContextTokens: 100000, requiresToolCalling: true, requiresStructuredOutput: false,
      requiresStreaming: true, requiresVision: false,
    });
    expect(validateSync(dto)).toHaveLength(0);
  });
  it('ModelCapabilityDTO round-trips the capability shape', () => {
    const dto = plainToInstance(ModelCapabilityDTO, {
      maxContextTokens: 200000, supportsToolCalling: true, supportsStructuredOutput: true,
      supportsStreaming: true, supportsVision: false,
    });
    expect(validateSync(dto)).toHaveLength(0);
  });
  it('TierCandidateDTO requires provider + modelSlug', () => {
    const bad = plainToInstance(TierCandidateDTO, { provider: '', modelSlug: '' });
    expect(validateSync(bad).length).toBeGreaterThan(0);
  });
  it('ResolveTierRequestDTO rejects malformed inputs', () => {
    const bad = plainToInstance(ResolveTierRequestDTO, {
      tierKey: 'BOGUS',
      needsTools: 'yes',
      needsVision: true,
      needsStructuredOutput: true,
      estimatedPromptTokens: -1,
    });
    expect(validateSync(bad).length).toBeGreaterThan(0);
  });
  it('ResolveTierRequestDTO accepts well-formed wire input', () => {
    const good = plainToInstance(ResolveTierRequestDTO, {
      tierKey: TierKeyENUM.SWIFT,
      versionPin: '1.2.3',
      needsTools: true,
      needsVision: false,
      needsStructuredOutput: true,
      estimatedPromptTokens: 50000,
    });
    expect(validateSync(good)).toHaveLength(0);
  });
});
