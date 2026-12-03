import { AppError } from '../../shared/errors/app-error.js';
import { normalizePhone } from '../../shared/validation/phone.js';
import { BlogLeadModel, type BlogLeadIntent } from './blog-lead.model.js';
import type { CreateBlogLeadInput } from './blog-lead.validation.js';

const INTENT_LABELS: Record<BlogLeadIntent, string> = {
  job: 'Job',
  hiring: 'Hiring',
  others: 'Others',
};

/** Prefer readable spacing for admin table (e.g. +91 8592929642). */
function toDisplayPhone(phone: string): string {
  if (phone.startsWith('+91') && phone.length > 3) {
    return `+91 ${phone.slice(3)}`;
  }
  const match = phone.match(/^(\+[1-9]\d{0,3})(\d{6,})$/);
  if (!match) return phone;
  return `${match[1]} ${match[2]}`;
}

function toLeadDto(row: {
  _id: unknown;
  name: string;
  email: string;
  phone: string;
  blogSlug: string;
  intent: BlogLeadIntent;
  createdAt?: Date;
}) {
  return {
    id: String(row._id),
    name: row.name,
    email: row.email,
    phone: toDisplayPhone(row.phone),
    blogSlug: row.blogSlug,
    intent: row.intent,
    intentLabel: INTENT_LABELS[row.intent] ?? 'N/A',
    createdAt: row.createdAt instanceof Date ? row.createdAt.toISOString() : null,
  };
}

export async function createBlogLead(input: CreateBlogLeadInput) {
  let phone: string;
  try {
    phone = normalizePhone(input.phone);
  } catch {
    throw AppError.badRequest('Enter a valid phone number.');
  }

  const digits = phone.replace(/\D/g, '');
  if (digits.length < 8 || digits.length > 15) {
    throw AppError.badRequest('Enter a valid phone number.');
  }

  const record = await BlogLeadModel.create({
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    phone,
    phoneDigits: digits,
    blogSlug: input.blogSlug.trim().toLowerCase(),
    intent: input.intent,
  });

  return toLeadDto(record.toObject());
}

export async function listBlogLeads(query: {
  page: number;
  limit: number;
  q?: string;
}) {
  const clauses: Record<string, unknown>[] = [];
  const search = query.q?.trim();
  if (search) {
    const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const pattern = new RegExp(escaped, 'i');
    clauses.push({
      $or: [
        { name: pattern },
        { email: pattern },
        { phone: pattern },
        { blogSlug: pattern },
        { intent: pattern },
      ],
    });
  }

  const filter = clauses.length === 0 ? {} : clauses[0]!;
  const page = query.page;
  const limit = query.limit;
  const [rows, total] = await Promise.all([
    BlogLeadModel.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    BlogLeadModel.countDocuments(filter),
  ]);

  return {
    items: rows.map((row) => toLeadDto(row)),
    total,
    page,
    limit,
    totalPages: Math.max(1, Math.ceil(total / limit)),
  };
}
