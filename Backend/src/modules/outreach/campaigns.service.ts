import { randomUUID } from 'node:crypto';

import mongoose from 'mongoose';

import { overlayHcgGmailOverallAiStatus, countHcgGmailOverviewStats } from '../conversations/hcg-gmail-overlay.js';
import { overlayHcgZohoOverallAiStatus, countHcgZohoOverviewStats } from '../conversations/hcg-zoho-overlay.js';
import { overlayHcgOutlookOverallAiStatus, countHcgOutlookOverviewStats } from '../conversations/hcg-outlook-overlay.js';
import { overlayHcgWhatsappOverallAiStatus, countHcgWhatsappOverviewStats } from '../conversations/hcg-whatsapp-overlay.js';
import { overlayHcgHunarOverallAiStatus, countHcgHunarOverviewStats } from '../conversations/hcg-hunar-overlay.js';
import { overlayHcgZyvkaOverallAiStatus, countHcgZyvkaOverviewStats } from '../conversations/hcg-zyvka-overlay.js';
import { resolveCampaignEmailVendor } from '../conversations/campaign-email-vendor.js';
import { emitOutreachCampaignUpdated } from '../../realtime/events.js';
import { getLogger } from '../../config/logger.js';
import { AppError } from '../../shared/errors/app-error.js';
import { escapeRegex } from '../../shared/validation/regex.js';
import { JobModel } from '../jobs/job.model.js';
import { SavedCandidateModel } from '../candidates/saved-candidate.model.js';
import { lookupProfilePictures } from '../candidates/pool.service.js';
import { ScreeningCandidateModel } from '../screening/screening-candidate.model.js';
import { VoiceCallModel } from '../voice/voice-call.model.js';
import { UserModel } from '../auth/user.model.js';
import { OrganizationMemberModel } from '../organizations/member.model.js';
import {
  CampaignJobModel,
} from './campaign-job.model.js';
import {
  OutreachCampaignModel,
  defaultChannelConfig,
  defaultStats,
  type CampaignSequenceStep,
  type OutreachCampaignDocument,
  type CampaignStatus,
} from './campaign.model.js';
import {
  OutreachEnrollmentModel,
  type EnrollmentStatus,
  type StopReason,
} from './enrollment.model.js';
import { recordCampaignActivity, CampaignActivityModel } from './campaign-activity.model.js';
import { isOptedOut, validateCampaignLaunch, assertCampaignTypeConsistency } from './campaign-validate.js';
import {
  enrichCampaignContactsForLaunch,
  enqueueSourcingSessionLaunch,
  sourcingSessionIdFromLabel,
} from './campaign-launch-reveal.js';
import { compileBuilderToCampaign } from './compile-builder.js';
import {
  enrichEnrollmentRowsWithAnswerMedia,
  enrichGmailQuestionsWithAnswerMedia,
} from './enrollment-answer-media.js';
import {
  BullOutreachJobModel,
  cancelJobsForCampaign,
  cancelJobsForEnrollment,
  scheduleJob,
} from '../../bull-outreach/index.js';
import type {
  audienceBodySchema,
  createCampaignSchema,
  listCampaignsQuerySchema,
  listEnrollmentsQuerySchema,
  removeAudienceBodySchema,
  updateCampaignSchema,
} from './campaign.validation.js';
import type { z } from 'zod';

type CreateInput = z.infer<typeof createCampaignSchema>;
type UpdateInput = z.infer<typeof updateCampaignSchema>;
type ListQuery = z.infer<typeof listCampaignsQuerySchema>;
type AudienceInput = z.infer<typeof audienceBodySchema>;
type RemoveAudienceInput = z.infer<typeof removeAudienceBodySchema>;
type ListEnrollmentsQuery = z.infer<typeof listEnrollmentsQuerySchema>;

function mergeChannelConfig(
  base: ReturnType<typeof defaultChannelConfig>,
  patch?: CreateInput['channelConfig']
) {
  if (!patch) return base;
  return {
    email: { ...base.email, ...(patch.email || {}) },
    whatsapp: { ...base.whatsapp, ...(patch.whatsapp || {}) },
    ai_voice: { ...base.ai_voice, ...(patch.ai_voice || {}) },
    timezone: patch.timezone || base.timezone,
    sendWindow: { ...base.sendWindow, ...(patch.sendWindow || {}) },
  };
}

function normalizeSteps(steps?: CreateInput['sequenceSteps']): CampaignSequenceStep[] {
  if (!steps?.length) return [];
  return steps.map((step, index) => ({
    id: step.id || `step-${index + 1}`,
    order: step.order ?? index,
    type: step.type,
    delayDays: step.delayDays ?? 0,
    delayUnit: step.delayUnit ?? 'days',
    templateId: step.templateId ?? null,
    subject: step.subject ?? null,
    body: step.body ?? null,
    introduction: step.introduction?.trim() || null,
    stopOnReply: step.stopOnReply ?? true,
    note: step.note ?? null,
    sendWindow: step.sendWindow
      ? {
          startHour: step.sendWindow.startHour,
          endHour: step.sendWindow.endHour,
          daysOfWeek: step.sendWindow.daysOfWeek,
          timezone: step.sendWindow.timezone ?? null,
        }
      : null,
    config: step.config || {},
  }));
}

function trimAiSummary(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const text = value.trim();
  return text || null;
}

async function loadEnrollmentAiSummaries(input: {
  organizationId: string;
  campaignId: string;
  rows: Array<{
    _id: unknown;
    candidateId: unknown;
    screeningState?: { screeningId?: unknown } | null;
  }>;
}): Promise<Map<string, string>> {
  const summaries = new Map<string, string>();
  if (input.rows.length === 0) return summaries;

  const enrollmentIds = input.rows.map((row) => row._id);
  const candidateIds = input.rows.map((row) => row.candidateId);
  const screeningIds = [
    ...new Set(
      input.rows
        .map((row) => row.screeningState?.screeningId)
        .filter((id): id is NonNullable<typeof id> => Boolean(id))
        .map(String)
        .filter((id) => mongoose.Types.ObjectId.isValid(id))
    ),
  ];
  const screeningObjectIds = screeningIds.map((id) => new mongoose.Types.ObjectId(id));

  const voiceMatch: Record<string, unknown>[] = [
    { enrollmentId: { $in: enrollmentIds } },
    { campaignId: input.campaignId, candidateId: { $in: candidateIds } },
  ];
  if (screeningObjectIds.length > 0) {
    voiceMatch.push({
      screeningId: { $in: screeningObjectIds },
      candidateId: { $in: candidateIds },
    });
  }

  const [voiceCalls, screeningRows] = await Promise.all([
    VoiceCallModel.find({
      organizationId: input.organizationId,
      $and: [
        { $or: voiceMatch },
        {
          $or: [
            { summaryText: { $nin: [null, ''] } },
            { 'callResult.summary': { $nin: [null, ''] } },
          ],
        },
      ],
    })
      .select('enrollmentId candidateId summaryText callResult.summary updatedAt')
      .sort({ updatedAt: -1 })
      .lean(),
    screeningObjectIds.length > 0
      ? ScreeningCandidateModel.find({
          organizationId: input.organizationId,
          screeningId: { $in: screeningObjectIds },
          candidateId: { $in: candidateIds },
          summary: { $nin: [null, ''] },
        })
          .select('enrollmentId candidateId screeningId summary')
          .lean()
      : Promise.resolve([]),
  ]);

  const voiceByEnrollment = new Map<string, string>();
  const voiceByCandidate = new Map<string, string>();
  for (const call of voiceCalls) {
    const text =
      trimAiSummary(call.summaryText) || trimAiSummary(call.callResult?.summary);
    if (!text) continue;
    if (call.enrollmentId) {
      const key = String(call.enrollmentId);
      if (!voiceByEnrollment.has(key)) voiceByEnrollment.set(key, text);
    }
    if (call.candidateId) {
      const key = String(call.candidateId);
      if (!voiceByCandidate.has(key)) voiceByCandidate.set(key, text);
    }
  }

  const screeningByEnrollment = new Map<string, string>();
  const screeningByPair = new Map<string, string>();
  for (const row of screeningRows) {
    const text = trimAiSummary(row.summary);
    if (!text) continue;
    if (row.enrollmentId) screeningByEnrollment.set(String(row.enrollmentId), text);
    screeningByPair.set(`${String(row.screeningId)}:${String(row.candidateId)}`, text);
  }

  for (const row of input.rows) {
    const enrollmentId = String(row._id);
    const candidateId = String(row.candidateId);
    const screeningId = row.screeningState?.screeningId
      ? String(row.screeningState.screeningId)
      : null;
    const text =
      screeningByEnrollment.get(enrollmentId) ||
      (screeningId ? screeningByPair.get(`${screeningId}:${candidateId}`) : null) ||
      voiceByEnrollment.get(enrollmentId) ||
      voiceByCandidate.get(candidateId) ||
      null;
    if (text) summaries.set(enrollmentId, text);
  }

  return summaries;
}

