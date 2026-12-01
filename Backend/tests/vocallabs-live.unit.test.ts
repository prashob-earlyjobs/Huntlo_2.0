import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';

import { connectDatabase, disconnectDatabase } from '../src/config/database.js';
import { resetEnvCache } from '../src/config/env.js';
import { dedupeParsedLiveRows, setLiveRowCallStatus, upsertLiveSheetRows } from '../src/modules/vocallabs/live-rows.service.js';
import { mapSheetValuesToLiveRows } from '../src/modules/vocallabs/live-sheet-mapping.js';
import { extractSpreadsheetId } from '../src/modules/vocallabs/live-sheets.service.js';
import { normalizeLivePhone, phoneDedupeKey } from '../src/modules/vocallabs/live-phone.js';
import { VocallabsLiveRowModel } from '../src/modules/vocallabs/vocallabs-live-row.model.js';
import { startMemoryMongo, stopMemoryMongo } from './helpers/memory-mongo.js';

describe('live phone helpers', () => {
  it('normalizes Indian numbers and builds a dedupe key', () => {
    expect(normalizeLivePhone('9876543210')).toBe('+919876543210');
    expect(normalizeLivePhone('+91 98765 43210')).toBe('+919876543210');
    expect(phoneDedupeKey('+91 98765 43210')).toBe('919876543210');
  });
});

describe('extractSpreadsheetId', () => {
  it('reads the id from a Google Sheets URL', () => {
    expect(
      extractSpreadsheetId(
        'https://docs.google.com/spreadsheets/d/1AbC_def-GHI/edit#gid=0'
      )
    ).toBe('1AbC_def-GHI');
  });

  it('rejects non-sheet URLs', () => {
    expect(extractSpreadsheetId('https://example.com/sheet')).toBeNull();
  });
});

describe('dedupeParsedLiveRows', () => {
  it('keeps the first row for a repeated phone and lists later ones as duplicates', () => {
    const { unique, duplicates, duplicateCount } = dedupeParsedLiveRows([
      {
        name: 'Ada',
        phone: '+919876543210',
        email: '',
        data: {},
        sheetRowIndex: 2,
      },
      {
        name: 'Neha',
        phone: '+919876543210',
        email: '',
        data: {},
        sheetRowIndex: 3,
      },
      {
        name: 'Gokul',
        phone: '+919876543211',
        email: '',
        data: {},
        sheetRowIndex: 4,
      },
    ]);
    expect(unique.map((row) => row.name)).toEqual(['Ada', 'Gokul']);
    expect(duplicates.map((row) => row.name)).toEqual(['Neha']);
    expect(duplicateCount).toBe(1);
  });
});

describe('mapSheetValuesToLiveRows', () => {
  it('maps headers via column mapping and skips invalid phones', () => {
    const { rows, skippedInvalid } = mapSheetValuesToLiveRows({
      values: [
        ['Full Name', 'Phone Number', 'City'],
        ['Ada', '9876543210', 'Mumbai'],
        ['Bad', '123', 'Pune'],
        ['Neha', '+91 98765 43211', 'Delhi'],
      ],
      columnMapping: [
        { field: 'name', column: 'Full Name' },
        { field: 'phone', column: 'Phone Number' },
        { field: 'city', column: 'City' },
      ],
    });

    expect(skippedInvalid).toBe(1);
    expect(rows).toEqual([
      {
        name: 'Ada',
        phone: '+919876543210',
        email: '',
        data: { city: 'Mumbai' },
        sheetRowIndex: 2,
      },
      {
        name: 'Neha',
        phone: '+919876543211',
        email: '',
        data: { city: 'Delhi' },
        sheetRowIndex: 4,
      },
    ]);
  });
});

