/** Shared phone helpers for calling provider live-call ingest and dialing. */

export function phoneDigits(value: string): string {
  return String(value || '').replace(/\D/g, '');
}

export function phonesMatch(a: string, b: string): boolean {
  const left = phoneDigits(a);
  const right = phoneDigits(b);
  if (!left || !right) return false;
  return left === right || left.endsWith(right) || right.endsWith(left);
}

/** Normalize to E.164-ish +91 for 10-digit Indian numbers; otherwise +digits. */
export function normalizeLivePhone(value: string): string | null {
  let digits = phoneDigits(value);
  if (!digits) return null;
  if (digits.startsWith('00')) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  if (digits.length === 10) digits = `91${digits}`;
  if (digits.length === 12 && digits.startsWith('91')) return `+${digits}`;
  if (digits.length >= 8 && digits.length <= 15) return `+${digits}`;
  return null;
}

export function phoneDedupeKey(value: string): string {
  return phoneDigits(value);
}
