import request from 'supertest';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

import { createApp } from '../src/app.js';
import { connectDatabase, disconnectDatabase } from '../src/config/database.js';
import { resetEnvCache } from '../src/config/env.js';
import { clearRateLimits } from '../src/middleware/rate-limit.js';
import { UserModel } from '../src/modules/auth/user.model.js';
import { OrganizationMemberModel } from '../src/modules/organizations/member.model.js';
import { OrganizationModel } from '../src/modules/organizations/organization.model.js';
import { ClientWebhookDeliveryModel } from '../src/modules/vocallabs/client-webhook-delivery.model.js';
import {
  importAccountCampaigns,
  importCampaignCalls,
} from '../src/modules/vocallabs/vocallabs-account-sync.service.js';
import { VocallabsAccountModel } from '../src/modules/vocallabs/vocallabs-account.model.js';
import {
  getAccountForOrganization,
  runInAccount,
} from '../src/modules/vocallabs/vocallabs-account.service.js';
import { VocallabsCampaignContactModel } from '../src/modules/vocallabs/vocallabs-campaign-contact.model.js';
import { VocallabsCampaignModel } from '../src/modules/vocallabs/vocallabs-campaign.model.js';
import { withVocallabsAuth } from '../src/providers/rylo/rylo.agents.js';
import { startMemoryMongo, stopMemoryMongo } from './helpers/memory-mongo.js';

const BASE = '/api/v1/admin/vocallabs/accounts';

/** Fake provider: the auth token names the client id it was issued for. */
let queueRows: Array<Record<string, unknown>> = [];
let remoteCampaigns: Array<Record<string, unknown>> = [];
/** Post-call callback stored on each fake agent. */
const agentCallbacks = new Map<string, string>();

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

async function fakeProvider(input: string | URL | Request, init?: RequestInit): Promise<Response> {
  const url = String(input instanceof Request ? input.url : input);
  if (url.includes('createAuthToken')) {
    const body = JSON.parse(String(init?.body || '{}')) as { clientId: string; clientSecret: string };
    if (body.clientSecret === 'wrong') return json({ message: 'Invalid credentials' }, 401);
    // A rotated key pair keeps the same account id: "client-a" and "client-a.v2".
    return json({
      authToken: `token-${body.clientId}`,
      expiresIn: 3600,
      id: `account-${body.clientId.split('.')[0]}`,
      affectedRows: 1,
    });
  }
  if (url.includes('createAIAgent')) return json({ id: 'agent-new', name: 'Ava' });
  if (url.includes('getAIAgentByID')) {
    const id = new URL(url).searchParams.get('agent_id') || '';
    return json({
      id,
      name: id,
      welcome_message: 'Hi',
      post_call_webhook_url: agentCallbacks.get(id) ?? null,
    });
  }
  if (url.includes('updateAIAgent')) {
    const body = JSON.parse(String(init?.body || '{}')) as Record<string, string>;
    if (body.post_call_webhook_url) agentCallbacks.set(String(body.agent_id), body.post_call_webhook_url);
    return json({ id: body.agent_id });
  }
  if (url.includes('getCallQueue')) {
    const offset = Number(new URL(url).searchParams.get('offset') || '0');
    return json({ items: offset ? [] : queueRows });
  }
  if (url.includes('getCampaigns')) {
    const offset = Number(new URL(url).searchParams.get('offset') || '0');
    return json({ data: { vocallabs_campaigns: offset ? [] : remoteCampaigns } });
  }
  return json({});
}