describe('live row upsert + webhook status', () => {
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
    await VocallabsLiveRowModel.deleteMany({});
  });

  it('lists duplicate phones with status duplicate and does not redial them', async () => {
    const first = await upsertLiveSheetRows({
      organizationId: 'org1',
      sheetId: 'sheet1',
      agentId: 'agent1',
      rows: [
        {
          name: 'Ada',
          phone: '+919876543210',
          email: '',
          data: { city: 'Mumbai' },
          sheetRowIndex: 2,
        },
      ],
    });
    expect(first.inserted).toHaveLength(1);
    expect(first.inserted[0]?.callStatus).toBe('');

    const second = await upsertLiveSheetRows({
      organizationId: 'org1',
      sheetId: 'sheet1',
      agentId: 'agent1',
      rows: [
        {
          name: 'Ada Updated',
          phone: '+919876543210',
          email: '',
          data: { city: 'Pune' },
          sheetRowIndex: 5,
        },
        {
          name: 'Neha',
          phone: '+919876543211',
          email: '',
          data: {},
          sheetRowIndex: 6,
        },
      ],
    });

    expect(second.inserted.map((row) => row.phone)).toEqual([
      '+919876543210',
      '+919876543211',
    ]);
    expect(second.inserted[0]?.callStatus).toBe('duplicate');
    expect(second.inserted[1]?.callStatus).toBe('');
    expect(second.skippedDuplicates).toBe(1);
    const count = await VocallabsLiveRowModel.countDocuments({
      organizationId: 'org1',
      sheetId: 'sheet1',
    });
    expect(count).toBe(3);
  });

  it('updates call response on the matching live row', async () => {
    await VocallabsLiveRowModel.create({
      organizationId: 'org1',
      sheetId: 'sheet1',
      agentId: 'agent1',
      name: 'Ada',
      phone: '+919876543210',
      callStatus: 'call initiated',
      callId: 'call-1',
      callStartedAt: new Date(),
    });

    const updated = await setLiveRowCallStatus({
      phone: '+91 98765 43210',
      status: 'Completed',
      callId: 'call-1',
      queueId: 'q-1',
      summary: 'Interested in the role',
      durationSeconds: 42,
      answers: [{ key: 'outcome', value: 'Interested' }],
      messages: [{ role: 'agent', content: 'Hello', createdAt: '2026-01-01' }],
    });

    expect(updated).toMatchObject({
      organizationId: 'org1',
      sheetId: 'sheet1',
      callStatus: 'Completed',
    });

    const row = await VocallabsLiveRowModel.findOne({ phone: '+919876543210' }).lean();
    expect(row?.callSummary).toBe('Interested in the role');
    expect(row?.callOutcome).toBe('Interested');
    expect(row?.callDurationSeconds).toBe(42);
    expect(row?.callAnswers?.[0]).toMatchObject({ key: 'outcome', value: 'Interested' });
  });

  it('does not overwrite another org row when matching by phone', async () => {
    await VocallabsLiveRowModel.create({
      organizationId: 'org-other',
      sheetId: 'sheet-other',
      agentId: 'agent-other',
      name: 'Other',
      phone: '+919876543210',
      callStatus: 'Completed',
      callId: 'old-call',
      callOutcome: 'Interested',
      callStartedAt: new Date(Date.now() - 60_000),
    });
    await VocallabsLiveRowModel.create({
      organizationId: 'org1',
      sheetId: 'sheet1',
      agentId: 'agent1',
      name: 'Ada',
      phone: '+919876543210',
      callStatus: 'call initiated',
      callId: '',
      callStartedAt: new Date(),
    });

    const updated = await setLiveRowCallStatus({
      phone: '+919876543210',
      status: 'Completed',
      callId: 'call-new',
      queueId: 'q-2',
      organizationId: 'org1',
      summary: 'Done',
    });

    expect(updated?.organizationId).toBe('org1');
    const other = await VocallabsLiveRowModel.findOne({
      organizationId: 'org-other',
      phone: '+919876543210',
    }).lean();
    expect(other?.callStatus).toBe('Completed');
    expect(other?.callId).toBe('old-call');
    expect(other?.callSummary || '').toBe('');
  });
});
