import mongoose from 'mongoose';

const columnMappingSchema = new mongoose.Schema(
  {
    field: { type: String, required: true, trim: true, maxlength: 80 },
    column: { type: String, required: true, trim: true, maxlength: 120 },
  },
  { _id: false }
);

const vocallabsLiveSheetSchema = new mongoose.Schema(
  {
    organizationId: { type: String, required: true, trim: true, maxlength: 40, index: true },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    displayName: { type: String, default: '', trim: true, maxlength: 120 },
    sheetUrl: { type: String, required: true, trim: true, maxlength: 500 },
    spreadsheetId: { type: String, required: true, trim: true, maxlength: 120 },
    sheetTabName: { type: String, required: true, trim: true, maxlength: 120 },
    agentId: { type: String, required: true, trim: true, maxlength: 80 },
    columnMapping: { type: [columnMappingSchema], default: [] },
    active: { type: Boolean, default: true },
    lastSyncedAt: { type: Date, default: null },
    lastSyncError: { type: String, default: '', maxlength: 1000 },
  },
  { timestamps: true, collection: 'vocallabs_live_sheets' }
);

vocallabsLiveSheetSchema.index({ organizationId: 1, spreadsheetId: 1, sheetTabName: 1 }, { unique: true });
vocallabsLiveSheetSchema.index({ active: 1, lastSyncedAt: 1 });

export type VocallabsLiveSheetDocument = mongoose.Document &
  mongoose.InferSchemaType<typeof vocallabsLiveSheetSchema> & {
    _id: mongoose.Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
  };

export const VocallabsLiveSheetModel = (mongoose.models.VocallabsLiveSheet ??
  mongoose.model(
    'VocallabsLiveSheet',
    vocallabsLiveSheetSchema
  )) as mongoose.Model<VocallabsLiveSheetDocument>;