async function ownerName(userId: string): Promise<string> {
  const user = await UserModel.findById(userId).select('firstName lastName').lean();
  if (!user) return 'Unknown';
  return `${user.firstName} ${user.lastName}`.trim();
}

async function resolveOwnerUserId(
  organizationId: string,
  actorUserId: string,
  requestedOwnerUserId?: string | null
): Promise<string> {
  const ownerUserId = String(requestedOwnerUserId || actorUserId).trim();
  if (!mongoose.Types.ObjectId.isValid(ownerUserId)) {
    throw new AppError(400, 'INVALID_OWNER', 'Invalid campaign owner.');
  }
  const member = await OrganizationMemberModel.findOne({
    organizationId,
    userId: ownerUserId,
    status: { $in: ['active', 'invited'] },
  }).lean();
  if (!member) {
    throw new AppError(
      400,
      'OWNER_NOT_IN_ORG',
      'Campaign owner must be an active member of this organization.'
    );
  }
  return ownerUserId;
}

async function jobTitle(jobId: mongoose.Types.ObjectId | null): Promise<string | null> {
  if (!jobId) return null;
  const job = await JobModel.findById(jobId).select('title').lean();
  return job?.title ? String(job.title) : null;
}

/** People, not message rows. Empty ids are ignored. */
export function uniqueIdCount(ids: Iterable<unknown>): number {
  const seen = new Set<string>();
  for (const id of ids) {
    if (id == null) continue;
    const value = String(id).trim();
    if (!value || value === 'null' || value === 'undefined') continue;
    seen.add(value);
  }
  return seen.size;
}

function sentOutreachJobQuery(
  campaignId: mongoose.Types.ObjectId,
  enrollmentId?: mongoose.Types.ObjectId
) {
  return {
    campaignId,
    ...(enrollmentId ? { enrollmentId } : {}),
    status: 'done' as const,
    kind: { $in: ['send', 'followup'] as const },
    $or: [
      { 'details.delivery': 'sent' },
      {
        channel: { $in: ['email', 'whatsapp', 'ai_voice'] },
        'details.delivery': { $exists: false },
      },
    ],
  };
}

/** True once this enrollment already has a successful first send. Follow-ups should not recount them. */
export async function enrollmentAlreadyContacted(
  campaignId: string,
  enrollmentId: string
): Promise<boolean> {
  const campaignOid = new mongoose.Types.ObjectId(campaignId);
  const enrollmentOid = new mongoose.Types.ObjectId(enrollmentId);
  const [legacy, bull] = await Promise.all([
    CampaignJobModel.exists({
      campaignId: campaignOid,
      enrollmentId: enrollmentOid,
      status: 'succeeded',
      'result.delivery': 'sent',
    }),
    BullOutreachJobModel.exists(sentOutreachJobQuery(campaignOid, enrollmentOid)),
  ]);
  return Boolean(legacy || bull);
}

function recomputeStatsFromCounts(counts: Record<string, number>) {
  const stats = defaultStats();
  stats.enrolled = Object.values(counts).reduce((a, b) => a + b, 0);
  stats.pending = counts.pending || 0;
  stats.active = (counts.active || 0) + (counts.waiting || 0);
  stats.replies = counts.replied || 0;
  stats.qualified = counts.qualified || 0;
  stats.stopped = (counts.stopped || 0) + (counts.opted_out || 0);
  stats.failed = counts.failed || 0;
  stats.completed = counts.completed || 0;
  return stats;
}

export async function refreshCampaignStats(campaignId: string) {
  const oid = new mongoose.Types.ObjectId(campaignId);
  const rows = await OutreachEnrollmentModel.aggregate<{ _id: string; count: number }>([
    { $match: { campaignId: oid } },
    { $group: { _id: '$status', count: { $sum: 1 } } },
  ]);
  const counts: Record<string, number> = {};
  for (const row of rows) counts[row._id] = row.count;
  const stats = recomputeStatsFromCounts(counts);

  // Enrollment status flips to `stopped` after stopOnReply, so count replies/interest
  // from replyState (and qualification) rather than status alone.
  const [replyTruth] = await OutreachEnrollmentModel.aggregate<{
    replies: number;
    interested: number;
    qualified: number;
  }>([
    { $match: { campaignId: oid } },
    {
      $group: {
        _id: null,
        replies: {
          $sum: {
            $cond: [
              {
                $or: [
                  { $eq: ['$replyState.hasReply', true] },
                  { $eq: ['$hasReply', true] },
                  { $eq: ['$status', 'replied'] },
                ],
              },
              1,
              0,
            ],
          },
        },
        interested: {
          $sum: {
            $cond: [
              {
                $or: [
                  { $eq: ['$replyState.disposition', 'interested'] },
                  { $eq: ['$replyDisposition', 'interested'] },
                  { $eq: ['$status', 'interested'] },
                ],
              },
              1,
              0,
            ],
          },
        },
        qualified: {
          $sum: {
            $cond: [
              {
                $or: [
                  { $eq: ['$status', 'qualified'] },
                  { $eq: ['$qualificationState.status', 'qualified'] },
                ],
              },
              1,
              0,
            ],
          },
        },
      },
    },
  ]);
  stats.replies = replyTruth?.replies || 0;
  stats.interested = replyTruth?.interested || 0;
  stats.qualified = replyTruth?.qualified || counts.qualified || 0;

  const hcgStats = await countHcgGmailOverviewStats(campaignId);
  const hcgZohoStats = await countHcgZohoOverviewStats(campaignId);
  const hcgOutlookStats = await countHcgOutlookOverviewStats(campaignId);
  const hcgWaStats = await countHcgWhatsappOverviewStats(campaignId);
  const hcgHunarStats = await countHcgHunarOverviewStats(campaignId);
  const hcgZyvkaStats = await countHcgZyvkaOverviewStats(campaignId);
  stats.replies = Math.max(
    stats.replies,
    hcgStats.replies,
    hcgZohoStats.replies,
    hcgOutlookStats.replies,
    hcgWaStats.replies,
    hcgHunarStats.replies,
    hcgZyvkaStats.replies
  );
  stats.interested = Math.max(
    stats.interested,
    hcgStats.interested,
    hcgZohoStats.interested,
    hcgOutlookStats.interested,
    hcgWaStats.interested,
    hcgHunarStats.interested,
    hcgZyvkaStats.interested
  );
  stats.qualified = Math.max(
    stats.qualified,
    hcgStats.qualified,
    hcgZohoStats.qualified,
    hcgOutlookStats.qualified,
    hcgWaStats.qualified,
    hcgHunarStats.qualified,
    hcgZyvkaStats.qualified
  );

  // Contacted and Delivered are people, not messages. A follow-up to the same
  // enrollment must not add another contact. Count distinct enrollments across
  // legacy CampaignJob rows and BullMQ send/follow-up jobs.
  const [legacyEnrollmentIds, bullEnrollmentIds] = await Promise.all([
    CampaignJobModel.distinct('enrollmentId', {
      campaignId: oid,
      status: 'succeeded',
      'result.delivery': 'sent',
    }),
    BullOutreachJobModel.distinct('enrollmentId', sentOutreachJobQuery(oid)),
  ]);
  const sentCount = uniqueIdCount([...legacyEnrollmentIds, ...bullEnrollmentIds]);
  stats.sent = sentCount;
  stats.delivered = sentCount;

  const campaign = await OutreachCampaignModel.findById(campaignId);
  if (!campaign) return stats;
  campaign.stats = stats;
  campaign.markModified('stats');
  await campaign.save();
  return stats;
}

