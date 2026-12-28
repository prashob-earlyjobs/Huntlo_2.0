import mongoose from 'mongoose';

const vocallabsLiveRowSchema = new mongoose.Schema(
  {
    organizationId: { type: String, required: true, trim: true, maxlength: 40, index: true },
    sheetId: { type: String, required: true, trim: true, maxlength: 40, index: true },
    agentId: { type: String, required: true, trim: true, maxlength: 80 },
    name: { type: String, default: '', trim: true, maxlength: 120 },
    phone: { type: String, required: true, trim: true, maxlength: 20 },
    email: { type: String, default: '', trim: true, maxlength: 200 },
    data: { type: Map, of: String, default: {} },
    sheetRowIndex: { type: Number, default: null },
    /** Empty = not dialed yet. `duplicate` = listed from sheet, never dialed. */
    callStatus: { type: String, default: '', trim: true, maxlength: 40 },
    callOutcome: { type: String, default: '', trim: true, maxlength: 80 },
    callId: { type: String, default: '', trim: true, maxlength: 80 },
    queueId: { type: String, default: '', trim: true, maxlength: 80 },
    prospectId: { type: String, default: '', trim: true, maxlength: 80 },
    callSummary: { type: String, default: '', maxlength: 8000 },
    callDurationSeconds: { type: Number, default: null },
    callRecordingUrl: { type: String, default: '', maxlength: 2000 },
    callStartedAt: { type: Date, default: null },
    dialSkippedReason: { type: String, default: '', trim: true, maxlength: 120 },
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
  { timestamps: true, collection: 'vocallabs_live_rows' }
);

/** One portal row per sheet line; same phone may appear again as callStatus=duplicate. */
vocallabsLiveRowSchema.index(
  { organizationId: 1, sheetId: 1, sheetRowIndex: 1 },
  { unique: true }
);
vocallabsLiveRowSchema.index({ organizationId: 1, sheetId: 1, phone: 1 });
vocallabsLiveRowSchema.index({ organizationId: 1, sheetId: 1, createdAt: -1 });
vocallabsLiveRowSchema.index({ organizationId: 1, callStatus: 1, createdAt: -1 });
vocallabsLiveRowSchema.index({ phone: 1, callStatus: 1 });

export type VocallabsLiveRowDocument = mongoose.Document &
  mongoose.InferSchemaType<typeof vocallabsLiveRowSchema> & {
    _id: mongoose.Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
  };

export const VocallabsLiveRowModel = (mongoose.models.VocallabsLiveRow ??
  mongoose.model(
    'VocallabsLiveRow',
    vocallabsLiveRowSchema
  )) as mongoose.Model<VocallabsLiveRowDocument>;
