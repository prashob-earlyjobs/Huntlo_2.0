import { getLogger } from '../../config/logger.js';
import {
  googleSheetsShareHint,
  isGoogleSheetsConfigured,
  readGoogleSheetValues,
} from '../../providers/google-sheets/google-sheets.client.js';
import { createRyloTestContact, RyloRequestError } from '../../providers/rylo/index.js';
import { AppError } from '../../shared/errors/app-error.js';
import { getLiveAgent } from './live-agents.service.js';
import {
  accountHasAgent,
  callingAccountRequired,
  getAccountForOrganization,
  runInAccount,
} from './vocallabs-account.service.js';
import { mapSheetValuesToLiveRows } from './live-sheet-mapping.js';
import {
  getLiveRow,
  listPendingDialRows,
  markLiveRowDialInitiated,
  markLiveRowDialSkipped,
  upsertLiveSheetRows,
  type LiveRow,
} from './live-rows.service.js';
import {
  getLiveSheet,
  listActiveLiveSheets,
  markLiveSheetSynced,
  type LiveSheet,
} from './live-sheets.service.js';

const logger = () => getLogger().child({ component: 'vocallabs-live-sheet-sync' });

/** Live calls use only the organisation's calling account. */
async function liveDialerFor(
  organizationId: string,
  agentId: string
): Promise<<T>(fn: () => Promise<T>) => Promise<T>> {
  const account = await getAccountForOrganization(organizationId);
  if (!account) throw callingAccountRequired();
  if (!(await accountHasAgent(account, agentId))) {
    throw AppError.validation('This agent is not in your calling account.');
  }
  return (fn) => runInAccount(account, fn);
}

export type LiveSheetSyncResult = {
  sheetId: string;
  inserted: number;
  skippedDuplicates: number;
  skippedInvalid: number;
  dialed: number;
  dialFailed: number;
  error?: string;
};

function valuesForDial(row: LiveRow, requiredFields: string[]): Record<string, string> {
  const values: Record<string, string> = {
    name: row.name,
    ...row.data,
  };
  if (row.email) values.email = row.email;
  // Always include required mapped fields when present on the row.
  for (const field of requiredFields) {
    if (field === 'phone') continue;
    if (field === 'name') {
      values.name = row.name;
      continue;
    }
    if (!values[field] && row.data[field]) values[field] = row.data[field];
  }
  return values;
}

export async function dialPendingLiveRows(input: {
  organizationId: string;
  sheet: LiveSheet;
  limit?: number;
}): Promise<{ dialed: number; dialFailed: number }> {
  const agent = await getLiveAgent(input.organizationId, input.sheet.agentId);
  if (!agent || !agent.enabledForLive || agent.status !== 'Active') {
    return { dialed: 0, dialFailed: 0 };
  }

  const pending = await listPendingDialRows({
    organizationId: input.organizationId,
    sheetId: input.sheet.id,
    limit: input.limit ?? 25,
  });

  let dialed = 0;
  let dialFailed = 0;

  let dialer: Awaited<ReturnType<typeof liveDialerFor>> | null = null;
  const dialRow = async (row: (typeof pending)[number]) => {
    dialer ??= await liveDialerFor(input.organizationId, input.sheet.agentId);
    return dialer(() =>
      createRyloTestContact({
        agentId: input.sheet.agentId,
        phone: row.phone,
        values: valuesForDial(row, agent.requiredFields), matchNormalizedKeys: true,
      })
    );
  };

  for (const row of pending) {
    if (!(await getLiveSheet(input.organizationId, input.sheet.id))) break;
    try {
      const result = await dialRow(row);
      await markLiveRowDialInitiated({
        rowId: row.id,
        prospectId: result.prospectId,
        callId: result.callId,
      });
      dialed += 1;
    } catch (error) {
      dialFailed += 1;
      const message =
        error instanceof RyloRequestError
          ? error.message
          : error instanceof Error
            ? error.message
            : 'Dial failed';
      await markLiveRowDialSkipped({
        rowId: row.id,
        reason: message.slice(0, 120),
      });
      logger().warn(
        { sheetId: input.sheet.id, rowId: row.id, err: message },
        'live dial failed'
      );
    }
  }

  return { dialed, dialFailed };
}

