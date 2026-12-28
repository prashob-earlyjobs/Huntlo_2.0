import mongoose from 'mongoose';

const clientApiKeySchema = new mongoose.Schema(
  {
    organizationId: { type: String, required: true, trim: true, maxlength: 40 },
    keyHash: { type: String, required: true, trim: true, maxlength: 128 },
    keyPrefix: { type: String, required: true, trim: true, maxlength: 16 },
    lastFour: { type: String, required: true, trim: true, maxlength: 8 },
    label: { type: String, default: 'Default', trim: true, maxlength: 80 },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    revokedAt: { type: Date, default: null },
    lastUsedAt: { type: Date, default: null },
  },
  { timestamps: true, collection: 'vocallabs_client_api_keys' }
);

clientApiKeySchema.index({ keyHash: 1 }, { unique: true });
clientApiKeySchema.index(
  { organizationId: 1 },
  {
    unique: true,
    partialFilterExpression: { revokedAt: null },
  }
);

export type ClientApiKeyDocument = mongoose.Document &
  mongoose.InferSchemaType<typeof clientApiKeySchema> & {
    _id: mongoose.Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
  };

export const ClientApiKeyModel = (mongoose.models.ClientApiKey ??
  mongoose.model('ClientApiKey', clientApiKeySchema)) as mongoose.Model<ClientApiKeyDocument>;
