import { vi } from 'vitest';

import { runWithRyloCredentials } from '../../src/providers/rylo/rylo.auth-context.js';

const TEST_ACCOUNT = { clientId: 'client-1', clientSecret: 'secret-1' };

function jsonResponse(body: unknown) {
  return {
    ok: true,
    status: 200,
    json: async () => body,
  };
}

/** Answers token requests, then hands the rest to the test's fetch mock. */
export function stubRyloFetch(handler: (url: string, init?: RequestInit) => unknown) {
  const fetchMock = vi.fn(async (input: string | URL | Request, init?: RequestInit) => {
    const url = String(input instanceof Request ? input.url : input);
    if (url.includes('createAuthToken')) {
      return jsonResponse({ authToken: 'account-token', id: 'account-1', status: 'success' });
    }
    return handler(url, init);
  });
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

export function withTestAccount<T>(fn: () => Promise<T>): Promise<T> {
  return runWithRyloCredentials(TEST_ACCOUNT, fn);
}