export function toSafeCampaign(
  doc: OutreachCampaignDocument,
  extras: { ownerName: string; relatedJobTitle: string | null }
) {
  const channels: string[] = [];
  if (doc.channelConfig?.email?.enabled) channels.push('email');
  if (doc.channelConfig?.whatsapp?.enabled) channels.push('whatsapp');
  if (doc.channelConfig?.ai_voice?.enabled) channels.push('ai_voice');
  // Infer from sequence if channel toggles empty
  if (channels.length === 0) {
    for (const step of doc.sequenceSteps || []) {
      if (step.type === 'email' || step.type === 'whatsapp' || step.type === 'ai_voice') {
        if (!channels.includes(step.type)) channels.push(step.type);
      }
    }
  }

  return {
    id: String(doc._id),
    organizationId: String(doc.organizationId),
    ownerUserId: String(doc.ownerUserId),
    ownerName: extras.ownerName,
    jobId: doc.jobId ? String(doc.jobId) : null,
    relatedJobTitle: extras.relatedJobTitle,
    name: doc.name,
    description: doc.description,
    objective: doc.objective ?? null,
    sourceModule: doc.sourceModule,
    campaignType: doc.campaignType,
    status: doc.status,
    candidateSource: doc.candidateSource,
    channelConfig: doc.channelConfig,
    channels,
    sequenceSteps: doc.sequenceSteps,
    qualificationConfig: doc.qualificationConfig,
    schedulingConfig: doc.schedulingConfig,
    stats: doc.stats,
    scheduledAt: doc.scheduledAt?.toISOString() ?? null,
    launchedAt: doc.launchedAt?.toISOString() ?? null,
    pausedAt: doc.pausedAt?.toISOString() ?? null,
    completedAt: doc.completedAt?.toISOString() ?? null,
    version: doc.version,
    lastValidation: doc.lastValidation,
    createdAt: doc.createdAt.toISOString(),
    updatedAt: doc.updatedAt.toISOString(),
  };
}

async function loadCampaign(organizationId: string, id: string) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError(400, 'INVALID_ID', 'Invalid campaign id.');
  }
  const doc = await OutreachCampaignModel.findOne({
    _id: id,
    organizationId,
    deletedAt: null,
  });
  if (!doc) throw new AppError(404, 'CAMPAIGN_NOT_FOUND', 'Campaign not found.');
  return doc;
}

async function assertEditable(doc: OutreachCampaignDocument) {
  if (['completed', 'cancelled'].includes(doc.status)) {
    throw new AppError(400, 'CAMPAIGN_LOCKED', `Cannot edit a ${doc.status} campaign.`);
  }
}

function contactAvailability(candidate: {
  email?: string | null;
  phone?: string | null;
  tags?: string[];
  customFields?: Record<string, unknown> | null;
}) {
  return {
    email: Boolean(candidate.email),
    phone: Boolean(candidate.phone),
    optedOut: isOptedOut(candidate),
  };
}

async function enqueueFirstJobs(campaign: OutreachCampaignDocument, enrollmentIds: string[]) {
  if (!campaign.sequenceSteps.length) return;
  const first = [...campaign.sequenceSteps].sort((a, b) => a.order - b.order)[0];
  if (!first) return;
  const channel =
    first.type === 'email' || first.type === 'scheduling_link'
      ? 'email'
      : first.type === 'whatsapp'
        ? 'whatsapp'
        : first.type === 'ai_voice'
          ? 'ai_voice'
          : null;

  const { processBullJob } = await import('../../bull-outreach/process-job.js');
  const log = getLogger().child({ component: 'campaign-launch-send' });
  const campaignId = String(campaign._id);

  for (const enrollmentId of enrollmentIds) {
    const job = await scheduleJob({
      kind: 'send',
      channel,
      organizationId: String(campaign.organizationId),
      campaignId,
      enrollmentId,
      stepId: first.id,
      runAt: new Date(),
    });
    if (!job) continue;

    // Claim so the worker cron cannot also pick this first send.
    const claimed = await BullOutreachJobModel.findOneAndUpdate(
      { _id: job._id, status: 'pending' },
      { $set: { status: 'running' } },
      { new: true }
    );
    if (!claimed) continue;

    try {
      log.info(
        { campaignId, enrollmentId, jobId: String(job._id), stepType: first.type },
        'Sending first sequence step on launch (no worker wait)'
      );
      await processBullJob(String(job._id));
    } catch (error) {
      log.warn(
        { err: error, campaignId, enrollmentId, jobId: String(job._id) },
        'Launch send failed'
      );
    }
  }
}

function channelFromStepType(
  type: string
): 'email' | 'whatsapp' | 'ai_voice' | null {
  if (type === 'email' || type === 'scheduling_link') return 'email';
  if (type === 'whatsapp') return 'whatsapp';
  if (type === 'ai_voice') return 'ai_voice';
  return null;
}

/** Re-queue each enrollment at its current sequence step (not always step 0). */
async function enqueueResumeJobs(
  campaign: OutreachCampaignDocument,
  enrollments: Array<{
    _id: { toHexString(): string };
    currentStepIndex: number;
    nextActionAt?: Date | null;
  }>
) {
  const ordered = [...campaign.sequenceSteps].sort((a, b) => a.order - b.order);
  if (!ordered.length) return;

  const now = new Date();
  for (const enrollment of enrollments) {
    const index = Math.min(
      Math.max(0, enrollment.currentStepIndex || 0),
      ordered.length - 1
    );
    const step = ordered[index];
    if (!step) continue;
    const runAt =
      enrollment.nextActionAt && enrollment.nextActionAt > now
        ? enrollment.nextActionAt
        : now;
    await scheduleJob({
      kind: runAt > now ? 'followup' : 'send',
      channel: channelFromStepType(step.type),
      organizationId: String(campaign.organizationId),
      campaignId: String(campaign._id),
      enrollmentId: enrollment._id.toHexString(),
      stepId: step.id,
      runAt,
    });
  }
}

