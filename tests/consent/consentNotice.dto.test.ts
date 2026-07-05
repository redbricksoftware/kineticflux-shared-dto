import 'reflect-metadata';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { CreateConsentNoticeDTO, AcknowledgeConsentDTO } from '../../src/consent/consentNotice.dto.js';
import {
  ConsentAckModeENUM,
  ConsentFrequencyENUM,
  ConsentGateTypeENUM,
} from '../../src/shared/enums/consent.enum.js';
import { RoleENUM } from '../../src/shared/enums/role.enum.js';

const base = {
  key: 'community-templates-disclaimer',
  title: 'Community templates',
  body: 'Not vetted by Kinetic Flux.',
  gateType: ConsentGateTypeENUM.FEATURE,
  featureKey: 'COMMUNITY_TEMPLATES',
  ackMode: ConsentAckModeENUM.PER_USER,
  frequency: ConsentFrequencyENUM.EVERY_TIME,
  targetRoles: [],
};

describe('CreateConsentNoticeDTO', () => {
  it('accepts a valid FEATURE notice', async () => {
    const errs = await validate(plainToInstance(CreateConsentNoticeDTO, base));
    expect(errs).toHaveLength(0);
  });
  it('rejects a bad key slug', async () => {
    const errs = await validate(plainToInstance(CreateConsentNoticeDTO, { ...base, key: 'Bad Key!' }));
    expect(errs.length).toBeGreaterThan(0);
  });
  it('rejects non-role targetRoles entries', async () => {
    const errs = await validate(plainToInstance(CreateConsentNoticeDTO, { ...base, targetRoles: ['NOT_A_ROLE'] }));
    expect(errs.length).toBeGreaterThan(0);
  });
  it('accepts ORG mode with minAckRole', async () => {
    const errs = await validate(
      plainToInstance(CreateConsentNoticeDTO, {
        ...base,
        ackMode: ConsentAckModeENUM.ORG,
        frequency: ConsentFrequencyENUM.ONCE,
        minAckRole: RoleENUM.OWNER,
      }),
    );
    expect(errs).toHaveLength(0);
  });
});

describe('AcknowledgeConsentDTO', () => {
  it('requires an integer noticeVersion', async () => {
    expect(await validate(plainToInstance(AcknowledgeConsentDTO, { noticeVersion: 2 }))).toHaveLength(0);
    expect((await validate(plainToInstance(AcknowledgeConsentDTO, { noticeVersion: 'x' }))).length).toBeGreaterThan(0);
  });
});
