import mongoose from 'mongoose';

import { decryptJson } from '../integrations/credentials.js';
import { UserIntegrationModel } from '../integrations/user-integration.model.js';
import type { RyloCredentialOverride } from '../../providers/rylo/rylo.auth-context.js';

/**
 * Resolve Live Outbound Voice Client ID/Secret for an organization.
 * Returns null when the org has no connected integration (caller should use env).
 */
export async function resolveLiveOutboundCredentials(
  organizationId: string
): Promise<RyloCredentialOverride | null> {
  const orgId = organizationId.trim();
  if (!orgId || !mongoose.isValidObjectId(orgId)) return null;

  const doc = await UserIntegrationModel.findOne({
    organizationId: orgId,
    provider: 'live-outbound',
    status: { $in: ['connected', 'needs_attention', 'testing'] },
  })
    .sort({ updatedAt: -1 })
    .lean();

  if (!doc) return null;

  const credentials = decryptJson(doc.encryptedCredentials);
  const clientId = String(credentials?.clientId || '').trim();
  const clientSecret = String(credentials?.clientSecret || '').trim();
  if (!clientId || !clientSecret) return null;

  return { clientId, clientSecret };
}