export async function retryLiveRowDial(input: {
  organizationId: string;
  rowId: string;
}): Promise<{ row: LiveRow; dialed: boolean }> {
  const row = await getLiveRow(input.organizationId, input.rowId);
  if (!row) throw AppError.notFound('Live call not found');

  const status = row.callStatus.trim().toLowerCase();
  if (status !== 'failed') {
    throw AppError.validation('Only failed calls can be retried.');
  }

  const sheet = await getLiveSheet(input.organizationId, row.sheetId);
  if (!sheet || !sheet.active) {
    throw AppError.validation('The sheet for this call is not active.');
  }

  const agent = await getLiveAgent(input.organizationId, sheet.agentId);
  if (!agent || !agent.enabledForLive || agent.status !== 'Active') {
    throw AppError.validation('The agent for this call is not available for live dialing.');
  }

  try {
    const dialer = await liveDialerFor(input.organizationId, sheet.agentId);
    const result = await dialer(() =>
      createRyloTestContact({
        agentId: sheet.agentId,
        phone: row.phone,
        values: valuesForDial(row, agent.requiredFields), matchNormalizedKeys: true,
      })
    );
    const updated = await markLiveRowDialInitiated({
      rowId: row.id,
      prospectId: result.prospectId,
      callId: result.callId,
    });
    if (!updated) throw AppError.notFound('Live call not found');
    return { row: updated, dialed: true };
  } catch (error) {
    if (error instanceof AppError) throw error;
    const message =
      error instanceof RyloRequestError
        ? error.message
        : error instanceof Error
          ? error.message
          : 'Dial failed';
    await markLiveRowDialSkipped({
      rowId: row.id,
      reason: message.slice(0, 120),
    });
    logger().warn(
      { sheetId: sheet.id, rowId: row.id, err: message },
      'live dial retry failed'
    );
    throw AppError.validation(message.slice(0, 200));
  }
}

export async function syncLiveSheet(input: {
  organizationId: string;
  sheet: LiveSheet;
  dial?: boolean;
}): Promise<LiveSheetSyncResult> {
  const base: LiveSheetSyncResult = {
    sheetId: input.sheet.id,
    inserted: 0,
    skippedDuplicates: 0,
    skippedInvalid: 0,
    dialed: 0,
    dialFailed: 0,
  };

  if (!isGoogleSheetsConfigured()) {
    const error = 'Google Sheets credentials are not configured';
    await markLiveSheetSynced({ sheetId: input.sheet.id, error });
    return { ...base, error };
  }

  try {
    const values = await readGoogleSheetValues({
      spreadsheetId: input.sheet.spreadsheetId,
      sheetTabName: input.sheet.sheetTabName,
    });
    if (!(await getLiveSheet(input.organizationId, input.sheet.id))) return base;
    const mapped = mapSheetValuesToLiveRows({
      values,
      columnMapping: input.sheet.columnMapping,
    });
    const upserted = await upsertLiveSheetRows({
      organizationId: input.organizationId,
      sheetId: input.sheet.id,
      agentId: input.sheet.agentId,
      rows: mapped.rows,
    });

    base.inserted = upserted.inserted.length;
    base.skippedDuplicates = upserted.skippedDuplicates;
    base.skippedInvalid = mapped.skippedInvalid;

    if (input.dial !== false) {
      const dialResult = await dialPendingLiveRows({
        organizationId: input.organizationId,
        sheet: input.sheet,
      });
      base.dialed = dialResult.dialed;
      base.dialFailed = dialResult.dialFailed;
    }

    await markLiveSheetSynced({ sheetId: input.sheet.id });
    return base;
  } catch (error) {
    let message = error instanceof Error ? error.message : 'Sheet sync failed';
    if (/permission|not found|forbidden|403|caller does not have/i.test(message)) {
      const hint = googleSheetsShareHint();
      if (!message.includes(hint) && !/@.+\.iam\.gserviceaccount\.com/i.test(message)) {
        message = `${message} ${hint}`;
      }
    }
    await markLiveSheetSynced({ sheetId: input.sheet.id, error: message });
    logger().warn({ sheetId: input.sheet.id, err: message }, 'live sheet sync failed');
    return { ...base, error: message };
  }
}

export async function syncAllActiveLiveSheets(): Promise<{
  processed: number;
  results: LiveSheetSyncResult[];
}> {
  const sheets = await listActiveLiveSheets();
  const results: LiveSheetSyncResult[] = [];
  for (const sheet of sheets) {
    const result = await syncLiveSheet({
      organizationId: sheet.organizationId,
      sheet,
      dial: true,
    });
    results.push(result);
  }
  return { processed: results.length, results };
}
