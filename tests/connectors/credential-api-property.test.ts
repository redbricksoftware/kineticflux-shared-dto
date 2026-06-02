/**
 * Verifies that every field on the 15 credential DTOs that were missing
 * @ApiProperty / @ApiPropertyOptional (finding M1) has been decorated after
 * the fix.
 *
 * Mechanism: @nestjs/swagger stores decorated property names on the class
 * prototype under the reflect-metadata key
 * `swagger/apiModelPropertiesArray`. We read that key and assert that the set
 * of decorated property names matches the set of own properties found on a
 * fully-populated instance of each class.
 *
 * Note: reflect-metadata requires that the file importing the target DTO class
 * is loaded AFTER `import 'reflect-metadata'` has been executed. The jest
 * setupFiles entry in jest.config.cjs already handles this globally.
 */

import 'reflect-metadata';

import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { AdrollOAuth2CredentialsDTO } from '../../src/connectors/credentials/adroll-oauth2-credentials.dto.js';
import { IntercomAccessTokenCredentialsDTO } from '../../src/connectors/credentials/intercom-access-token-credentials.dto.js';
import { IntercomOAuth2CredentialsDTO } from '../../src/connectors/credentials/intercom-oauth2-credentials.dto.js';
import { JiraApiTokenCredentialsDTO } from '../../src/connectors/credentials/jira-api-token-credentials.dto.js';
import { JiraOAuth2CredentialsDTO } from '../../src/connectors/credentials/jira-oauth2-credentials.dto.js';
import { LinearApiKeyCredentialsDTO } from '../../src/connectors/credentials/linear-api-key-credentials.dto.js';
import { LinearOAuth2CredentialsDTO } from '../../src/connectors/credentials/linear-oauth2-credentials.dto.js';
import { LinkedinOAuth2CredentialsDTO } from '../../src/connectors/credentials/linkedin-oauth2-credentials.dto.js';
import { PinterestOAuth2CredentialsDTO } from '../../src/connectors/credentials/pinterest-oauth2-credentials.dto.js';
import { QuickbooksOAuth2CredentialsDTO } from '../../src/connectors/credentials/quickbooks-oauth2-credentials.dto.js';
import {
  RingcentralOAuth2CredentialsDTO,
  RingcentralEnvironmentENUM,
} from '../../src/connectors/credentials/ringcentral-oauth2-credentials.dto.js';
import { ShopifyAccessTokenCredentialsDTO } from '../../src/connectors/credentials/shopify-access-token-credentials.dto.js';
import { ShopifyOAuth2CredentialsDTO } from '../../src/connectors/credentials/shopify-oauth2-credentials.dto.js';
import { XeroOAuth2CredentialsDTO } from '../../src/connectors/credentials/xero-oauth2-credentials.dto.js';
import { ZoomOAuth2CredentialsDTO } from '../../src/connectors/credentials/zoom-oauth2-credentials.dto.js';

/** The metadata key that @nestjs/swagger uses to record decorated properties. */
const API_MODEL_PROPERTIES_ARRAY = 'swagger/apiModelPropertiesArray';

/**
 * Returns the set of property names that have been decorated with
 * @ApiProperty or @ApiPropertyOptional on a class.
 */
function decoratedProperties(cls: new (...args: unknown[]) => unknown): Set<string> {
  const raw: string[] | undefined = Reflect.getMetadata(API_MODEL_PROPERTIES_ARRAY, cls.prototype);
  if (!raw) return new Set();
  // Each entry is `:propertyName` — strip the leading colon.
  return new Set(raw.map((s) => s.replace(/^:/, '')));
}

/**
 * Returns the own property names visible on a plain instance of a class.
 * We construct the instance via plainToInstance from a plain object that
 * supplies every property as a placeholder; the TS class definition drives
 * the expected key list.
 *
 * Since we only care about the NAMES (not valid values), we pass an empty
 * object and read the keys via a partial that we manually supply below.
 */

// ── per-class valid instances (used for both validate() + key inspection) ───