export const campaignsService = {
  async list(organizationId: string, query: ListQuery) {
    const filter: Record<string, unknown> = { organizationId, deletedAt: null };
    if (query.status) filter.status = query.status;
    if (query.sourceModule) filter.sourceModule = query.sourceModule;
    if (query.jobId) filter.jobId = query.jobId;
    if (query.q) filter.name = { $regex: escapeRegex(query.q), $options: 'i' };
    if (query.channel) {
      filter.$or = [
        { [`channelConfig.${query.channel}.enabled`]: true },
        { 'sequenceSteps.type': query.channel },
      ];
    }

    const skip = (query.page - 1) * query.limit;
    const [docs, total] = await Promise.all([
      OutreachCampaignModel.find(filter).sort({ createdAt: -1 }).skip(skip).limit(query.limit),
      OutreachCampaignModel.countDocuments(filter),
    ]);

    const items = await Promise.all(
      docs.map(async (doc) =>
        toSafeCampaign(doc, {
          ownerName: await ownerName(String(doc.ownerUserId)),
          relatedJobTitle: await jobTitle(doc.jobId),
        })
      )
    );

    return {
      items,
      pagination: {
        page: query.page,
        limit: query.limit,
        total,
        totalPages: Math.max(1, Math.ceil(total / query.limit)),
      },
    };
  },

  async get(organizationId: string, id: string) {
    const doc = await loadCampaign(organizationId, id);
    // Heal overview counters from enrollments/jobs so UI stays accurate.
    await refreshCampaignStats(id).catch(() => undefined);
    const refreshed = await OutreachCampaignModel.findById(id);
    const campaign = refreshed || doc;
    return toSafeCampaign(campaign, {
      ownerName: await ownerName(String(campaign.ownerUserId)),
      relatedJobTitle: await jobTitle(campaign.jobId),
    });
  },

  async create(organizationId: string, userId: string, input: CreateInput) {
    if (input.jobId) {
      const job = await JobModel.findOne({
        _id: input.jobId,
        organizationId,
        deletedAt: null,
      }).lean();
      if (!job) throw new AppError(400, 'JOB_NOT_FOUND', 'Linked job not found.');
    }

    const campaignType = input.campaignType || 'multi_channel';
    const channelConfig = mergeChannelConfig(defaultChannelConfig(), input.channelConfig);
    const sequenceSteps = normalizeSteps(input.sequenceSteps);

    // Multi-channel: auto-enable channels referenced by the sequence.
    // Single-channel: do not widen — validation enforces exactly one channel.
    if (campaignType === 'multi_channel') {
      for (const step of sequenceSteps) {
        if (step.type === 'email' || step.type === 'scheduling_link') {
          channelConfig.email.enabled = true;
        }
        if (step.type === 'whatsapp') channelConfig.whatsapp.enabled = true;
        if (step.type === 'ai_voice') channelConfig.ai_voice.enabled = true;
      }
    }

    assertCampaignTypeConsistency({
      campaignType,
      channelConfig,
      sequenceSteps,
    });

    const ownerUserId = await resolveOwnerUserId(
      organizationId,
      userId,
      input.ownerUserId
    );

    const doc = await OutreachCampaignModel.create({
      organizationId,
      ownerUserId,
      jobId: input.jobId || null,
      name: input.name,
      description: input.description ?? null,
      objective: input.objective ?? null,
      sourceModule: input.sourceModule || 'outreach',
      campaignType,
      status: 'draft',
      candidateSource: {
        type: input.candidateSource?.type || 'manual',
        listId: input.candidateSource?.listId ?? null,
        jobId: input.candidateSource?.jobId ?? null,
        candidateIds: input.candidateSource?.candidateIds || [],
        label: input.candidateSource?.label ?? null,
      },
      channelConfig,
      sequenceSteps,
      qualificationConfig: input.qualificationConfig || {
        enabled: false,
        questions: [],
        aiReplyEnabled: false,
      },
      schedulingConfig: input.schedulingConfig || {
        enabled: false,
        provider: null,
        eventTypeUri: null,
        messageTemplateId: null,
      },
      stats: defaultStats(),
      version: 1,
    });

    await recordCampaignActivity({
      organizationId,
      campaignId: String(doc._id),
      actorUserId: userId,
      type: 'campaign.created',
      title: 'Campaign created',
      detail: doc.name,
    });

    void import('../admin/email-templates.service.js')
      .then(({ emailTemplatesService }) =>
        emailTemplatesService.onCampaignDraftCreated({
          userId: ownerUserId,
          campaignId: String(doc._id),
        })
      )
      .catch(() => undefined);

    return toSafeCampaign(doc, {
      ownerName: await ownerName(ownerUserId),
      relatedJobTitle: await jobTitle(doc.jobId),
    });
  },

  async update(organizationId: string, userId: string, id: string, input: UpdateInput) {
    const doc = await loadCampaign(organizationId, id);
    await assertEditable(doc);
    if (doc.status === 'running') {
      // Allow limited edits while running? User said PATCH — allow sequence only when paused/draft/scheduled
      throw new AppError(400, 'CAMPAIGN_RUNNING', 'Pause the campaign before editing.');
    }

    if (input.name !== undefined) doc.name = input.name;
    if (input.description !== undefined) doc.description = input.description;
    if (input.objective !== undefined) doc.objective = input.objective;
    if (input.ownerUserId !== undefined) {
      doc.ownerUserId = new mongoose.Types.ObjectId(
        await resolveOwnerUserId(organizationId, userId, input.ownerUserId)
      );
    }
    if (input.jobId !== undefined) doc.jobId = input.jobId ? new mongoose.Types.ObjectId(input.jobId) : null;
    if (input.campaignType !== undefined) doc.campaignType = input.campaignType;
    if (input.sourceModule !== undefined) doc.sourceModule = input.sourceModule;
    if (input.candidateSource !== undefined) {
      doc.candidateSource = {
        type: input.candidateSource.type || doc.candidateSource.type,
        listId: input.candidateSource.listId ?? doc.candidateSource.listId,
        jobId: input.candidateSource.jobId ?? doc.candidateSource.jobId,
        candidateIds: input.candidateSource.candidateIds || doc.candidateSource.candidateIds,
        label: input.candidateSource.label ?? doc.candidateSource.label,
      };
    }
    if (input.channelConfig !== undefined) {
      doc.channelConfig = mergeChannelConfig(doc.channelConfig as ReturnType<typeof defaultChannelConfig>, input.channelConfig);
    }
    if (input.sequenceSteps !== undefined) {
      doc.sequenceSteps = normalizeSteps(input.sequenceSteps);
    }
    if (input.qualificationConfig !== undefined) {
      doc.qualificationConfig = {
        enabled: input.qualificationConfig.enabled,
        questions: input.qualificationConfig.questions,
        aiReplyEnabled: input.qualificationConfig.aiReplyEnabled ?? true,
        takeoverCondition: input.qualificationConfig.takeoverCondition ?? null,
        autoScreening: input.qualificationConfig.autoScreening ?? false,
        autoScreeningModality:
          input.qualificationConfig.autoScreeningModality === 'video'
            ? 'video'
            : 'voice',
        autoWhatsAppAfterQualification:
          input.qualificationConfig.autoWhatsAppAfterQualification ?? false,
        hiringFlowId: input.qualificationConfig.hiringFlowId ?? null,
        autoWhatsAppTemplateId:
          input.qualificationConfig.autoWhatsAppTemplateId ?? null,
      };
    }
    if (input.schedulingConfig !== undefined) {
      doc.schedulingConfig = {
        enabled: input.schedulingConfig.enabled,
        provider: input.schedulingConfig.provider ?? null,
        eventTypeUri: input.schedulingConfig.eventTypeUri ?? null,
        messageTemplateId: input.schedulingConfig.messageTemplateId ?? null,
      };
    }

    if (doc.campaignType === 'multi_channel' && input.sequenceSteps !== undefined) {
      const cfg = doc.channelConfig as ReturnType<typeof defaultChannelConfig>;
      for (const step of doc.sequenceSteps) {
        if (step.type === 'email' || step.type === 'scheduling_link') cfg.email.enabled = true;
        if (step.type === 'whatsapp') cfg.whatsapp.enabled = true;
        if (step.type === 'ai_voice') cfg.ai_voice.enabled = true;
      }
      doc.channelConfig = cfg;
    }

    assertCampaignTypeConsistency({
      campaignType: doc.campaignType,
      channelConfig: doc.channelConfig,
      sequenceSteps: doc.sequenceSteps,
    });

    doc.version += 1;
    await doc.save();

    await recordCampaignActivity({
      organizationId,
      campaignId: id,
      actorUserId: userId,
      type: 'campaign.updated',
      title: 'Campaign updated',
    });

    return toSafeCampaign(doc, {
      ownerName: await ownerName(String(doc.ownerUserId)),
      relatedJobTitle: await jobTitle(doc.jobId),
    });
  },

  async remove(organizationId: string, userId: string, id: string) {
    const doc = await loadCampaign(organizationId, id);
    if (doc.status === 'running') {
      throw new AppError(400, 'CAMPAIGN_RUNNING', 'Cancel or pause before deleting.');
    }
    doc.deletedAt = new Date();
    doc.status = 'cancelled';
    doc.cancelledAt = new Date();
    await doc.save();
    await CampaignJobModel.updateMany(
      { campaignId: doc._id, status: { $in: ['queued', 'queued_v2', 'leased', 'running'] } },
      { $set: { status: 'cancelled' } }
    );
    await cancelJobsForCampaign(String(doc._id));
    await recordCampaignActivity({
      organizationId,
      campaignId: id,
      actorUserId: userId,
      type: 'campaign.deleted',
      title: 'Campaign deleted',
    });
    return { deleted: true, id };
  },

  async addAudience(organizationId: string, userId: string, id: string, input: AudienceInput) {
    const doc = await loadCampaign(organizationId, id);
    await assertEditable(doc);

    const uniqueIds = [...new Set(input.candidateIds)];
    const candidates = await SavedCandidateModel.find({
      _id: { $in: uniqueIds },
      organizationId,
      deletedAt: null,
    }).lean();

    if (candidates.length === 0) {
      throw new AppError(400, 'AUDIENCE_EMPTY', 'No valid candidates found.');
    }

    if (input.replace) {
      await OutreachEnrollmentModel.deleteMany({ campaignId: doc._id, organizationId });
    }

    const existing = await OutreachEnrollmentModel.find({
      campaignId: doc._id,
      candidateId: { $in: candidates.map((c) => c._id) },
    })
      .select('candidateId')
      .lean();
    const existingSet = new Set(existing.map((e) => String(e.candidateId)));

    const toInsert = candidates
      .filter((c) => !existingSet.has(String(c._id)))
      .map((candidate) => {
        const contact = contactAvailability(candidate);
        const status: EnrollmentStatus = contact.optedOut ? 'opted_out' : 'pending';
        return {
          organizationId,
          campaignId: doc._id,
          candidateId: candidate._id,
          currentStepIndex: 0,
          status,
          contactAvailability: contact,
          stopReason: contact.optedOut ? ('candidate_opted_out' as StopReason) : null,
          nextActionAt: null,
        };
      });

    if (toInsert.length) {
      await OutreachEnrollmentModel.insertMany(toInsert, { ordered: false });
    }

    const allIds = await OutreachEnrollmentModel.find({ campaignId: doc._id })
      .select('candidateId')
      .lean();
    doc.candidateSource.candidateIds = allIds.map((e) => String(e.candidateId));
    if (input.listId) {
      doc.candidateSource.type = 'saved_list';
      doc.candidateSource.listId = input.listId;
    }
    await doc.save();
    await refreshCampaignStats(id);

    await recordCampaignActivity({
      organizationId,
      campaignId: id,
      actorUserId: userId,
      type: 'audience.added',
      title: 'Audience updated',
      detail: `Added ${toInsert.length} candidate(s)`,
    });

    return {
      added: toInsert.length,
      skippedDuplicates: candidates.length - toInsert.length,
      enrolled: doc.candidateSource.candidateIds.length,
    };
  },

  async removeAudience(
    organizationId: string,
    userId: string,
    id: string,
    input: RemoveAudienceInput
  ) {
    const doc = await loadCampaign(organizationId, id);
    await assertEditable(doc);

    const enrollments = await OutreachEnrollmentModel.find({
      campaignId: doc._id,
      organizationId,
      candidateId: { $in: input.candidateIds },
    }).select('_id candidateId');

    if (enrollments.length === 0) {
      return { removed: 0 };
    }

    const enrollmentIds = enrollments.map((row) => row._id);
    await Promise.all([
      CampaignJobModel.updateMany(
        {
          enrollmentId: { $in: enrollmentIds },
          status: { $in: ['queued', 'queued_v2', 'leased', 'running'] },
        },
        { $set: { status: 'cancelled' } }
      ),
      ...enrollments.map((row) => cancelJobsForEnrollment(String(row._id))),
    ]);

    const result = await OutreachEnrollmentModel.deleteMany({
      _id: { $in: enrollmentIds },
      campaignId: doc._id,
      organizationId,
    });

    const remaining = await OutreachEnrollmentModel.find({ campaignId: doc._id })
      .select('candidateId')
      .lean();
    doc.candidateSource.candidateIds = remaining.map((e) => String(e.candidateId));
    await doc.save();
    await refreshCampaignStats(id);
    await recordCampaignActivity({
      organizationId,
      campaignId: id,
      actorUserId: userId,
      type: 'audience.removed',
      title: 'Audience candidates removed',
      detail: `Removed ${result.deletedCount || 0}`,
    });
    emitOutreachCampaignUpdated({
      organizationId,
      campaignId: id,
      status: doc.status,
      userId,
    });
    return { removed: result.deletedCount || 0 };
  },

  async audiencePreview(organizationId: string, id: string) {
    const doc = await loadCampaign(organizationId, id);
    const enrollments = await OutreachEnrollmentModel.find({
      campaignId: doc._id,
      organizationId,
    })
      .limit(200)
      .lean();
    const candidates = await SavedCandidateModel.find({
      _id: { $in: enrollments.map((e) => e.candidateId) },
      organizationId,
    })
      .select('name email phone currentTitle currentCompany tags customFields')
      .lean();
    const byId = new Map(candidates.map((c) => [String(c._id), c]));

    return {
      total: enrollments.length,
      withEmail: enrollments.filter((e) => e.contactAvailability.email).length,
      withPhone: enrollments.filter((e) => e.contactAvailability.phone).length,
      optedOut: enrollments.filter((e) => e.contactAvailability.optedOut).length,
      sample: enrollments.slice(0, 25).map((e) => {
        const c = byId.get(String(e.candidateId));
        return {
          enrollmentId: String(e._id),
          candidateId: String(e.candidateId),
          name: c?.name || 'Unknown',
          email: c?.email || null,
          phone: c?.phone || null,
          status: e.status,
          contactAvailability: e.contactAvailability,
        };
      }),
    };
  },

  async validate(organizationId: string, userId: string, id: string) {
    const doc = await loadCampaign(organizationId, id);
    if (doc.builderState && Object.keys(doc.builderState).length > 0) {
      const compiled = compileBuilderToCampaign(doc);
      if (compiled.blockers.length) {
        return {
          ok: false,
          issues: compiled.blockers.map((message, index) => ({
            id: `compile-${index}`,
            severity: 'error' as const,
            code: 'OUTREACH_INVALID_BUILDER_STATE',
            message,
          })),
          warnings: compiled.warnings,
        };
      }
      doc.sequenceSteps = compiled.executable.sequenceSteps;
      doc.channelConfig = compiled.executable.channelConfig;
      doc.qualificationConfig = compiled.executable.qualificationConfig;
      doc.schedulingConfig = compiled.executable.schedulingConfig;
      doc.campaignType = compiled.executable.campaignType;
    }
    const result = await validateCampaignLaunch(doc, userId);
    doc.lastValidation = {
      ok: result.ok,
      checkedAt: new Date(),
      issues: result.issues,
    };
    await doc.save();
    return result;
  },

  async activateEnrollmentAfterContactUnlock(campaignId: string, enrollmentId: string) {
    const campaign = await OutreachCampaignModel.findOne({
      _id: campaignId,
      status: 'running',
      deletedAt: null,
    });
    if (!campaign) return;
    const enrollment = await OutreachEnrollmentModel.findOne({
      _id: enrollmentId,
      campaignId: campaign._id,
      status: 'pending',
    });
    if (!enrollment) return;
    const needsEmail = Boolean(campaign.channelConfig.email?.enabled);
    const needsPhone = Boolean(
      campaign.channelConfig.whatsapp?.enabled || campaign.channelConfig.ai_voice?.enabled
    );
    if (needsEmail && !enrollment.contactAvailability.email) return;
    if (needsPhone && !enrollment.contactAvailability.phone) return;
    const now = new Date();
    enrollment.status = 'active';
    enrollment.candidateKey = enrollment.candidateKey || String(enrollment.candidateId);
    enrollment.nextActionAt = now;
    enrollment.nextSendAt = now;
    enrollment.lastActionAt = now;
    await enrollment.save();
    await enqueueFirstJobs(campaign, [String(enrollment._id)]);
  },

  async launch(organizationId: string, userId: string, id: string) {
    const existing = await loadCampaign(organizationId, id);
    if (existing.status === 'running') {
      throw new AppError(
        409,
        'OUTREACH_CAMPAIGN_ALREADY_RUNNING',
        'Campaign is already running.'
      );
    }
    if (!['draft', 'scheduled', 'paused'].includes(existing.status)) {
      throw new AppError(400, 'INVALID_STATUS', `Cannot launch from status ${existing.status}.`);
    }

    // Compile builder state into executable fields before launch validation.
    if (existing.builderState && Object.keys(existing.builderState).length > 0) {
      const compiled = compileBuilderToCampaign(existing);
      if (compiled.blockers.length) {
        throw new AppError(
          422,
          'OUTREACH_INVALID_BUILDER_STATE',
          'Campaign builder state is incomplete.',
          { meta: { blockers: compiled.blockers, warnings: compiled.warnings } }
        );
      }
      existing.sequenceSteps = compiled.executable.sequenceSteps;
      existing.channelConfig = compiled.executable.channelConfig;
      existing.qualificationConfig = compiled.executable.qualificationConfig;
      existing.schedulingConfig = compiled.executable.schedulingConfig;
      existing.campaignType = compiled.executable.campaignType;
      await existing.save();
    }

    const sourcingSessionId = sourcingSessionIdFromLabel(existing.candidateSource?.label);
    const enrollmentCount = await OutreachEnrollmentModel.countDocuments({
      campaignId: existing._id,
    });
    if (enrollmentCount === 0 && sourcingSessionId) {
      const contactUnlock = await enqueueSourcingSessionLaunch({
        organizationId,
        userId,
        campaign: existing,
      });
      const locked = await OutreachCampaignModel.findOneAndUpdate(
        {
          _id: existing._id,
          organizationId,
          status: { $in: ['draft', 'scheduled', 'paused'] },
          deletedAt: null,
        },
        {
          $set: {
            status: 'running',
            launchedAt: new Date(),
            pausedAt: null,
            scheduledAt: existing.scheduledAt || new Date(),
          },
          $inc: { version: 1 },
        },
        { new: true }
      );
      if (!locked) {
        throw new AppError(
          409,
          'OUTREACH_CAMPAIGN_ALREADY_LAUNCHED',
          'Campaign launch is already in progress or completed.'
        );
      }
      const now = new Date();
      emitOutreachCampaignUpdated({
        organizationId,
        campaignId: id,
        status: 'running',
        userId,
      });
      return {
        ...toSafeCampaign(locked, {
          ownerName: await ownerName(String(locked.ownerUserId)),
          relatedJobTitle: await jobTitle(locked.jobId),
        }),
        contactUnlock,
        totalCandidates: contactUnlock.queued,
        enrolled: 0,
        excluded: 0,
        missingContact: 0,
        duplicate: 0,
        optedOut: 0,
        quotaReserved: null,
        scheduledStart: now.toISOString(),
        warnings: [],
        blockers: [],
      };
    }

    // Ensure enrollments exist from candidateSource
    if (enrollmentCount === 0) {
      const ids = existing.candidateSource.candidateIds || [];
      if (ids.length) {
        await this.addAudience(organizationId, userId, id, { candidateIds: ids });
      }
    }

    // Unlock email/mobile for enabled channels (charges reveal credits) before validation.
    const contactUnlock = await enrichCampaignContactsForLaunch(
      {
        organizationId,
        userId,
        campaign: await loadCampaign(organizationId, id),
      },
      { enqueue: true }
    );

    const doc = await loadCampaign(organizationId, id);
    const validation = await validateCampaignLaunch(doc, userId);
    doc.lastValidation = {
      ok: validation.ok,
      checkedAt: new Date(),
      issues: validation.issues,
    };
    const revealQueued = contactUnlock.queued > 0;
    const blockingIssues = validation.issues.filter((issue) => {
      if (issue.severity !== 'error') return false;
      if (!revealQueued) return true;
      if (issue.code === 'NO_EMAIL_CONTACTS' && contactUnlock.emailNeeded > 0) return false;
      if (
        (issue.code === 'NO_PHONE_CONTACTS' || issue.code === 'NO_VOICE_CONTACTS') &&
        contactUnlock.phoneNeeded > 0
      ) {
        return false;
      }
      return true;
    });
    if (blockingIssues.length) {
      await doc.save();
      const blockers = blockingIssues.map((issue) => issue.message);
      throw new AppError(
        422,
        'LAUNCH_VALIDATION_FAILED',
        blockers.length
          ? `Cannot launch: ${blockers.join(' · ')}`
          : 'Campaign failed launch validation.',
        {
          meta: { issues: validation.issues },
        }
      );
    }

    // Atomic launch lock — reject concurrent launches.
    const locked = await OutreachCampaignModel.findOneAndUpdate(
      {
        _id: doc._id,
        organizationId,
        status: { $in: ['draft', 'scheduled', 'paused'] },
        deletedAt: null,
      },
      {
        $set: {
          status: 'running',
          launchedAt: new Date(),
          pausedAt: null,
          scheduledAt: doc.scheduledAt || new Date(),
        },
        $inc: { version: 1 },
      },
      { new: true }
    );
    if (!locked) {
      throw new AppError(
        409,
        'OUTREACH_CAMPAIGN_ALREADY_LAUNCHED',
        'Campaign launch is already in progress or completed.'
      );
    }

    const allEnrollments = await OutreachEnrollmentModel.find({ campaignId: locked._id });
    const excluded = {
      missingContact: 0,
      duplicate: 0,
      optedOut: 0,
      other: 0,
    };
    const eligible: typeof allEnrollments = [];
    for (const enrollment of allEnrollments) {
      if (enrollment.status === 'opted_out' || enrollment.contactAvailability.optedOut) {
        excluded.optedOut += 1;
        continue;
      }
      if (['replied', 'completed', 'failed', 'stopped'].includes(enrollment.status)) {
        excluded.other += 1;
        continue;
      }
      const needsEmail = locked.channelConfig.email?.enabled;
      const needsPhone =
        locked.channelConfig.whatsapp?.enabled || locked.channelConfig.ai_voice?.enabled;
      const waitingForReveal =
        revealQueued &&
        ((needsEmail && !enrollment.contactAvailability.email) ||
          (needsPhone && !enrollment.contactAvailability.phone));
      if (waitingForReveal) continue;
      if (needsEmail && !enrollment.contactAvailability.email && !needsPhone) {
        excluded.missingContact += 1;
        enrollment.status = 'skipped';
        enrollment.stopReason = 'missing_contact';
        await enrollment.save();
        continue;
      }
      if (needsPhone && !enrollment.contactAvailability.phone && !needsEmail) {
        excluded.missingContact += 1;
        enrollment.status = 'skipped';
        enrollment.stopReason = 'missing_contact';
        await enrollment.save();
        continue;
      }
      eligible.push(enrollment);
    }

    const now = new Date();
    for (const enrollment of eligible) {
      enrollment.status = 'active';
      enrollment.candidateKey = enrollment.candidateKey || String(enrollment.candidateId);
      enrollment.nextActionAt = now;
      enrollment.nextSendAt = now;
      enrollment.lastActionAt = now;
      await enrollment.save();
    }

    await enqueueFirstJobs(
      locked,
      eligible.map((e) => String(e._id))
    );
    const stats = await refreshCampaignStats(id);

    await recordCampaignActivity({
      organizationId,
      campaignId: id,
      actorUserId: userId,
      type: 'campaign.launched',
      title: 'Campaign launched',
      detail: `${eligible.length} enrollment(s) activated`,
    });

    void import('../admin/email-templates.service.js')
      .then(({ emailTemplatesService }) =>
        emailTemplatesService.onCampaignLaunched({
          userId: String(locked.ownerUserId),
          campaignId: id,
        })
      )
      .catch(() => undefined);

    emitOutreachCampaignUpdated({
      organizationId,
      campaignId: id,
      status: 'running',
      stats: stats as unknown as Record<string, unknown>,
      userId,
    });

    return {
      ...toSafeCampaign(locked, {
        ownerName: await ownerName(String(locked.ownerUserId)),
        relatedJobTitle: await jobTitle(locked.jobId),
      }),
      contactUnlock,
      totalCandidates: allEnrollments.length,
      enrolled: eligible.length,
      excluded: excluded.missingContact + excluded.duplicate + excluded.optedOut + excluded.other,
      missingContact: excluded.missingContact,
      duplicate: excluded.duplicate,
      optedOut: excluded.optedOut,
      quotaReserved: null,
      scheduledStart: now.toISOString(),
      warnings: validation.issues.filter((i) => i.severity === 'warning'),
      blockers: [],
    };
  },

  async schedule(organizationId: string, userId: string, id: string, scheduledAt: Date) {
    const doc = await loadCampaign(organizationId, id);
    if (!['draft', 'scheduled', 'paused'].includes(doc.status)) {
      throw new AppError(400, 'INVALID_STATUS', `Cannot schedule from status ${doc.status}.`);
    }
    if (scheduledAt.getTime() <= Date.now() - 60_000) {
      throw new AppError(400, 'INVALID_SCHEDULE', 'scheduledAt must be in the future.');
    }
    if (doc.builderState && Object.keys(doc.builderState).length > 0) {
      const compiled = compileBuilderToCampaign(doc);
      if (compiled.blockers.length) {
        throw new AppError(
          422,
          'OUTREACH_INVALID_BUILDER_STATE',
          'Campaign builder state is incomplete.',
          { meta: { blockers: compiled.blockers } }
        );
      }
      doc.sequenceSteps = compiled.executable.sequenceSteps;
      doc.channelConfig = compiled.executable.channelConfig;
      doc.qualificationConfig = compiled.executable.qualificationConfig;
      doc.schedulingConfig = compiled.executable.schedulingConfig;
      doc.campaignType = compiled.executable.campaignType;
    }
    const validation = await validateCampaignLaunch(doc, userId);
    doc.lastValidation = {
      ok: validation.ok,
      checkedAt: new Date(),
      issues: validation.issues,
    };
    if (!validation.ok) {
      await doc.save();
      throw new AppError(422, 'LAUNCH_VALIDATION_FAILED', 'Campaign failed schedule validation.', {
        meta: { issues: validation.issues },
      });
    }
    doc.status = 'scheduled';
    doc.scheduledAt = scheduledAt;
    await doc.save();
    await recordCampaignActivity({
      organizationId,
      campaignId: id,
      actorUserId: userId,
      type: 'campaign.scheduled',
      title: 'Campaign scheduled',
      detail: scheduledAt.toISOString(),
    });
    emitOutreachCampaignUpdated({
      organizationId,
      campaignId: id,
      status: 'scheduled',
      userId,
    });
    return toSafeCampaign(doc, {
      ownerName: await ownerName(String(doc.ownerUserId)),
      relatedJobTitle: await jobTitle(doc.jobId),
    });
  },

  async pause(organizationId: string, userId: string, id: string) {
    const doc = await loadCampaign(organizationId, id);
    if (doc.status !== 'running' && doc.status !== 'scheduled') {
      throw new AppError(400, 'INVALID_STATUS', `Cannot pause from status ${doc.status}.`);
    }
    doc.status = 'paused';
    doc.pausedAt = new Date();
    await doc.save();
    await CampaignJobModel.updateMany(
      { campaignId: doc._id, status: { $in: ['queued', 'queued_v2'] } },
      { $set: { status: 'cancelled' } }
    );
    await cancelJobsForCampaign(String(doc._id));
    await OutreachEnrollmentModel.updateMany(
      { campaignId: doc._id, status: { $in: ['active', 'waiting', 'pending'] } },
      { $set: { status: 'paused', pausedReason: 'campaign_paused' } }
    );
    await recordCampaignActivity({
      organizationId,
      campaignId: id,
      actorUserId: userId,
      type: 'campaign.paused',
      title: 'Campaign paused',
    });
    emitOutreachCampaignUpdated({
      organizationId,
      campaignId: id,
      status: 'paused',
      userId,
    });
    return toSafeCampaign(doc, {
      ownerName: await ownerName(String(doc.ownerUserId)),
      relatedJobTitle: await jobTitle(doc.jobId),
    });
  },

  async resume(organizationId: string, userId: string, id: string) {
    const doc = await loadCampaign(organizationId, id);
    if (doc.status !== 'paused') {
      throw new AppError(400, 'INVALID_STATUS', 'Only paused campaigns can be resumed.');
    }

    // Resume only eligible enrollments — skip replied / opted-out / terminal.
    const now = new Date();
    const enrollments = await OutreachEnrollmentModel.find({
      campaignId: doc._id,
      status: { $in: ['paused', 'waiting', 'pending'] },
      'contactAvailability.optedOut': false,
      'replyState.hasReply': { $ne: true },
    });

    for (const enrollment of enrollments) {
      if (['replied', 'opted_out', 'completed', 'failed', 'stopped', 'skipped'].includes(enrollment.status)) {
        continue;
      }
      const next = enrollment.nextActionAt && enrollment.nextActionAt > now
        ? enrollment.nextActionAt
        : now;
      enrollment.status = 'active';
      enrollment.pausedReason = null;
      enrollment.nextActionAt = next;
      enrollment.nextSendAt = next;
      await enrollment.save();
    }

    doc.status = 'running';
    doc.pausedAt = null;
    doc.version += 1;
    await doc.save();

    await enqueueResumeJobs(doc, enrollments);
    await refreshCampaignStats(id);
    await recordCampaignActivity({
      organizationId,
      campaignId: id,
      actorUserId: userId,
      type: 'campaign.resumed',
      title: 'Campaign resumed',
      detail: `${enrollments.length} enrollment(s) resumed`,
    });
    emitOutreachCampaignUpdated({
      organizationId,
      campaignId: id,
      status: 'running',
      userId,
    });
    return toSafeCampaign(doc, {
      ownerName: await ownerName(String(doc.ownerUserId)),
      relatedJobTitle: await jobTitle(doc.jobId),
    });
  },

  async cancel(organizationId: string, userId: string, id: string) {
    const doc = await loadCampaign(organizationId, id);
    if (['completed', 'cancelled'].includes(doc.status)) {
      throw new AppError(400, 'INVALID_STATUS', `Campaign already ${doc.status}.`);
    }
    doc.status = 'cancelled';
    doc.cancelledAt = new Date();
    doc.completedAt = new Date();
    await doc.save();
    await CampaignJobModel.updateMany(
      { campaignId: doc._id, status: { $in: ['queued', 'queued_v2', 'leased', 'running'] } },
      { $set: { status: 'cancelled' } }
    );
    await cancelJobsForCampaign(String(doc._id));
    await OutreachEnrollmentModel.updateMany(
      {
        campaignId: doc._id,
        status: { $in: ['pending', 'active', 'waiting', 'paused'] },
      },
      { $set: { status: 'stopped', stopReason: 'campaign_cancelled' } }
    );
    await refreshCampaignStats(id);
    await recordCampaignActivity({
      organizationId,
      campaignId: id,
      actorUserId: userId,
      type: 'campaign.cancelled',
      title: 'Campaign cancelled',
    });
    emitOutreachCampaignUpdated({
      organizationId,
      campaignId: id,
      status: 'cancelled',
      userId,
    });
    return toSafeCampaign(doc, {
      ownerName: await ownerName(String(doc.ownerUserId)),
      relatedJobTitle: await jobTitle(doc.jobId),
    });
  },

  async duplicate(organizationId: string, userId: string, id: string) {
    const source = await loadCampaign(organizationId, id);
    const copy = await OutreachCampaignModel.create({
      organizationId,
      ownerUserId: userId,
      jobId: source.jobId,
      name: `${source.name} (copy)`.slice(0, 200),
      description: source.description,
      sourceModule: source.sourceModule,
      campaignType: source.campaignType,
      status: 'draft',
      candidateSource: {
        ...source.candidateSource,
        candidateIds: [...(source.candidateSource.candidateIds || [])],
      },
      channelConfig: source.channelConfig,
      sequenceSteps: source.sequenceSteps,
      qualificationConfig: source.qualificationConfig,
      schedulingConfig: source.schedulingConfig,
      stats: defaultStats(),
      version: 1,
    });

    // Copy audience as pending enrollments
    const enrollments = await OutreachEnrollmentModel.find({ campaignId: source._id }).lean();
    if (enrollments.length) {
      await OutreachEnrollmentModel.insertMany(
        enrollments.map((e) => ({
          organizationId,
          campaignId: copy._id,
          candidateId: e.candidateId,
          currentStepIndex: 0,
          status: e.contactAvailability?.optedOut ? 'opted_out' : 'pending',
          contactAvailability: e.contactAvailability,
          stopReason: e.contactAvailability?.optedOut ? 'candidate_opted_out' : null,
        })),
        { ordered: false }
      );
      await refreshCampaignStats(String(copy._id));
    }

    await recordCampaignActivity({
      organizationId,
      campaignId: String(copy._id),
      actorUserId: userId,
      type: 'campaign.duplicated',
      title: 'Campaign duplicated',
      detail: `From ${id}`,
    });

    return toSafeCampaign(copy, {
      ownerName: await ownerName(userId),
      relatedJobTitle: await jobTitle(copy.jobId),
    });
  },

  async listEnrollments(organizationId: string, id: string, query: ListEnrollmentsQuery) {
    await loadCampaign(organizationId, id);
    const filter: Record<string, unknown> = { organizationId, campaignId: id };
    if (query.status) filter.status = query.status;
    if (query.qualificationStatus === 'pending') {
      filter.$or = [
        { 'qualificationState.status': 'pending' },
        { 'qualificationState.status': { $exists: false } },
        { 'qualificationState.status': null },
      ];
    } else if (query.qualificationStatus) {
      filter['qualificationState.status'] = query.qualificationStatus;
    }
    const skip = (query.page - 1) * query.limit;
    const [rows, total] = await Promise.all([
      OutreachEnrollmentModel.find(filter).sort({ updatedAt: -1 }).skip(skip).limit(query.limit).lean(),
      OutreachEnrollmentModel.countDocuments(filter),
    ]);
    const candidates = await SavedCandidateModel.find({
      _id: { $in: rows.map((r) => r.candidateId) },
    })
      .select('name email phone currentCompany currentTitle profilePictureUrl externalCandidateId')
      .lean();
    const byId = new Map(candidates.map((c) => [String(c._id), c]));
    const [pictures, aiSummaries, enrichedRows] = await Promise.all([
      lookupProfilePictures(
        organizationId,
        candidates.map((c) => ({
          id: String(c._id),
          profilePictureUrl: c.profilePictureUrl ?? null,
          externalCandidateId: c.externalCandidateId ?? null,
        }))
      ),
      loadEnrollmentAiSummaries({
        organizationId,
        campaignId: id,
        rows,
      }),
      enrichEnrollmentRowsWithAnswerMedia({
        organizationId,
        campaignId: id,
        rows,
      }),
    ]);

    const items = enrichedRows.map((row) => {
      const c = byId.get(String(row.candidateId));
      return {
        id: String(row._id),
        candidateId: String(row.candidateId),
        name: c?.name || 'Unknown',
        company: c?.currentCompany || null,
        title: c?.currentTitle || null,
        email: c?.email || null,
        phone: c?.phone || null,
        profilePictureUrl: pictures.get(String(row.candidateId)) ?? c?.profilePictureUrl ?? null,
        status: row.status,
        currentStepIndex: row.currentStepIndex,
        contactAvailability: row.contactAvailability,
        replyState: row.replyState,
        qualificationState: row.qualificationState,
        hiringFlowState: row.hiringFlowState
          ? {
              flowId: row.hiringFlowState.flowId ?? null,
              status: row.hiringFlowState.status ?? null,
              answers: row.hiringFlowState.answers || {},
            }
          : null,
        screeningState: row.screeningState,
        schedulingState: row.schedulingState,
        aiSummary: aiSummaries.get(String(row._id)) ?? null,
        nextActionAt: row.nextActionAt?.toISOString() ?? null,
        lastActionAt: row.lastActionAt?.toISOString() ?? null,
        stopReason: row.stopReason,
        overallAIStatus: null as string | null,
        overallAIDescription: null as string | null,
        gmailQuestions: [] as Array<{
          id: string;
          question: string;
          asked: boolean;
          answer: string;
          status: string;
          description: string;
          media?: {
            kind: string;
            name: string;
            mimeType: string | null;
            url: string;
            messageId: string;
            attachmentIndex: number;
          } | null;
        }>,
      };
    });
    const emailVendor = await resolveCampaignEmailVendor(id);
    const gmailQuestionColumns =
      emailVendor === 'zoho-mail' || emailVendor === 'outlook'
        ? []
        : await overlayHcgGmailOverallAiStatus(id, items);
    const zohoQuestionColumns =
      emailVendor === 'gmail' || emailVendor === 'outlook'
        ? []
        : await overlayHcgZohoOverallAiStatus(id, items);
    const outlookQuestionColumns =
      emailVendor === 'gmail' || emailVendor === 'zoho-mail'
        ? []
        : await overlayHcgOutlookOverallAiStatus(id, items);
    const whatsappQuestionColumns = await overlayHcgWhatsappOverallAiStatus(id, items);
    const hunarQuestionColumns = await overlayHcgHunarOverallAiStatus(id, items);
    const zyvkaQuestionColumns = await overlayHcgZyvkaOverallAiStatus(id, items);
    const questionColumns =
      emailVendor === 'outlook' && outlookQuestionColumns.length > 0
        ? outlookQuestionColumns
        : emailVendor === 'zoho-mail' && zohoQuestionColumns.length > 0
          ? zohoQuestionColumns
          : gmailQuestionColumns.length > 0
            ? gmailQuestionColumns
            : zohoQuestionColumns.length > 0
              ? zohoQuestionColumns
              : outlookQuestionColumns.length > 0
                ? outlookQuestionColumns
                : whatsappQuestionColumns.length > 0
                  ? whatsappQuestionColumns
                  : hunarQuestionColumns.length > 0
                    ? hunarQuestionColumns
                    : zyvkaQuestionColumns;

    await enrichGmailQuestionsWithAnswerMedia({
      organizationId,
      campaignId: id,
      items,
    });

    return {
      items,
      gmailQuestionColumns: questionColumns,
      pagination: {
        page: query.page,
        limit: query.limit,
        total,
        totalPages: Math.max(1, Math.ceil(total / query.limit)),
      },
    };
  },

  async stats(organizationId: string, id: string) {
    const doc = await loadCampaign(organizationId, id);
    const stats = await refreshCampaignStats(id);
    return {
      ...stats,
      status: doc.status,
      version: doc.version,
    };
  },

  /** Org-wide outreach KPIs for the campaigns list header strip. */
  async overview(organizationId: string) {
    const orgOid = new mongoose.Types.ObjectId(organizationId);
    const campaignMatch = {
      organizationId: orgOid,
      deletedAt: null,
      sourceModule: 'outreach',
    };

    const [statusRows, campaignIds] = await Promise.all([
      OutreachCampaignModel.aggregate<{ _id: string; count: number }>([
        { $match: campaignMatch },
        { $group: { _id: '$status', count: { $sum: 1 } } },
      ]),
      OutreachCampaignModel.find(campaignMatch).distinct('_id'),
    ]);

    const byStatus: Record<string, number> = {};
    for (const row of statusRows) byStatus[row._id] = row.count;
    const activeCampaigns = (byStatus.running || 0) + (byStatus.scheduled || 0);
    const totalCampaigns = Object.values(byStatus).reduce((a, b) => a + b, 0);

    if (campaignIds.length === 0) {
      return {
        activeCampaigns: 0,
        totalCampaigns: 0,
        candidatesEnrolled: 0,
        messagesSent: 0,
        messagesDelivered: 0,
        replies: 0,
        interested: 0,
        qualified: 0,
        replyRate: 0,
        positiveReplyRate: 0,
        byStatus,
      };
    }

    // Prefer live jobs/enrollments over nested Mixed `stats.*` (often stale/unpersisted).
    const [enrollmentCount, sentCount, replyTruth] = await Promise.all([
      OutreachEnrollmentModel.countDocuments({
        organizationId: orgOid,
        campaignId: { $in: campaignIds },
      }),
      CampaignJobModel.countDocuments({
        organizationId: orgOid,
        campaignId: { $in: campaignIds },
        status: 'succeeded',
        'result.delivery': 'sent',
      }),
      OutreachEnrollmentModel.aggregate<{
        replies: number;
        interested: number;
        qualified: number;
      }>([
        {
          $match: {
            organizationId: orgOid,
            campaignId: { $in: campaignIds },
          },
        },
        {
          $group: {
            _id: null,
            replies: {
              $sum: {
                $cond: [
                  {
                    $or: [
                      { $eq: ['$replyState.hasReply', true] },
                      { $eq: ['$hasReply', true] },
                      { $eq: ['$status', 'replied'] },
                    ],
                  },
                  1,
                  0,
                ],
              },
            },
            interested: {
              $sum: {
                $cond: [
                  {
                    $or: [
                      { $eq: ['$replyState.disposition', 'interested'] },
                      { $eq: ['$replyDisposition', 'interested'] },
                      { $eq: ['$status', 'interested'] },
                    ],
                  },
                  1,
                  0,
                ],
              },
            },
            qualified: {
              $sum: {
                $cond: [
                  {
                    $or: [
                      { $eq: ['$status', 'qualified'] },
                      { $eq: ['$qualificationState.status', 'qualified'] },
                    ],
                  },
                  1,
                  0,
                ],
              },
            },
          },
        },
      ]),
    ]);

    const replies = replyTruth[0]?.replies || 0;
    const interested = replyTruth[0]?.interested || 0;
    const qualified = replyTruth[0]?.qualified || 0;
    const messagesSent = sentCount;
    const messagesDelivered = sentCount;
    const contacted = Math.max(messagesDelivered, messagesSent, 0);
    const replyRate = contacted > 0 ? (replies / contacted) * 100 : 0;
    const positiveReplyRate = replies > 0 ? (interested / replies) * 100 : 0;

    return {
      activeCampaigns,
      totalCampaigns,
      candidatesEnrolled: enrollmentCount,
      messagesSent,
      messagesDelivered,
      replies,
      interested,
      qualified,
      replyRate: Math.round(replyRate * 10) / 10,
      positiveReplyRate: Math.round(positiveReplyRate * 10) / 10,
      byStatus,
    };
  },

  async activity(organizationId: string, id: string) {
    await loadCampaign(organizationId, id);
    const rows = await CampaignActivityModel.find({ organizationId, campaignId: id })
      .sort({ createdAt: -1 })
      .limit(100)
      .lean();
    return rows.map((row) => ({
      id: String(row._id),
      type: row.type,
      title: row.title,
      detail: row.detail,
      metadata: row.metadata,
      createdAt: row.createdAt.toISOString(),
    }));
  },

  /** Stop enrollment messaging for any terminal stop reason. */
  async stopEnrollment(
    enrollmentId: string,
    reason: StopReason,
    error?: { code: string; message: string }
  ) {
    const enrollment = await OutreachEnrollmentModel.findById(enrollmentId);
    if (!enrollment) return null;
    if (['completed', 'stopped', 'opted_out', 'failed'].includes(enrollment.status)) {
      return enrollment;
    }
    enrollment.status = reason === 'candidate_opted_out' ? 'opted_out' : reason === 'fatal_provider_error' ? 'failed' : 'stopped';
    enrollment.stopReason = reason;
    enrollment.nextActionAt = null;
    if (error) {
      enrollment.errorState = { code: error.code, message: error.message, at: new Date() };
    }
    await enrollment.save();
    await CampaignJobModel.updateMany(
      { enrollmentId: enrollment._id, status: { $in: ['queued', 'queued_v2', 'leased'] } },
      { $set: { status: 'cancelled' } }
    );
    await cancelJobsForEnrollment(String(enrollment._id));
    await refreshCampaignStats(String(enrollment.campaignId));
    const { queueAtsEnrollmentSync } = await import('../integrations/ats-sync-back.service.js');
    queueAtsEnrollmentSync(String(enrollment._id));
    return enrollment;
  },
};
