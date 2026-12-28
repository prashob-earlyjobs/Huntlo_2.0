import { afterEach, describe, expect, it, vi } from 'vitest';

import { createRyloAuthToken } from '../src/providers/rylo/rylo.auth.js';
import { RYLO_CREATE_AUTH_TOKEN_URL } from '../src/providers/rylo/rylo.config.js';

describe('createRyloAuthToken', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  const keys = { clientId: 'client-1', clientSecret: 'secret-1' };

  it('posts the client id and secret and returns the token', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        status: 'success',
        auth_token: 'token-abc',
        id: 'account-9',
      }),
    });
    vi.stubGlobal('fetch', fetchMock);

    const token = await createRyloAuthToken(keys);

    expect(token).toEqual({
      authToken: 'token-abc',
      id: 'account-9',
      status: 'success',
    });
    expect(fetchMock).toHaveBeenCalledWith(RYLO_CREATE_AUTH_TOKEN_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({ clientId: 'client-1', clientSecret: 'secret-1' }),
    });
  });

  it('reads the camelCase authToken field the calling provider returns', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        affectedRows: 1,
        authToken: 'token-live',
        expiresIn: 3600,
        id: 'account-9',
      }),
    });
    vi.stubGlobal('fetch', fetchMock);

    const token = await createRyloAuthToken(keys);

    expect(token.authToken).toBe('token-live');
    expect(token.id).toBe('account-9');
  });

  it('retries a 502 from the token service and keeps the next token', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: false,
        status: 502,
        json: async () => null,
      })
      .mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: async () => ({ authToken: 'token-live', id: 'account-9' }),
      });
    vi.stubGlobal('fetch', fetchMock);

    const token = await createRyloAuthToken(keys);

    expect(token.authToken).toBe('token-live');
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('does not retry when the token service rejects the credentials', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      status: 401,
      json: async () => ({ message: 'unauthorized' }),
    });
    vi.stubGlobal('fetch', fetchMock);

    await expect(createRyloAuthToken(keys)).rejects.toThrow('Rylo auth failed (401)');
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('refuses to call Rylo when credentials are missing', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    await expect(createRyloAuthToken()).rejects.toThrow(
      'Outbound voice Client ID and Client Secret are not configured'
    );
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
