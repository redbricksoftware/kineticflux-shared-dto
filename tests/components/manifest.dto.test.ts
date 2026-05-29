import {
  ComponentCategoryENUM,
  ComponentKindENUM,
  InputTypeENUM,
} from '../../src/shared/enums/index.js';
import type {
  ComponentManifestDTO,
  InputDefinitionDTO,
  OutputDefinitionDTO,
} from '../../src/components/index.js';

describe('component DTOs', () => {
  it('typechecks a representative ComponentManifestDTO instance', () => {
    const inputs: InputDefinitionDTO[] = [
      { type: InputTypeENUM.SECRET, name: 'client_id', displayName: 'Client ID', required: true },
      { type: InputTypeENUM.STRING, name: 'token_url', displayName: 'Token URL', value: 'https://accounts.adp.com/auth/oauth/v2/token', advanced: true },
      { type: InputTypeENUM.HANDLE, name: 'connection', displayName: 'Connection', accepts: 'ADPConnection', required: true },
    ];
    const outputs: OutputDefinitionDTO[] = [
      { type: 'HANDLE', name: 'connection', displayName: 'Connection', handleType: 'ADPConnection' },
    ];
    const manifest: ComponentManifestDTO = {
      componentId: 'adp.adp_auth',
      vendor: 'adp',
      name: 'adp_auth',
      displayName: 'ADP Auth',
      description: 'Authenticate to ADP',
      icon: 'Key',
      category: ComponentCategoryENUM.CONNECTOR,
      kind: ComponentKindENUM.ACTION,
      version: 1,
      changelog: [],
      inputs,
      outputs,
    };
    expect(manifest.componentId).toBe('adp.adp_auth');
    expect(manifest.inputs).toHaveLength(3);
  });

  it('SECRET input variant has no value field', () => {
    const input: InputDefinitionDTO = {
      type: InputTypeENUM.SECRET,
      name: 'client_secret',
      displayName: 'Client Secret',
      required: true,
    };
    expect(input.type).toBe(InputTypeENUM.SECRET);
    expect('value' in input).toBe(false);
  });

  it('supports connector auth metadata on SECRET inputs', () => {
    const input: InputDefinitionDTO = {
      type: InputTypeENUM.SECRET,
      name: 'client_id',
      displayName: 'Client ID',
      required: true,
      auth: { scope: 'connector', fieldKey: 'client_id' },
    };
    expect(input.auth?.scope).toBe('connector');
    expect(input.auth?.fieldKey).toBe('client_id');
  });
});
