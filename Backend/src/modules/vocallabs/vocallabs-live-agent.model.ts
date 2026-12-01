import mongoose from 'mongoose';

const vocallabsLiveAgentSchema = new mongoose.Schema(
  {
    organizationId: { type: String, required: true, trim: true, maxlength: 40, index: true },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    agentId: { type: String, required: true, trim: true, maxlength: 80 },
    name: { type: String, required: true, trim: true, maxlength: 120 },
    requiredFields: {
      type: [{ type: String, trim: true, maxlength: 80 }],
      default: ['name', 'phone'],
    },
    enabledForLive: { type: Boolean, default: true },
    status: {
      type: String,
      enum: ['Active', 'Inactive'],
      default: 'Active',
      trim: true,
      maxlength: 20,
    },
  },
  { timestamps: true, collection: 'vocallabs_live_agents' }
);

vocallabsLiveAgentSchema.index({ organizationId: 1, agentId: 1 }, { unique: true });
vocallabsLiveAgentSchema.index({ organizationId: 1, enabledForLive: 1, status: 1 });

export type VocallabsLiveAgentDocument = mongoose.Document &
  mongoose.InferSchemaType<typeof vocallabsLiveAgentSchema> & {
    _id: mongoose.Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
  };

export const VocallabsLiveAgentModel = (mongoose.models.VocallabsLiveAgent ??
  mongoose.model(
    'VocallabsLiveAgent',
    vocallabsLiveAgentSchema
  )) as mongoose.Model<VocallabsLiveAgentDocument>;