describe('Client calling accounts', () => {
  const app = createApp();
  let adminToken = '';

  beforeAll(async () => {
    await startMemoryMongo();
    resetEnvCache();
    await connectDatabase();
    await VocallabsAccountModel.init();
  }, 60_000);

  afterAll(async () => {
    await disconnectDatabase();
    await stopMemoryMongo();
  });

  beforeEach(async () => {
    clearRateLimits();
    queueRows = [];
    remoteCampaigns = [];
    agentCallbacks.clear();
    vi.stubGlobal('fetch', vi.fn(fakeProvider));
    await Promise.all([
      UserModel.deleteMany({}),
      OrganizationModel.deleteMany({}),
      OrganizationMemberModel.deleteMany({}),
      VocallabsAccountModel.deleteMany({}),
      VocallabsCampaignModel.deleteMany({}),
      VocallabsCampaignContactModel.deleteMany({}),
      ClientWebhookDeliveryModel.deleteMany({}),
    ]);
    const admin = await register('admin@huntlo.test', { verified: true });
    await UserModel.updateOne({ _id: admin.userId }, { $set: { platformAdmin: true } });
    adminToken = admin.token;
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  async function register(email: string, options: { verified: boolean }) {
    const response = await request(app)
      .post('/api/v1/auth/register')
      .send({
        email,
        password: 'Password123!',
        firstName: 'Test',
        lastName: 'User',
        organizationName: `Org ${email}`,
      });
    expect(response.status).toBe(201);
    const userId = response.body.data.user.id as string;
    await UserModel.updateOne(
      { _id: userId },
      { $set: { emailVerifiedAt: options.verified ? new Date() : null } }
    );
    const user = await UserModel.findById(userId).select('organizationId').lean();
    return {
      userId,
      organizationId: String(user?.organizationId),
      token: response.body.data.accessToken as string,
    };
  }

  function addAccount(email: string, clientId: string, clientSecret = 'secret') {
    return request(app)
      .post(BASE)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ email, clientId, clientSecret });
  }

  it('is closed to normal users', async () => {
    const owner = await register('owner@client.test', { verified: true });
    await request(app).get(BASE).set('Authorization', `Bearer ${owner.token}`).expect(403);
  });

  it('links to the verified owner and never returns the secret', async () => {
    const owner = await register('owner@client.test', { verified: true });
    const response = await addAccount('Owner@Client.test', 'client-a', 'very-secret-value');

    expect(response.status).toBe(201);
    expect(response.body.data.status).toBe('linked');
    expect(response.body.data.organizationId).toBe(owner.organizationId);
    expect(JSON.stringify(response.body)).not.toContain('very-secret-value');
    const stored = await VocallabsAccountModel.findOne().lean();
    expect(JSON.stringify(stored)).not.toContain('very-secret-value');
  });

  it('waits until the email is verified', async () => {
    const owner = await register('later@client.test', { verified: false });
    const response = await addAccount('later@client.test', 'client-a');
    expect(response.body.data.status).toBe('waiting');
    expect(await getAccountForOrganization(owner.organizationId)).toBeNull();

    await UserModel.updateOne({ _id: owner.userId }, { $set: { emailVerifiedAt: new Date() } });
    const account = await getAccountForOrganization(owner.organizationId);
    expect(account?.organizationId).toBe(owner.organizationId);
  });

  function linkAccount(id: string, organizationId: string, token = adminToken) {
    return request(app)
      .post(`${BASE}/${id}/link`)
      .set('Authorization', `Bearer ${token}`)
      .send({ organizationId });
  }

  /** Moves a registered user into another organisation as an admin, not its owner. */
  async function registerMember(email: string, organizationId: string, verified = true) {
    const member = await register(email, { verified });
    await UserModel.updateOne({ _id: member.userId }, { $set: { organizationId, role: 'admin' } });
    return member;
  }

  it('lets an admin link the account of a member who is not the owner', async () => {
    const owner = await register('owner@client.test', { verified: true });
    await registerMember('member@client.test', owner.organizationId);
    const created = await addAccount('member@client.test', 'client-a');
    expect(created.body.data).toMatchObject({
      status: 'waiting',
      waitingReason: 'not_owner',
      linkTarget: { organizationId: owner.organizationId },
    });

    const id = created.body.data.id as string;
    expect((await linkAccount(id, owner.organizationId, owner.token)).status).toBe(403);
    const linked = await linkAccount(id, owner.organizationId);
    expect(linked.status).toBe(200);
    expect(linked.body.data).toMatchObject({
      status: 'linked',
      organizationId: owner.organizationId,
      waitingReason: null,
      linkTarget: null,
    });
    const account = await getAccountForOrganization(owner.organizationId);
    expect(String(account?.ownerUserId)).toBe(owner.userId);
  });

  it('does not link by hand when the organisation, user or email is not eligible', async () => {
    const owner = await register('owner@client.test', { verified: true });
    const other = await register('other@client.test', { verified: true });
    await registerMember('member@client.test', owner.organizationId);
    await registerMember('unverified@client.test', owner.organizationId, false);

    const missing = await addAccount('nobody@client.test', 'client-a');
    expect(missing.body.data.waitingReason).toBe('no_user');
    expect((await linkAccount(missing.body.data.id, owner.organizationId)).status).toBe(400);

    const unverified = await addAccount('unverified@client.test', 'client-b');
    expect(unverified.body.data.waitingReason).toBe('unverified');
    expect((await linkAccount(unverified.body.data.id, owner.organizationId)).status).toBe(400);

    const member = await addAccount('member@client.test', 'client-c');
    expect((await linkAccount(member.body.data.id, other.organizationId)).status).toBe(409);

    await addAccount('owner@client.test', 'client-d');
    expect((await linkAccount(member.body.data.id, owner.organizationId)).status).toBe(409);
    const list = await request(app).get(BASE).set('Authorization', `Bearer ${adminToken}`);
    const row = list.body.data.items.find(
      (item: { email: string }) => item.email === 'member@client.test'
    );
    expect(row).toMatchObject({ waitingReason: 'organisation_taken', linkTarget: null });
  });

  it('matches an account added with another email to the Huntlo account an admin picks', async () => {
    const owner = await register('raj@client.test', { verified: true });
    const created = await addAccount('calls@voice.test', 'client-a');
    expect(created.body.data.waitingReason).toBe('no_user');
    const match = (id: string, email: string) =>
      request(app)
        .post(`${BASE}/${id}/link`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ email, organizationId: owner.organizationId });

    const linked = await match(created.body.data.id, 'Raj@client.test');
    expect(linked.status).toBe(200);
    expect(linked.body.data).toMatchObject({
      status: 'linked',
      email: 'raj@client.test',
      voiceEmail: 'calls@voice.test',
      organizationId: owner.organizationId,
    });
    expect(
      (await getAccountForOrganization(owner.organizationId))?._id.toHexString()
    ).toBe(created.body.data.id);

    const second = await addAccount('other@voice.test', 'client-b');
    expect((await match(second.body.data.id, 'raj@client.test')).status).toBe(409);
  });

  it('links a new account straight away when the admin picked the Huntlo account', async () => {
    const owner = await register('owner@client.test', { verified: true });
    const other = await register('other@client.test', { verified: true });
    await registerMember('member@client.test', owner.organizationId);
    const add = (organizationId: string) =>
      request(app)
        .post(BASE)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          email: 'member@client.test',
          voiceEmail: 'calls@voice.test',
          clientId: 'client-a',
          clientSecret: 'secret',
          organizationId,
        });

    // A rejected match must not leave a half-added account behind.
    expect((await add(other.organizationId)).status).toBe(409);
    expect(await VocallabsAccountModel.countDocuments()).toBe(0);

    const added = await add(owner.organizationId);
    expect(added.status).toBe(201);
    expect(added.body.data).toMatchObject({
      status: 'linked',
      email: 'member@client.test',
      voiceEmail: 'calls@voice.test',
      organizationId: owner.organizationId,
    });
  });

  it('rejects wrong keys and duplicates', async () => {
    expect((await addAccount('a@client.test', 'client-a', 'wrong')).status).toBe(400);
    expect((await addAccount('a@client.test', 'client-a')).status).toBe(201);
    expect((await addAccount('b@client.test', 'client-a')).status).toBe(409);
    expect((await addAccount('a@client.test', 'client-b')).status).toBe(409);
  });

  it('only accepts replacement keys for the same provider account', async () => {
    const created = await addAccount('a@client.test', 'client-a');
    const url = `${BASE}/${created.body.data.id as string}/keys`;
    const put = (clientId: string) =>
      request(app)
        .put(url)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ clientId, clientSecret: 'secret' });

    expect((await put('client-b')).status).toBe(400);
    expect((await put('client-a.v2')).status).toBe(200);
  });

  it('calls the provider with the right account', async () => {
    await register('owner@client.test', { verified: true });
    await addAccount('owner@client.test', 'client-a');
    const account = await VocallabsAccountModel.findOne();
    const tokenInUse = () => withVocallabsAuth(async (token) => new Response(token));

    const own = await runInAccount(account, tokenInUse);
    expect(await own.text()).toBe('token-client-a');
    await expect(runInAccount(null, tokenInUse)).rejects.toMatchObject({
      code: 'VOCALLABS_ACCOUNT_REQUIRED',
    });
  });

  it('attaches only this organisation’s old campaigns', async () => {
    const owner = await register('owner@client.test', { verified: true });
    const other = await register('other@client.test', { verified: true });
    const created = await addAccount('owner@client.test', 'client-a');
    const id = created.body.data.id as string;
    await VocallabsCampaignModel.create({
      organizationId: owner.organizationId,
      userId: owner.userId,
      campaignId: 'old-campaign',
      name: 'Old',
      agentId: 'agent-1',
    });
    await VocallabsCampaignModel.create({
      organizationId: owner.organizationId,
      userId: owner.userId,
      campaignId: 'elsewhere-campaign',
      name: 'Made in another calling account',
      agentId: 'agent-3',
    });
    await VocallabsCampaignModel.create({
      organizationId: other.organizationId,
      userId: other.userId,
      campaignId: 'other-campaign',
      name: 'Other',
      agentId: 'agent-2',
    });
    remoteCampaigns = [
      { id: 'old-campaign', name: 'Old', agent_id: 'agent-1' },
      { id: 'other-campaign', name: 'Other', agent_id: 'agent-2' },
    ];

    const attached = await request(app)
      .post(`${BASE}/${id}/campaigns`)
      .set('Authorization', `Bearer ${adminToken}`);
    expect(attached.status).toBe(200);
    expect(attached.body.data).toEqual({ attached: 1, skipped: 1 });

    const accountIdOf = async (campaignId: string) =>
      (await VocallabsCampaignModel.findOne({ campaignId }).lean())?.accountId || '';
    expect(await accountIdOf('old-campaign')).toBe(id);
    expect(await accountIdOf('elsewhere-campaign')).toBe('');
    expect(await accountIdOf('other-campaign')).toBe('');
  });

  describe('agent callbacks', () => {
    const HOST = 'https://api.huntlo.test';

    beforeEach(() => {
      vi.stubEnv('PUBLIC_API_BASE_URL', HOST);
    });

    afterEach(() => {
      vi.unstubAllEnvs();
    });

    it('sets the callback when an agent is created in Huntlo', async () => {
      const created = await addAccount('owner@client.test', 'client-a');
      const account = await VocallabsAccountModel.findOne().lean();
      const response = await request(app)
        .post('/api/v1/admin/vocallabs/agents')
        .query({ accountId: created.body.data.id })
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ name: 'Ava' });
      expect(response.status).toBe(201);
      expect(agentCallbacks.get('agent-new')).toBe(
        `${HOST}/api/v1/webhooks/vocallabs-post/${account?.webhookKey}`
      );
    });

    it('sets a missing callback at launch and keeps the client’s own URL', async () => {
      const owner = await register('owner@client.test', { verified: true });
      const created = await addAccount('owner@client.test', 'client-a');
      const account = await VocallabsAccountModel.findOne().lean();
      agentCallbacks.set('agent-own', 'https://client.example/hook');
      for (const agentId of ['agent-dashboard', 'agent-own']) {
        await VocallabsCampaignModel.create({
          organizationId: owner.organizationId,
          userId: owner.userId,
          campaignId: `campaign-${agentId}`,
          name: agentId,
          agentId,
          accountId: created.body.data.id,
        });
        const started = await request(app)
          .post(`/api/v1/vocallabs/campaigns/campaign-${agentId}/launch/start`)
          .set('Authorization', `Bearer ${owner.token}`);
        expect(started.status).toBe(200);
      }
      expect(agentCallbacks.get('agent-dashboard')).toBe(
        `${HOST}/api/v1/webhooks/vocallabs-post/${account?.webhookKey}`
      );
      expect(agentCallbacks.get('agent-own')).toBe('https://client.example/hook');
    });
  });

  it('imports dashboard campaigns and marks older calls as history', async () => {
    const owner = await register('owner@client.test', { verified: true });
    await addAccount('owner@client.test', 'client-a');
    const account = await VocallabsAccountModel.findOne();
    expect(account).not.toBeNull();
    if (!account) return;

    remoteCampaigns = [
      { id: 'campaign-1', name: 'From dashboard', agent_id: 'agent-1', active: true },
    ];
    const before = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
    const after = new Date(Date.now() + 60_000).toISOString();
    queueRows = [
      { queue_id: 'q1', call_id: 'call-old', status: 'done', phone_number: '919000000001', updated_at: before },
      { queue_id: 'q2', call_id: 'call-new', status: 'done', phone_number: '919000000002', updated_at: after },
    ];

    await importAccountCampaigns(account);
    await importCampaignCalls(account, 'campaign-1');
    // A second run must not duplicate anything.
    await importAccountCampaigns(account);
    await importCampaignCalls(account, 'campaign-1');

    const campaigns = await VocallabsCampaignModel.find().lean();
    expect(campaigns).toHaveLength(1);
    expect(campaigns[0]?.organizationId).toBe(owner.organizationId);
    expect(campaigns[0]?.accountId).toBe(account._id.toHexString());

    const contacts = await VocallabsCampaignContactModel.find().sort({ phone: 1 }).lean();
    expect(contacts.map((row) => [row.phone, row.historical, row.callStatus])).toEqual([
      ['+919000000001', true, 'completed'],
      ['+919000000002', false, 'call initiated'],
    ]);
  });

  it('imports the newest call when a number was dialled twice', async () => {
    await register('owner@client.test', { verified: true });
    await addAccount('owner@client.test', 'client-a');
    const account = await VocallabsAccountModel.findOne();
    if (!account) throw new Error('Account was not created');
    const phone_number = '919000000001';
    queueRows = [
      { queue_id: 'q1', call_id: 'call-old', status: 'done', phone_number, updated_at: '2026-01-01T00:00:00Z' },
      { queue_id: 'q2', call_id: 'call-new', status: 'done', phone_number, updated_at: '2026-01-02T00:00:00Z' },
    ];

    await importCampaignCalls(account, 'campaign-1');

    const contacts = await VocallabsCampaignContactModel.find().lean();
    expect(contacts.map((row) => row.callId)).toEqual(['call-new']);
  });

  it('does not forward calls from before the account was linked', async () => {
    const owner = await register('owner@client.test', { verified: true });
    await addAccount('owner@client.test', 'client-a');
    const account = await VocallabsAccountModel.findOne().lean();
    const contact = { organizationId: owner.organizationId, campaignId: 'campaign-1', source: 'account' };
    await VocallabsCampaignContactModel.create([
      { ...contact, phone: '+919000000001', callId: 'call-old', callStatus: 'queued', historical: true },
      { ...contact, phone: '+919000000002', callId: 'call-new', callStatus: 'queued', historical: false },
    ]);
    const callback = (call_id: string, phone_to: string) =>
      request(app)
        .post(`/api/v1/webhooks/vocallabs-post/${account?.webhookKey}`)
        .send({ call_id, phone_to, campaign_id: 'campaign-1', status: 'completed' })
        .expect(200);

    await callback('call-old', '919000000001');
    await vi.waitFor(async () => {
      const old = await VocallabsCampaignContactModel.findOne({ callId: 'call-old' }).lean();
      expect(old?.callStatus).toBe('completed');
    });
    await callback('call-new', '919000000002');
    // The newer call reaches the delivery step, so the older one had time to as well.
    await vi.waitFor(async () => {
      expect(await ClientWebhookDeliveryModel.countDocuments({ callId: 'call-new' })).toBe(1);
    });
    expect(await ClientWebhookDeliveryModel.countDocuments({ callId: 'call-old' })).toBe(0);
  });

  it('tells a client without a calling account why there are no agents', async () => {
    const owner = await register('owner@client.test', { verified: true });
    const response = await request(app)
      .get('/api/v1/vocallabs/agents')
      .set('Authorization', `Bearer ${owner.token}`);
    expect(response.status).toBe(409);
    expect(response.body.error.code).toBe('VOCALLABS_ACCOUNT_REQUIRED');
  });

  it('gives every account its own callback address', async () => {
    await addAccount('a@client.test', 'client-a');
    const account = await VocallabsAccountModel.findOne().lean();

    await request(app).post('/api/v1/webhooks/vocallabs-post/not-a-real-key').send({}).expect(404);
    await request(app)
      .post(`/api/v1/webhooks/vocallabs-post/${account?.webhookKey}`)
      .send({})
      .expect(200);
  });

  it('removes an account and keeps its campaigns view-only until it is added again', async () => {
    const owner = await register('owner@client.test', { verified: true });
    const created = await addAccount('owner@client.test', 'client-a');
    const id = created.body.data.id as string;
    await VocallabsCampaignModel.create({
      organizationId: owner.organizationId,
      userId: owner.userId,
      campaignId: 'campaign-1',
      name: 'Kept',
      agentId: 'agent-1',
      accountId: id,
    });

    const removed = await request(app)
      .delete(`${BASE}/${id}`)
      .set('Authorization', `Bearer ${adminToken}`);
    expect(removed.status).toBe(200);
    expect(removed.body.data).toEqual({ removed: true, campaignsDetached: 1 });
    expect(await VocallabsAccountModel.countDocuments()).toBe(0);

    const list = await request(app)
      .get('/api/v1/vocallabs/campaigns')
      .set('Authorization', `Bearer ${owner.token}`);
    expect(list.status).toBe(200);
    expect(list.body.data.items).toMatchObject([{ id: 'campaign-1', readOnly: true }]);
    const start = await request(app)
      .post('/api/v1/vocallabs/campaigns/campaign-1/launch/start')
      .set('Authorization', `Bearer ${owner.token}`);
    expect(start.status).toBe(409);

    remoteCampaigns = [{ id: 'campaign-1', name: 'Kept', agent_id: 'agent-1' }];
    const again = await addAccount('owner@client.test', 'client-a');
    expect(again.status).toBe(201);
    const attached = await request(app)
      .post(`${BASE}/${again.body.data.id as string}/campaigns`)
      .set('Authorization', `Bearer ${adminToken}`);
    expect(attached.body.data).toEqual({ attached: 1, skipped: 0 });
  });
});