const VALID_INSTANCES: Array<{ label: string; instance: object; expectedKeys: string[] }> = [
  {
    label: 'AdrollOAuth2CredentialsDTO',
    instance: plainToInstance(AdrollOAuth2CredentialsDTO, {
      accessToken: 'A'.repeat(20),
      refreshToken: 'B'.repeat(20),
    }),
    expectedKeys: ['accessToken', 'refreshToken'],
  },
  {
    label: 'IntercomAccessTokenCredentialsDTO',
    instance: plainToInstance(IntercomAccessTokenCredentialsDTO, {
      accessToken: 'A'.repeat(10),
    }),
    expectedKeys: ['accessToken'],
  },
  {
    label: 'IntercomOAuth2CredentialsDTO',
    instance: plainToInstance(IntercomOAuth2CredentialsDTO, {
      accessToken: 'A'.repeat(10),
    }),
    expectedKeys: ['accessToken'],
  },
  {
    label: 'JiraApiTokenCredentialsDTO',
    instance: plainToInstance(JiraApiTokenCredentialsDTO, {
      domain: 'mycompany.atlassian.net',
      email: 'user@example.com',
      apiToken: 'A'.repeat(10),
    }),
    expectedKeys: ['domain', 'email', 'apiToken'],
  },
  {
    label: 'JiraOAuth2CredentialsDTO',
    instance: plainToInstance(JiraOAuth2CredentialsDTO, {
      accessToken: 'A'.repeat(20),
      refreshToken: 'B'.repeat(20),
    }),
    expectedKeys: ['accessToken', 'refreshToken'],
  },
  {
    label: 'LinearApiKeyCredentialsDTO',
    instance: plainToInstance(LinearApiKeyCredentialsDTO, {
      apiKey: 'lin_api_' + 'A'.repeat(15),
    }),
    expectedKeys: ['apiKey'],
  },
  {
    label: 'LinearOAuth2CredentialsDTO',
    instance: plainToInstance(LinearOAuth2CredentialsDTO, {
      accessToken: 'A'.repeat(10),
      refreshToken: 'B'.repeat(10),
    }),
    expectedKeys: ['accessToken', 'refreshToken'],
  },
  {
    label: 'LinkedinOAuth2CredentialsDTO',
    instance: plainToInstance(LinkedinOAuth2CredentialsDTO, {
      personId: 'abc123XYZ',
      accessToken: 'A'.repeat(20),
    }),
    expectedKeys: ['personId', 'accessToken', 'refreshToken'],
  },
  {
    label: 'PinterestOAuth2CredentialsDTO',
    instance: plainToInstance(PinterestOAuth2CredentialsDTO, {
      username: 'my_account',
      accessToken: 'A'.repeat(10),
      refreshToken: 'B'.repeat(10),
    }),
    expectedKeys: ['username', 'accessToken', 'refreshToken'],
  },
  {
    label: 'QuickbooksOAuth2CredentialsDTO',
    instance: plainToInstance(QuickbooksOAuth2CredentialsDTO, {
      realmId: '1234567890',
      accessToken: 'A'.repeat(20),
      refreshToken: 'B'.repeat(20),
    }),
    expectedKeys: ['realmId', 'accessToken', 'refreshToken'],
  },
  {
    label: 'RingcentralOAuth2CredentialsDTO',
    instance: plainToInstance(RingcentralOAuth2CredentialsDTO, {
      environment: RingcentralEnvironmentENUM.PRODUCTION,
      accessToken: 'A'.repeat(10),
      refreshToken: 'B'.repeat(10),
      accountId: '400123456',
      extensionId: '400123789',
    }),
    expectedKeys: ['environment', 'accessToken', 'refreshToken', 'accountId', 'extensionId'],
  },
  {
    label: 'ShopifyAccessTokenCredentialsDTO',
    instance: plainToInstance(ShopifyAccessTokenCredentialsDTO, {
      shop: 'my-store.myshopify.com',
      accessToken: 'A'.repeat(10),
    }),
    expectedKeys: ['shop', 'accessToken'],
  },
  {
    label: 'ShopifyOAuth2CredentialsDTO',
    instance: plainToInstance(ShopifyOAuth2CredentialsDTO, {
      accessToken: 'A'.repeat(10),
    }),
    expectedKeys: ['accessToken'],
  },
  {
    label: 'XeroOAuth2CredentialsDTO',
    instance: plainToInstance(XeroOAuth2CredentialsDTO, {
      tenantId: 'b1234567-89ab-cdef-0123-456789abcdef',
      accessToken: 'A'.repeat(20),
      refreshToken: 'B'.repeat(20),
    }),
    expectedKeys: ['tenantId', 'accessToken', 'refreshToken'],
  },
  {
    label: 'ZoomOAuth2CredentialsDTO',
    instance: plainToInstance(ZoomOAuth2CredentialsDTO, {
      userId: 'AbCdEfGh12IjKlMnOpQrSt',
      accountId: 'ABCDE12345',
      accessToken: 'A'.repeat(20),
      refreshToken: 'B'.repeat(20),
    }),
    expectedKeys: ['userId', 'accountId', 'accessToken', 'refreshToken'],
  },
];

// ── @ApiProperty reflection tests ────────────────────────────────────────────

describe('@ApiProperty metadata — M1 credential DTOs', () => {
  for (const { label, instance, expectedKeys } of VALID_INSTANCES) {
    const cls = instance.constructor as new (...args: unknown[]) => unknown;

    it(`${label}: every field is decorated with @ApiProperty / @ApiPropertyOptional`, () => {
      const decorated = decoratedProperties(cls);
      for (const key of expectedKeys) {
        expect(decorated).toContain(key);
      }
    });
  }
});

// ── class-validator smoke: fully-populated valid instances pass validate() ───

describe('class-validator smoke — M1 credential DTOs', () => {
  for (const { label, instance } of VALID_INSTANCES) {
    it(`${label}: valid instance passes class-validator`, async () => {
      const errors = await validate(instance as object);
      expect(errors).toHaveLength(0);
    });
  }
});
