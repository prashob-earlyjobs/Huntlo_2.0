import mongoose from 'mongoose';

const clientWebhookDeliverySchema = new mongoose.Schema(
  {
    organizationId: { type: String, default: '', trim: true, maxlength: 40, index: true },
    callId: { type: String, default: '', trim: true, maxlength: 80, index: true },
    webhookUrl: { type: String, default: '', trim: true, maxlength: 2000 },
    status: {
      type: String,
      enum: ['success', 'failed', 'skipped'],
      required: true,
    },
    httpStatus: { type: Number, default: null },
    error: { type: String, default: '', maxlength: 1000 },
    attemptCount: { type: Number, default: 1 },
    payload: { type: mongoose.Schema.Types.Mixed, default: null },
    /** Provider recording URL kept internally so the Huntlo recording link can load it. */
    sourceRecordingUrl: { type: String, default: '', maxlength: 2000 },
    deliveredAt: { type: Date, default: Date.now },
  },
  { timestamps: true, collection: 'vocallabs_client_webhook_deliveries' }
);

clientWebhookDeliverySchema.index({ organizationId: 1, deliveredAt: -1 });
clientWebhookDeliverySchema.index({ callId: 1, organizationId: 1 });

export type ClientWebhookDeliveryDocument = mongoose.Document &
  mongoose.InferSchemaType<typeof clientWebhookDeliverySchema> & {
    _id: mongoose.Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
  };

export const ClientWebhookDeliveryModel = (mongoose.models.ClientWebhookDelivery ??
  mongoose.model(
    'ClientWebhookDelivery',
    clientWebhookDeliverySchema
  )) as mongoose.Model<ClientWebhookDeliveryDocument>;
