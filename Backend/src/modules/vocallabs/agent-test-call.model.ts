import mongoose from 'mongoose';

const agentTestCallSchema = new mongoose.Schema(
  {
    organizationId: { type: String, default: '', trim: true, maxlength: 40, index: true },
    agentId: { type: String, required: true, trim: true, maxlength: 80, index: true },
    phone: { type: String, default: '', trim: true, maxlength: 40, index: true },
    callId: { type: String, default: '', trim: true, maxlength: 80, index: true },
    prospectId: { type: String, default: '', trim: true, maxlength: 80 },
    source: { type: String, default: 'user', trim: true, maxlength: 20 },
    callStatus: { type: String, default: '', trim: true, maxlength: 40 },
    callSummary: { type: String, default: '', maxlength: 8000 },
    callDurationSeconds: { type: Number, default: null },
    callRecordingUrl: { type: String, default: '', maxlength: 2000 },
    callAnswers: {
      type: [
        {
          key: { type: String, default: '' },
          value: { type: String, default: '' },
        },
      ],
      default: [],
    },
    callMessages: {
      type: [
        {
          role: { type: String, default: '' },
          content: { type: String, default: '' },
          createdAt: { type: String, default: '' },
        },
      ],
      default: [],
    },
  },
  { timestamps: true, collection: 'vocallabs_agent_test_calls' }
);

agentTestCallSchema.index({ phone: 1, createdAt: -1 });

export type AgentTestCallDocument = mongoose.Document &
  mongoose.InferSchemaType<typeof agentTestCallSchema> & {
    _id: mongoose.Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
  };

export const AgentTestCallModel = (mongoose.models.AgentTestCall ??
  mongoose.model('AgentTestCall', agentTestCallSchema)) as mongoose.Model<AgentTestCallDocument>;
