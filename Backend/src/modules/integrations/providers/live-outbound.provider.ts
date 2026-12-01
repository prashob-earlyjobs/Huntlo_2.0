import { createRyloAuthToken } from '../../../providers/rylo/rylo.auth.js';
import type { VoiceProvider } from './types.js';

function readClientPair(body: Record<string, unknown>): {
  clientId: string;
  clientSecret: string;
} {
  return {
    clientId: String(body.clientId || body.client_id || '').trim(),
    clientSecret: String(body.clientSecret || body.client_secret || '').trim(),
  };
}

function maskClientId(clientId: string): string {
  if (clientId.length <= 8) return '••••';
  return `${clientId.slice(0, 4)}…${clientId.slice(-4)}`;
}

export const liveOutboundProvider: VoiceProvider = {
  id: 'live-outbound',

  async connect(_ctx, body) {
    const { clientId, clientSecret } = readClientPair(body);
    if (!clientId || !clientSecret) {
      throw Object.assign(new Error('Client ID and Client Secret are required.'), {
        statusCode: 400,
      });
    }

    let auth;
    try {
      auth = await createRyloAuthToken({ clientId, clientSecret });
    } catch (error) {
      const message =
        error instanceof Error && error.message
          ? error.message
          : 'Could not verify these credentials.';
      throw Object.assign(new Error(message), { statusCode: 400 });
    }

    return {
      mode: 'connected',
      message: 'Live Outbound Voice connected',
      tokens: {
        // Do not store the short-lived bearer as accessToken — dial remints from Client ID/Secret.
        accessToken: null,
        refreshToken: null,
        displayName: 'Live Outbound Voice',
        providerAccountId: auth.id || clientId,
        scopes: ['voice', 'live-outbound'],
        credentials: { clientId, clientSecret },
        config: {
          hasClientId: true,
          clientIdHint: maskClientId(clientId),
          outboundAccountHint: auth.id ? maskClientId(auth.id) : null,
        },
      },
    };
  },

  async test(ctx) {
    const clientId = String(ctx.credentials?.clientId || '').trim();
    const clientSecret = String(ctx.credentials?.clientSecret || '').trim();
    if (!clientId || !clientSecret) {
      return { ok: false, message: 'Live Outbound Voice is not connected.' };
    }
    try {
      const auth = await createRyloAuthToken({ clientId, clientSecret });
      return {
        ok: true,
        message: auth.id
          ? `Connected. Account ${maskClientId(auth.id)}.`
          : 'Connected. Credentials verified.',
        // Avoid generic `accountId` — shared test() writes that into zohoAccountId.
        details: { outboundAccountHint: auth.id ? maskClientId(auth.id) : null },
      };
    } catch (error) {
      return {
        ok: false,
        message: error instanceof Error ? error.message : 'Credential test failed',
      };
    }
  },
};
