import mongoose from 'mongoose';
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

import { connectDatabase, disconnectDatabase } from '../src/config/database.js';
import { resetEnvCache } from '../src/config/env.js';
import { createLiveAgent, getLiveAgent, setLiveAgentEnabled } from '../src/modules/vocallabs/live-agents.service.js';
import { VocallabsLiveRowModel } from '../src/modules/vocallabs/vocallabs-live-row.model.js';
import { createLiveSheet, deleteLiveSheet, getLiveSheetAgentFields, updateLiveSheet } from '../src/modules/vocallabs/live-sheets.service.js';
import { VocallabsLiveAgentModel } from '../src/modules/vocallabs/vocallabs-live-agent.model.js';
import { VocallabsLiveSheetModel } from '../src/modules/vocallabs/vocallabs-live-sheet.model.js';
import { startMemoryMongo, stopMemoryMongo } from './helpers/memory-mongo.js';

vi.mock('../src/modules/vocallabs/vocallabs-account.service.js', () => {
  const agents = [
    { id: 'agent-a', name: 'Agent A', createdAt: null },
    { id: 'agent-b', name: 'Agent B', createdAt: null },
    { id: 'agent-c', name: 'Agent C', createdAt: null },
  ];
  return {
    runInAccount: async (_account: unknown, fn: () => Promise<unknown>) => fn(),
    getAccountForOrganization: async () => ({ _id: 'account' }),
    listAccountAgents: async () => agents,
    accountHasAgent: async (_account: unknown, id: string) => agents.some((a) => a.id === id),
  };
});

vi.mock('../src/providers/rylo/index.js', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../src/providers/rylo/index.js')>()),
  getRyloAiAgent: async (id: string) => ({
    id,
    welcomeMessage: id === 'agent-c' ? 'Hi {{customer_name}}' : 'Hi',
    agentPrompt: id === 'agent-c' ? 'From {{companyName}}' : '',
    analyticsPrompt: '',
    record: { inputs_needed: id === 'agent-c' ? { contact_id: 'x', city: {} } : {} },
  }),
}));

const organizationId = new mongoose.Types.ObjectId().toHexString();
const userId = new mongoose.Types.ObjectId().toHexString();
const columnMapping = [
  { field: 'name', column: 'Name' },
  { field: 'phone', column: 'Phone' },
];

function sheetInput(agentId: string) {
  return {
    organizationId,
    userId,
    sheetUrl: 'https://docs.google.com/spreadsheets/d/abc123/edit',
    sheetTabName: 'Sheet1',
    agentId,
    columnMapping,
  };
}

describe('live sheet agent from the calling account', () => {
  beforeAll(async () => {
    resetEnvCache();
    await startMemoryMongo();
    await connectDatabase();
  }, 60_000);

  afterAll(async () => {
    await disconnectDatabase();
    await stopMemoryMongo();
  });

  beforeEach(async () => {
    await VocallabsLiveAgentModel.deleteMany({});
    await VocallabsLiveSheetModel.deleteMany({});
  });

  it('registers an account agent when a sheet is created or updated', async () => {
    const sheet = await createLiveSheet(sheetInput('agent-a'));
    expect(await getLiveAgent(organizationId, 'agent-a')).toMatchObject({
      name: 'Agent A',
      enabledForLive: true,
      requiredFields: ['name', 'phone'],
    });

    const updated = await updateLiveSheet({
      organizationId,
      sheetId: sheet.id,
      agentId: 'agent-b',
      columnMapping,
    });
    expect(updated.agentId).toBe('agent-b');
    expect(await getLiveAgent(organizationId, 'agent-b')).toMatchObject({ name: 'Agent B' });
  });

  it('requires a column for every field the agent script needs', async () => {
    const fields = ['name', 'phone', 'customer_name', 'companyname', 'city'];
    expect(await getLiveSheetAgentFields(organizationId, 'agent-c')).toEqual(fields);
    await expect(createLiveSheet(sheetInput('agent-c'))).rejects.toThrow(
      'Map a sheet column for customer_name.'
    );

    await createLiveAgent({
      organizationId,
      userId,
      agentId: 'agent-c',
      name: 'Agent C',
      requiredFields: ['name', 'phone', 'notes'],
    });
    const all = [...fields, 'notes'];
    expect(await getLiveSheetAgentFields(organizationId, 'agent-c')).toEqual(all);
    await createLiveSheet({
      ...sheetInput('agent-c'),
      columnMapping: all.map((field) => ({ field, column: field })),
    });
    expect((await getLiveAgent(organizationId, 'agent-c'))?.requiredFields).toEqual(all);
  });

  it('deletes only the organisation sheet and keeps placed calls', async () => {
    await VocallabsLiveRowModel.deleteMany({});
    const sheet = await createLiveSheet(sheetInput('agent-a'));
    const row = { organizationId, sheetId: sheet.id, agentId: 'agent-a', phone: '+919876543210' };
    await VocallabsLiveRowModel.create([
      { ...row, sheetRowIndex: 2 },
      { ...row, sheetRowIndex: 3, callStatus: 'duplicate' },
      { ...row, sheetRowIndex: 4, callStatus: 'Completed', callId: 'call-1' },
    ]);

    await expect(deleteLiveSheet({ organizationId: 'other', sheetId: sheet.id })).rejects.toThrow(
      'Live sheet not found'
    );
    expect(await deleteLiveSheet({ organizationId, sheetId: sheet.id })).toEqual({
      deleted: true,
      removedRows: 2,
    });
    expect(await VocallabsLiveSheetModel.countDocuments({})).toBe(0);
    const left = await VocallabsLiveRowModel.find({}).lean();
    expect(left.map((item) => item.callStatus)).toEqual(['Completed']);

    await expect(createLiveSheet(sheetInput('agent-a'))).resolves.toBeTruthy();
  });

  it('rejects agents outside the calling account', async () => {
    await expect(createLiveSheet(sheetInput('other'))).rejects.toThrow(
      'This agent is not in your calling account.'
    );
    expect(await VocallabsLiveAgentModel.countDocuments({})).toBe(0);
  });

  it('does not register the agent when the mapping is invalid', async () => {
    await expect(
      createLiveSheet({ ...sheetInput('agent-a'), columnMapping: [columnMapping[0]!] })
    ).rejects.toThrow();
    expect(await VocallabsLiveAgentModel.countDocuments({})).toBe(0);
  });

  it('keeps respecting a disabled live agent', async () => {
    await createLiveAgent({ organizationId, userId, agentId: 'agent-a', name: 'Agent A' });
    await setLiveAgentEnabled({ organizationId, agentId: 'agent-a', enabledForLive: false });
    await expect(createLiveSheet(sheetInput('agent-a'))).rejects.toThrow(
      'Turn this agent on for live calls first.'
    );
  });
});
