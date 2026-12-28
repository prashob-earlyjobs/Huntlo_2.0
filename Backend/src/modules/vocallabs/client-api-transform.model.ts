import mongoose from 'mongoose';

/**
 * Per-scope mapping from source call fields → client JSON keys.
 * Scope resolution (most specific wins):
 *   1. organizationId + agentId
 *   2. organizationId + '' (org default)
 *   3. '' + '' (global default)
 * Legacy docs with key:'default' are treated as global.
 */
const clientApiTransformSchema = new mongoose.Schema(
  {
    /**
     * Unique scope key for Mongo compatibility with the legacy unique index.
     * `default` | `org:<orgId>` | `org:<orgId>:agent:<agentId>`
     */
    key: { type: String, required: true, trim: true, maxlength: 160, unique: true },
    organizationId: {
      type: String,
      required: true,
      trim: true,
      maxlength: 40,
      default: '',
      index: true,
    },
    /** Empty string = org-wide (or global when organizationId is also empty). */
    agentId: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
      default: '',
      index: true,
    },
    /**
     * Map of client output field → source path.
     * Source paths use dotted keys against the internal call record, e.g. `callId`, `summary`.
     */
    fieldMap: {
      type: Map,
      of: String,
      default: () =>
        new Map([
          ['callId', 'callId'],
          ['status', 'status'],
          ['phone', 'phone'],
          ['summary', 'summary'],
          ['transcript', 'transcript'],
          ['recordingUrl', 'recordingUrl'],
          ['duration', 'duration'],
          ['endedAt', 'endedAt'],
          ['agentId', 'agentId'],
        ]),
    },
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
  },
  { timestamps: true, collection: 'vocallabs_client_api_transforms' }
);

clientApiTransformSchema.index(
  { organizationId: 1, agentId: 1 },
  { unique: true }
);

export type ClientApiTransformDocument = mongoose.Document &
  mongoose.InferSchemaType<typeof clientApiTransformSchema> & {
    _id: mongoose.Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
  };

export const ClientApiTransformModel = (mongoose.models.ClientApiTransform ??
  mongoose.model(
    'ClientApiTransform',
    clientApiTransformSchema
  )) as mongoose.Model<ClientApiTransformDocument>;

export const DEFAULT_CLIENT_API_FIELD_MAP: Record<string, string> = {
  callId: 'callId',
  status: 'status',
  phone: 'phone',
  summary: 'summary',
  transcript: 'transcript',
  recordingUrl: 'recordingUrl',
  duration: 'duration',
  endedAt: 'endedAt',
  agentId: 'agentId',
};
