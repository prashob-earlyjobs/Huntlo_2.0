import mongoose from 'mongoose';

const clientWebhookSchema = new mongoose.Schema(
  {
    organizationId: { type: String, required: true, trim: true, maxlength: 40, unique: true },
    url: { type: String, required: true, trim: true, maxlength: 2000 },
    enabled: { type: Boolean, default: true },
    signingSecret: { type: String, default: '', trim: true, maxlength: 120 },
    lastDeliveryStatus: {
      type: String,
      enum: ['', 'success', 'failed', 'skipped'],
      default: '',
    },
    lastDeliveryAt: { type: Date, default: null },
    lastDeliveryHttpStatus: { type: Number, default: null },
    lastDeliveryError: { type: String, default: '', maxlength: 500 },
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
  },
  { timestamps: true, collection: 'vocallabs_client_webhooks' }
);

export type ClientWebhookDocument = mongoose.Document &
  mongoose.InferSchemaType<typeof clientWebhookSchema> & {
    _id: mongoose.Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
  };

export const ClientWebhookModel = (mongoose.models.ClientWebhook ??
  mongoose.model('ClientWebhook', clientWebhookSchema)) as mongoose.Model<ClientWebhookDocument>;
