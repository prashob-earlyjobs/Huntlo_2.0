import { normalizeLivePhone } from './live-phone.js';
import type { LiveSheetColumnMapping } from './live-sheets.service.js';
import type { ParsedLiveSheetRow } from './live-rows.service.js';

export type MappedSheetParseResult = {
  rows: ParsedLiveSheetRow[];
  skippedInvalid: number;
};

function headerIndexMap(headerRow: string[]): Map<string, number> {
  const map = new Map<string, number>();
  headerRow.forEach((cell, index) => {
    const key = cell.trim().toLowerCase();
    if (key && !map.has(key)) map.set(key, index);
  });
  return map;
}

/**
 * Map raw Google Sheet values (first row = headers) into live-call rows
 * using the saved column mapping. Invalid phones are skipped.
 */
export function mapSheetValuesToLiveRows(input: {
  values: string[][];
  columnMapping: LiveSheetColumnMapping[];
}): MappedSheetParseResult {
  const values = input.values;
  if (values.length < 2) return { rows: [], skippedInvalid: 0 };

  const headers = values[0] ?? [];
  const headerIndex = headerIndexMap(headers);
  const mapping = input.columnMapping
    .map((row) => ({
      field: row.field.trim().toLowerCase(),
      column: row.column.trim(),
    }))
    .filter((row) => row.field && row.column);

  const fieldToIndex = new Map<string, number>();
  for (const row of mapping) {
    const index = headerIndex.get(row.column.toLowerCase());
    if (typeof index === 'number') fieldToIndex.set(row.field, index);
  }

  const phoneIndex = fieldToIndex.get('phone');
  const nameIndex = fieldToIndex.get('name');
  if (typeof phoneIndex !== 'number' || typeof nameIndex !== 'number') {
    return { rows: [], skippedInvalid: 0 };
  }

  const rows: ParsedLiveSheetRow[] = [];
  let skippedInvalid = 0;

  for (let i = 1; i < values.length; i += 1) {
    const cells = values[i] ?? [];
    const phoneRaw = String(cells[phoneIndex] ?? '').trim();
    const name = String(cells[nameIndex] ?? '').trim();
    const phone = phoneRaw ? normalizeLivePhone(phoneRaw) : null;
    if (!phone || !name) {
      if (phoneRaw || name) skippedInvalid += 1;
      continue;
    }

    const data: Record<string, string> = {};
    let email = '';
    for (const [field, index] of fieldToIndex.entries()) {
      if (field === 'phone' || field === 'name') continue;
      const value = String(cells[index] ?? '').trim().slice(0, 500);
      if (!value) continue;
      if (field === 'email') {
        email = value.slice(0, 200);
        continue;
      }
      data[field] = value;
    }

    rows.push({
      name: name.slice(0, 120),
      phone,
      email,
      data,
      sheetRowIndex: i + 1,
    });
  }

  return { rows, skippedInvalid };
}
