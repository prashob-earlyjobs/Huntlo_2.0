import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';

import { createApp } from '../src/app.js';
import { connectDatabase, disconnectDatabase } from '../src/config/database.js';
import { resetEnvCache } from '../src/config/env.js';
import { clearRateLimits } from '../src/middleware/rate-limit.js';
import { ClientApiKeyModel } from '../src/modules/vocallabs/client-api-key.model.js';
import { createClientApiKey } from '../src/modules/vocallabs/client-api.service.js';
import { VocallabsCampaignContactModel } from '../src/modules/vocallabs/vocallabs-campaign-contact.model.js';
import { VocallabsCampaignModel } from '../src/modules/vocallabs/vocallabs-campaign.model.js';
import { startMemoryMongo, stopMemoryMongo } from './helpers/memory-mongo.js';

const BASE = '/api/v1/public/campaigns';
const ORG = new mongoose.Types.ObjectId().toHexString();
const OTHER_ORG = new mongoose.Types.ObjectId().toHexString();

describe('Public campaign API', () => {
  const app = createApp();
  let apiKey = '';

  beforeAll(async () => {
    await startMemoryMongo();
    resetEnvCache();
    await connectDatabase();
  }, 60_000);

  afterAll(async () => {
    await disconnectDatabase();
    await stopMemoryMongo();
  });

  beforeEach(async () => {
    clearRateLimits();
    await Promise.all([
      ClientApiKeyModel.deleteMany({}),
      VocallabsCampaignModel.deleteMany({}),
      VocallabsCampaignContactModel.deleteMany({}),
    ]);
    apiKey = (await createClientApiKey(ORG)).secret;

    const userId = new mongoose.Types.ObjectId();
    await VocallabsCampaignModel.create([
      { organizationId: ORG, userId, campaignId: 'camp-1', name: 'Hiring', agentId: 'agent-1', active: true },
      { organizationId: OTHER_ORG, userId, campaignId: 'camp-other', name: 'Other', agentId: 'agent-2' },
    ]);
    await VocallabsCampaignContactModel.create([
      { organizationId: ORG, campaignId: 'camp-1', phone: '+919000000001', callId: 'call-1', callStatus: 'completed' },
      { organizationId: ORG, campaignId: 'camp-1', phone: '+919000000002', callId: 'call-2', callStatus: 'completed' },
      { organizationId: ORG, campaignId: 'camp-1', phone: '+919000000003' },
      { organizationId: OTHER_ORG, campaignId: 'camp-other', phone: '+919000000004', callId: 'call-x' },
    ]);
  });

  it('requires an API key', async () => {
    await request(app).get(BASE).expect(401);
    await request(app).get(`${BASE}/camp-1`).expect(401);
    await request(app).get(`${BASE}/camp-1/calls`).set('x-api-key', 'hlk_wrong').expect(401);
  });

  it('lists only the organisation campaigns', async () => {
    const response = await request(app).get(BASE).set('x-api-key', apiKey).expect(200);
    expect(response.body).toMatchObject({ total: 1, limit: 50, offset: 0 });
    expect(response.body.items).toHaveLength(1);
    expect(response.body.items[0]).toMatchObject({
      campaignId: 'camp-1',
      name: 'Hiring',
      agentId: 'agent-1',
      active: true,
      contactCount: 3,
      callCount: 2,
    });
  });

  it('returns one campaign and hides other organisations', async () => {
    const response = await request(app)
      .get(`${BASE}/camp-1`)
      .set('Authorization', `Bearer ${apiKey}`)
      .expect(200);
    expect(response.body.campaignId).toBe('camp-1');
    expect(response.body.accountId).toBeUndefined();

    await request(app).get(`${BASE}/camp-other`).set('x-api-key', apiKey).expect(404);
    await request(app).get(`${BASE}/camp-other/calls`).set('x-api-key', apiKey).expect(404);
  });

  it('pages through campaign calls in the poll API shape', async () => {
    const first = await request(app)
      .get(`${BASE}/camp-1/calls?limit=1&offset=0`)
      .set('x-api-key', apiKey)
      .expect(200);
    const second = await request(app)
      .get(`${BASE}/camp-1/calls?limit=1&offset=1`)
      .set('x-api-key', apiKey)
      .expect(200);

    expect(first.body).toMatchObject({ campaignId: 'camp-1', total: 2, limit: 1, offset: 0 });
    const ids = [first.body.items[0].callId, second.body.items[0].callId].sort();
    expect(ids).toEqual(['call-1', 'call-2']);

    const single = await request(app)
      .get(`/api/v1/public/calls/${first.body.items[0].callId}`)
      .set('x-api-key', apiKey)
      .expect(200);
    expect(first.body.items[0]).toEqual(single.body);
  });

  it('rejects invalid paging', async () => {
    await request(app).get(`${BASE}?limit=500`).set('x-api-key', apiKey).expect(400);
    await request(app).get(`${BASE}/camp-1/calls?offset=-1`).set('x-api-key', apiKey).expect(400);
  });
});
