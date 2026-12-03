import mongoose, { type Document, type Model, Schema } from 'mongoose';

export const BLOG_LEAD_INTENTS = ['job', 'hiring', 'others'] as const;
export type BlogLeadIntent = (typeof BLOG_LEAD_INTENTS)[number];

export type BlogLeadDocument = Document & {
  name: string;
  email: string;
  phone: string;
  phoneDigits: string;
  blogSlug: string;
  intent: BlogLeadIntent;
  createdAt: Date;
  updatedAt: Date;
};

const blogLeadSchema = new Schema<BlogLeadDocument>(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 200 },
    phone: { type: String, required: true, trim: true, maxlength: 20 },
    phoneDigits: { type: String, required: true, trim: true, maxlength: 15, index: true },
    blogSlug: { type: String, required: true, trim: true, maxlength: 200, index: true },
    intent: { type: String, enum: BLOG_LEAD_INTENTS, required: true, index: true },
  },
  { timestamps: true }
);

blogLeadSchema.index({ createdAt: -1 });
blogLeadSchema.index({ email: 1, createdAt: -1 });

export const BlogLeadModel = (mongoose.models.BlogLead ??
  mongoose.model<BlogLeadDocument>('BlogLead', blogLeadSchema)) as Model<BlogLeadDocument>;
