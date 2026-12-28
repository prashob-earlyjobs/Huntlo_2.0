import mongoose from 'mongoose';

import type { EncryptedPayload } from '../../shared/encryption/cipher.js';

/**
 * A client's own Vocallabs account, created by the Huntlo team.
 * The email links it to a Huntlo organisation; the provider account id is what
 * identifies it afterwards. An organisation without a row cannot place calls.
 */
export type VocallabsAccountDocument = mongoose.Document & {
  _id: mongoose.Types.ObjectId;
  email: string;
  /** Login of the provider account, shown to admins only. Not used for linking. */
  voiceEmail: string;
  /** Empty until a verified owner with this email exists. */
  organizationId: string;
  ownerUserId: mongoose.Types.ObjectId | null;
  linkedAt: Date | null;
  providerAccountId: string;
  clientIdHint: string;
  encryptedCredentials: EncryptedPayload;
  /** Secret path segment of this account's post-call callback URL. */
  webhookKey: string;
  /** Set once an admin applies the callback to the account's agents. */
  callbackUrl: string;
  lastSyncedAt: Date | null;
  lastSyncError: string;
  createdBy: mongoose.Types.ObjectId | null;
  createdAt: Date;
  updatedAt: Date;
};

const encryptedPayloadSchema = new mongoose.Schema(
  {
    ciphertext: { type: String, required: true },
    iv: { type: String, required: true },
    authTag: { type: String, required: true },
    version: { type: Number, required: true, default: 1 },
  },
  { _id: false }
);

const vocallabsAccountSchema = new mongoose.Schema<VocallabsAccountDocument>(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, maxlength: 200 },
    voiceEmail: { type: String, default: '', lowercase: true, trim: true, maxlength: 200 },
    organizationId: { type: String, default: '', trim: true, maxlength: 40 },
    ownerUserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    linkedAt: { type: Date, default: null },
    providerAccountId: { type: String, required: true, unique: true, trim: true, maxlength: 120 },
    clientIdHint: { type: String, default: '', maxlength: 40 },
    encryptedCredentials: { type: encryptedPayloadSchema, required: true },
    webhookKey: { type: String, required: true, unique: true, maxlength: 80 },
    callbackUrl: { type: String, default: '', maxlength: 500 },
    lastSyncedAt: { type: Date, default: null },
    lastSyncError: { type: String, default: '', maxlength: 500 },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  },
  { timestamps: true, collection: 'vocallabs_accounts' }
);

// One account per organisation; unlinked rows share the empty value.
vocallabsAccountSchema.index(
  { organizationId: 1 },
  { unique: true, partialFilterExpression: { organizationId: { $gt: '' } } }
);

export const VocallabsAccountModel = (mongoose.models.VocallabsAccount ??
  mongoose.model<VocallabsAccountDocument>(
    'VocallabsAccount',
    vocallabsAccountSchema
  )) as mongoose.Model<VocallabsAccountDocument>;
