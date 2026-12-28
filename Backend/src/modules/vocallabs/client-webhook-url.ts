import { lookup } from 'node:dns/promises';
import { isIP } from 'node:net';

import { AppError } from '../../shared/errors/app-error.js';

function ipv4Parts(address: string): number[] | null {
  const parts = address.split('.');
  if (parts.length !== 4) return null;
  const nums = parts.map((part) => Number(part));
  if (nums.some((part) => !Number.isInteger(part) || part < 0 || part > 255)) return null;
  return nums;
}

export function isPrivateOrLocalAddress(address: string): boolean {
  const value = address.trim().toLowerCase().replace(/^\[|\]$/g, '');
  if (!value) return true;
  if (value === 'localhost' || value.endsWith('.localhost') || value.endsWith('.local')) return true;

  const mapped = value.startsWith('::ffff:') ? value.slice('::ffff:'.length) : value;
  const v4 = ipv4Parts(mapped);
  if (v4) {
    const [a, b] = v4;
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b !== undefined && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b !== undefined && b >= 64 && b <= 127) return true;
    if (a !== undefined && a >= 224) return true;
    return false;
  }

  if (isIP(value) === 6) {
    if (value === '::' || value === '::1') return true;
    if (value.startsWith('fc') || value.startsWith('fd')) return true;
    if (value.startsWith('fe8') || value.startsWith('fe9') || value.startsWith('fea') || value.startsWith('feb')) {
      return true;
    }
    if (value.startsWith('ff')) return true;
  }
  return false;
}

export function parseWebhookUrl(value: string): URL {
  let url: URL;
  try {
    url = new URL(value.trim());
  } catch {
    throw AppError.validation('Webhook URL must be a valid http(s) URL', [
      { path: 'url', message: 'Invalid URL' },
    ]);
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') {
    throw AppError.validation('Webhook URL must be a valid http(s) URL', [
      { path: 'url', message: 'Invalid URL' },
    ]);
  }
  if (url.username || url.password) {
    throw AppError.validation('Webhook URL cannot include credentials', [
      { path: 'url', message: 'Credentials are not allowed' },
    ]);
  }
  if (isPrivateOrLocalAddress(url.hostname)) {
    throw AppError.validation('Webhook URL cannot point to a private or local address', [
      { path: 'url', message: 'Private or local addresses are not allowed' },
    ]);
  }
  return url;
}

/** Rejects hosts that resolve to private, loopback, or link-local addresses. */
export async function assertPublicWebhookUrl(value: string): Promise<URL> {
  const url = parseWebhookUrl(value);
  if (isIP(url.hostname.replace(/^\[|\]$/g, ''))) return url;
  let addresses: Array<{ address: string }>;
  try {
    addresses = await lookup(url.hostname, { all: true });
  } catch {
    throw AppError.validation('Webhook URL host could not be resolved', [
      { path: 'url', message: 'Host could not be resolved' },
    ]);
  }
  if (!addresses.length || addresses.some((entry) => isPrivateOrLocalAddress(entry.address))) {
    throw AppError.validation('Webhook URL cannot point to a private or local address', [
      { path: 'url', message: 'Private or local addresses are not allowed' },
    ]);
  }
  return url;
}
