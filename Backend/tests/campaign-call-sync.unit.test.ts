import mongoose from 'mongoose';
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

import { syncCompletedCampaignCalls } from '../src/modules/vocallabs/campaign-call-sync.service.js';
import { VocallabsAccountModel } from '../src/modules/vocallabs/vocallabs-account.model.js';
import { VocallabsCampaignContactModel } from '../src/modules/vocallabs/vocallabs-campaign-contact.model.js';
import { VocallabsCampaignModel } from '../src/modules/vocallabs/vocallabs-campaign.model.js';
import { encryptJson } from '../src/modules/integrations/credentials.js';
import { startMemoryMongo, stopMemoryMongo } from './helpers/memory-mongo.js';

vi.mock('../src/providers/rylo/rylo.agents.js', () => ({
  withVocallabsAuth: (request: (token: string) => unknown) => request('test-token'),
}));

const lookedUp: string[] = [];

async function seed(count: number, callStatus: string, prefix: string) {
  await VocallabsCampaignContactModel.insertMany(
    Array.from({ length: count }, (_, index) => ({
      organizationId: 'org-1',
      campaignId: 'campaign-1',
      phone: `+91${prefix}${String(index).padStart(5, '0')}`,
      callStatus,
    }))
  );
}

describe('campaign call sync window', () => {
  beforeAll(async () => {
    await mongoose.connect(await startMemoryMongo());
  }, 120_000);

  afterAll(async () => {
    vi.unstubAllGlobals();
    await stopMemoryMongo();
  });

  beforeEach(async () => {
    await Promise.all([
      VocallabsCampaignContactModel.deleteMany({}),
      VocallabsCampaignModel.deleteMany({}),
      VocallabsAccountModel.deleteMany({}),
    ]);
    const account = await VocallabsAccountModel.create({
      email: 'owner@client.test',
      organizationId: 'org-1',
      providerAccountId: 'account-1',
      clientIdHint: 'clie…nt-1',
      encryptedCredentials: encryptJson({ clientId: 'client-1', clientSecret: 'secret-1' }),
      webhookKey: 'webhook-key-1',
    });
    await VocallabsCampaignModel.create({
      organizationId: 'org-1',
      userId: new mongoose.Types.ObjectId(),
      campaignId: 'campaign-1',
      name: 'Hiring',
      agentId: 'agent-1',
      accountId: account._id.toHexString(),
    });
    lookedUp.length = 0;
    vi.stubGlobal(
      'fetch',
      vi.fn(async (input: string | URL) => {
        const url = new URL(String(input));
        const phone = url.searchParams.get('phone_number');
        if (phone) lookedUp.push(phone);
        return new Response(JSON.stringify({ items: [] }), { status: 200 });
      })
    );
  });

  it('is not blocked by contacts that were never dialled', async () => {
    await seed(100, '', '90000');
    await seed(1, 'call initiated', '80000');

    await syncCompletedCampaignCalls();

    expect(lookedUp).toContain('918000000000');
  });

  it('reaches later contacts when finished calls fill the first batch', async () => {
    await seed(100, 'failed', '90000');
    await seed(1, 'call initiated', '80000');

    await syncCompletedCampaignCalls();
    await syncCompletedCampaignCalls();

    expect(lookedUp).toContain('918000000000');
  });
});
