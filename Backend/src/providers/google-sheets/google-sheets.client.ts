/**
 * Google Sheets reader for Live AI Call sync.
 * Prefers Backend/secrets/gcs-service-account.json, then GCS_KEY_FILE / env / ADC.
 * Share the sheet with that service-account email (Viewer is enough).
 */
import fs from 'node:fs';
import path from 'node:path';
import { createSign } from 'node:crypto';

import { getEnv } from '../../config/env.js';

const SHEETS_SCOPE = 'https://www.googleapis.com/auth/spreadsheets.readonly';
const TOKEN_URL = 'https://oauth2.googleapis.com/token';
const DEFAULT_SA_RELATIVE_PATHS = [
  'secrets/gcs-service-account.json',
  'Backend/secrets/gcs-service-account.json',
] as const;

type ServiceAccount = {
  client_email: string;
  private_key: string;
};

let cachedToken: { accessToken: string; expiresAt: number } | null = null;

function resolveKeyFilePath(raw: string | undefined): string | null {
  const value = String(raw || '').trim();
  if (!value) return null;
  const absolute = path.isAbsolute(value) ? value : path.resolve(process.cwd(), value);
  if (!fs.existsSync(absolute)) {
    throw new Error(`Google Sheets key file not found: ${absolute}`);
  }
  return absolute;
}

/** Live AI Call Sheets: use the SA JSON already present under secrets/. */
function resolveDefaultSecretsKeyFile(): string | null {
  for (const relative of DEFAULT_SA_RELATIVE_PATHS) {
    const absolute = path.resolve(process.cwd(), relative);
    if (fs.existsSync(absolute) && fs.statSync(absolute).isFile()) {
      return absolute;
    }
  }
  return null;
}

function unwrapQuoted(value: string): string {
  let s = value.trim();
  if (
    (s.startsWith("'") && s.endsWith("'") && s.length >= 2) ||
    (s.startsWith('"') && s.endsWith('"') && s.length >= 2)
  ) {
    s = s.slice(1, -1).trim();
  }
  return s;
}

function looksLikeFilePath(value: string): boolean {
  if (!value || value.startsWith('{')) return false;
  return (
    value.endsWith('.json') ||
    value.includes('/') ||
    value.includes('\\') ||
    value.startsWith('.')
  );
}

function jsonShapeHint(value: string): string {
  const trimmed = value.trim();
  const head = trimmed.slice(0, 24).replace(/\s+/g, ' ');
  const tail = trimmed.slice(-12).replace(/\s+/g, ' ');
  return `len=${trimmed.length} starts=${JSON.stringify(head)} ends=${JSON.stringify(tail)}`;
}

function tryParseJsonObject(text: string): Record<string, unknown> | null {
  try {
    const parsed = JSON.parse(text) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
    return parsed as Record<string, unknown>;
  } catch {
    return null;
  }
}

function parseServiceAccountJson(raw: string, source: string): ServiceAccount {
  let text = unwrapQuoted(raw);

  // Allow setting the env to a key-file path (common mix-up with GCS_KEY_FILE).
  if (looksLikeFilePath(text)) {
    const keyFile = resolveKeyFilePath(text);
    if (keyFile) {
      text = unwrapQuoted(fs.readFileSync(keyFile, 'utf8'));
    }
  }

  let parsed = tryParseJsonObject(text);

  // Some hosts store the SA as base64 of the JSON.
  if (!parsed) {
    try {
      const decoded = Buffer.from(text, 'base64').toString('utf8').trim();
      if (decoded.startsWith('{')) {
        parsed = tryParseJsonObject(unwrapQuoted(decoded));
      }
    } catch {
      // ignore
    }
  }

  if (!parsed) {
    throw new Error(
      `${source} is not valid JSON (${jsonShapeHint(text)}). Use one-line raw JSON starting with {, or base64 of that JSON, or a .json file path.`
    );
  }

  const clientEmail = String(parsed.client_email || '').trim();
  const privateKey = String(parsed.private_key || '').replace(/\\n/g, '\n').trim();
  if (!clientEmail || !privateKey) {
    throw new Error(`${source} is missing client_email or private_key`);
  }
  return { client_email: clientEmail, private_key: privateKey };
}

function readGcpCredentialsJson(): string {
  const fromEnvSchema = getEnv().GCP_CREDENTIALS_JSON?.trim() || '';
  if (fromEnvSchema) return fromEnvSchema;
  return String(process.env.GCP_CREDENTIALS_JSON || '').trim();
}

export function isGoogleSheetsConfigured(): boolean {
  if (resolveDefaultSecretsKeyFile()) return true;
  if (readGcpCredentialsJson()) return true;
  const env = getEnv();
  if (env.GCS_KEY_FILE?.trim()) return true;
  if (env.GCS_CLIENT_EMAIL?.trim() && env.GCS_PRIVATE_KEY?.trim()) return true;
  return Boolean(process.env.GOOGLE_APPLICATION_CREDENTIALS?.trim());
}

/** Service-account email that must be shared on the Google Sheet (Viewer is enough). */
export function getGoogleSheetsServiceAccountEmail(): string | null {
  try {
    return loadServiceAccount().client_email || null;
  } catch {
    // Still try to surface email from JSON even if private_key is incomplete.
    const json = readGcpCredentialsJson();
    if (json) {
      try {
        const parsed = JSON.parse(json) as { client_email?: string };
        const email = String(parsed.client_email || '').trim();
        if (email) return email;
      } catch {
        // ignore
      }
    }
    const env = getEnv();
    if (env.GCS_CLIENT_EMAIL?.trim()) return env.GCS_CLIENT_EMAIL.trim();
    return null;
  }
}

/** Permission / share hint for sync errors shown in the Live AI Call UI. */
export function googleSheetsShareHint(): string {
  const saEmail = getGoogleSheetsServiceAccountEmail();
  return saEmail
    ? `Share the Google Sheet with ${saEmail} as Viewer, then sync again.`
    : 'Share the Google Sheet with the Huntlo service account as Viewer, then sync again.';
}

function loadServiceAccount(): ServiceAccount {
  // Prefer secrets/gcs-service-account.json (prod + local) so broken multi-line
  // GCP_CREDENTIALS_JSON in .env cannot block Live AI Call Sheets sync.
  const defaultSecrets = resolveDefaultSecretsKeyFile();
  if (defaultSecrets) {
    return parseServiceAccountJson(
      fs.readFileSync(defaultSecrets, 'utf8'),
      'secrets/gcs-service-account.json'
    );
  }

  const env = getEnv();
  const keyFile = resolveKeyFilePath(env.GCS_KEY_FILE);
  if (keyFile) {
    return parseServiceAccountJson(fs.readFileSync(keyFile, 'utf8'), 'GCS_KEY_FILE');
  }

  const gcpJson = readGcpCredentialsJson();
  if (gcpJson) {
    return parseServiceAccountJson(gcpJson, 'GCP_CREDENTIALS_JSON');
  }

  const clientEmail = env.GCS_CLIENT_EMAIL?.trim() || '';
  const privateKey = env.GCS_PRIVATE_KEY?.replace(/\\n/g, '\n').trim() || '';
  if (clientEmail && privateKey) {
    return { client_email: clientEmail, private_key: privateKey };
  }

  const adcPath = process.env.GOOGLE_APPLICATION_CREDENTIALS?.trim();
  if (adcPath) {
    const absolute = path.isAbsolute(adcPath) ? adcPath : path.resolve(process.cwd(), adcPath);
    return parseServiceAccountJson(fs.readFileSync(absolute, 'utf8'), 'GOOGLE_APPLICATION_CREDENTIALS');
  }

  throw new Error(
    'Google Sheets is not configured. Place secrets/gcs-service-account.json under the Backend cwd (or set GCS_KEY_FILE).'
  );
}

function base64url(input: Buffer | string): string {
  return Buffer.from(input)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

async function getAccessToken(): Promise<string> {
  const now = Date.now();
  if (cachedToken && cachedToken.expiresAt > now + 60_000) {
    return cachedToken.accessToken;
  }

  const sa = loadServiceAccount();
  const header = base64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claim = base64url(
    JSON.stringify({
      iss: sa.client_email,
      scope: SHEETS_SCOPE,
      aud: TOKEN_URL,
      iat: Math.floor(now / 1000),
      exp: Math.floor(now / 1000) + 3600,
    })
  );
  const unsigned = `${header}.${claim}`;
  const signer = createSign('RSA-SHA256');
  signer.update(unsigned);
  signer.end();
  const signature = base64url(signer.sign(sa.private_key));
  const assertion = `${unsigned}.${signature}`;

  const response = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion,
    }),
  });
  const body = (await response.json().catch(() => null)) as {
    access_token?: string;
    expires_in?: number;
    error?: string;
    error_description?: string;
  } | null;
  if (!response.ok || !body?.access_token) {
    throw new Error(
      body?.error_description || body?.error || `Google token exchange failed (${response.status})`
    );
  }
  cachedToken = {
    accessToken: body.access_token,
    expiresAt: now + (body.expires_in ?? 3600) * 1000,
  };
  return body.access_token;
}

/** Clear cached token (tests). */
export function clearGoogleSheetsTokenCache(): void {
  cachedToken = null;
}

export async function readGoogleSheetValues(input: {
  spreadsheetId: string;
  sheetTabName: string;
  range?: string;
}): Promise<string[][]> {
  const spreadsheetId = input.spreadsheetId.trim();
  const tab = input.sheetTabName.trim();
  if (!spreadsheetId || !tab) return [];

  const a1 = input.range?.trim() || `'${tab.replace(/'/g, "''")}'`;
  const url = new URL(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values/${encodeURIComponent(a1)}`
  );
  url.searchParams.set('majorDimension', 'ROWS');
  url.searchParams.set('valueRenderOption', 'UNFORMATTED_VALUE');

  const token = await getAccessToken();
  const response = await fetch(url, {
    method: 'GET',
    headers: { Accept: 'application/json', Authorization: `Bearer ${token}` },
  });
  const body = (await response.json().catch(() => null)) as {
    values?: unknown[][];
    error?: { message?: string; status?: string; code?: number };
  } | null;

  if (!response.ok) {
    const apiMessage = body?.error?.message || `Google Sheets read failed (${response.status})`;
    if (
      response.status === 403 ||
      response.status === 404 ||
      /permission|forbidden|not found|caller does not have/i.test(apiMessage)
    ) {
      throw new Error(`${apiMessage}. ${googleSheetsShareHint()}`);
    }
    throw new Error(apiMessage);
  }

  const values = Array.isArray(body?.values) ? body.values : [];
  return values.map((row) =>
    (Array.isArray(row) ? row : []).map((cell) => String(cell ?? '').trim())
  );
}
