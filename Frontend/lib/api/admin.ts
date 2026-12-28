import { apiClient } from "./client";
import { buildQueryString } from "./types";
import { createDomainService, simulateMockLatency } from "./service";
import type { PlaceholderChart } from "@/lib/types";
import type {
  ApiHiringFlow,
  HiringFlowCreateInput,
  HiringFlowUpdateInput,
  MetaWhatsAppTemplate,
} from "./hiring-flows";

export type AdminMetric = {
  id: string;
  label: string;
  value: string;
  change?: string;
  trend?: "up" | "down" | "flat";
  comparison?: string;
  tooltip?: string;
};

export type AdminDashboard = {
  metrics: AdminMetric[];
  charts: PlaceholderChart[];
  totals?: Record<string, number>;
};

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  organisation: string;
  organizationId?: string;
  country?: string | null;
  plan: string;
  role: string;
  status: string;
  platformAdmin?: boolean;
  searchesUsed?: number;
  revealsUsed?: number;
  outreachUsed?: number;
  createdAt?: string;
  lastActive?: string | null;
};

export type AdminCampaign = {
  id: string;
  name?: string;
  workspace: string;
  sourceModule: string;
  channels: string[];
  candidates: number;
  status: string;
  queueState?: string;
  lastTrigger?: string | null;
  errors?: number;
};

export type AdminCandidate = {
  id: string;
  name: string;
  title: string;
  workspace: string;
  source: string;
  status: string;
  emailRevealed?: boolean;
  phoneRevealed?: boolean;
  lastActivity: string;
};

export type AdminSourcingSession = {
  id: string;
  title: string;
  query: string;
  status: string;
  userId: string | null;
  userName: string;
  userEmail: string;
  organizationId: string;
  organisation: string;
  totalResults: number;
  quotaConsumed: number;
  createdAt: string;
  completedAt: string | null;
};

export type AdminPlan = {
  id: string;
  name: string;
  code: string;
  description?: string | null;
  active: boolean;
  public?: boolean;
  sortOrder?: number;
  isDefaultSignup?: boolean;
  isTrialPlan?: boolean;
  trialDays?: number;
  currency?: string;
  billingCycles?: Array<"monthly" | "yearly">;
  prices?: { monthly?: number | null; yearly?: number | null };
  usdPrices?: { monthly?: number | null; yearly?: number | null };
  limits?: Record<string, unknown>;
  featureAccess?: Record<string, unknown>;
  priceLabel?: { monthly: string; yearly: string };
  usdPriceLabel?: { monthly: string; yearly: string };
};

export type AdminCoupon = {
  id: string;
  code: string;
  description: string | null;
  discountType: "percent" | "fixed";
  discountValue: number;
  currency: "INR" | "USD" | null;
  planCodes: string[];
  maxRedemptions: number | null;
  maxPerOrganization: number;
  appliedCount: number;
  redemptionCount: number;
  startsAt: string | null;
  expiresAt: string | null;
  active: boolean;
  createdAt: string;
  updatedAt: string;
};

export type AdminCouponRedemption = {
  id: string;
  couponId: string;
  code: string;
  organizationId: string;
  userId: string;
  orderId: string;
  currency: string;
  originalAmount: number;
  discountAmount: number;
  finalAmount: number;
  status: string;
  redeemedAt: string | null;
  createdAt: string | null;
};

export type ProviderHealth = {
  id: string;
  name: string;
  configured: boolean;
  status: string;
  lastTested: string | null;
  maskedIdentifier: string | null;
  errorSummary: string | null;
};

export type AdminRoshniPromptSettings = {
  introduction: string | null;
  agentPrompt: string | null;
  version: number;
  effectiveIntroduction: string;
  effectiveAgentPrompt: string;
  introductionSource: "db" | "file";
  agentPromptSource: "db" | "file";
  bundledIntroduction: string;
  bundledAgentPrompt: string;
};

export type AdminPlatformSettings = {
  maintenanceMode: boolean;
  featureFlags: Record<string, unknown>;
  providers: ProviderHealth[];
  metricCosts?: Record<string, number>;
  metricCostDefaults?: Record<string, number>;
  metricCostLabels?: Record<string, string>;
  roshniPrompt?: AdminRoshniPromptSettings;
  updatedAt?: string;
};

export type BlogArticle = {
  id: string;
  title: string;
  slug: string;
  category: string;
  author: string;
  excerpt: string;
  body?: string;
  coverImageUrl?: string;
  authorAvatarUrl?: string;
  tags?: string[];
  seoTitle?: string;
  seoDescription?: string;
  ogImageUrl?: string;
  readTimeMinutes?: number;
  featured?: boolean;
  viewCount?: number;
  status: string;
  seoStatus: string;
  publishedAt: string | null;
  createdAt?: string;
  updatedAt?: string;
};

export type EmailTemplate = {
  id: string;
  key: string;
  type: string;
  dayOffset: number;
  name: string;
  subject: string;
  bodyHtml: string;
  bodyText: string;
  enabled: boolean;
  createdAt?: string;
  updatedAt?: string;
};

export type WhatsAppTemplate = {
  id: string;
  key: string;
  name: string;
  metaTemplateName?: string | null;
  bodyText: string;
  enabled: boolean;
  createdAt?: string;
  updatedAt?: string;
};

export type AdminPendingTask = {
  id: string;
  queue: "background" | "outreach" | "campaign";
  type: string;
  status: string;
  dueAt: string;
  organizationId: string | null;
  entityType: string | null;
  entityId: string | null;
  entityLabel: string | null;
  attempts: number;
  lastError: string | null;
  createdAt: string;
  canCancel: boolean;
  canRetry: boolean;
};

export type AdminPendingTasksResult = {
  summary: {
    backgroundDue: number;
    backgroundScheduled: number;
    outreachDue: number;
    outreachScheduled: number;
    outreachInFlight?: number;
    outreachFailed24h?: number;
    /** @deprecated Alias of outreachDue */
    campaignDue?: number;
    /** @deprecated Alias of outreachScheduled */
    campaignScheduled?: number;
    inFlight: number;
    failed24h: number;
  };
  items: AdminPendingTask[];
  total: number;
  limit: number;
  offset: number;
};

export type AdminAnalyticsSource = {
  count: number;
  credits: number;
};

export type AdminUsageAnalyticsBreakdownRow = {
  eventType: "people_scout_lookup" | "email_unveil" | "phone_unveil";
  sources: {
    user_cache: AdminAnalyticsSource;
    shared_cache: AdminAnalyticsSource;
    futurejobs: AdminAnalyticsSource;
    not_found: AdminAnalyticsSource;
  };
  total: AdminAnalyticsSource;
};

export type AdminOutreachCreditsRow = {
  metric: string;
  label: string;
  used: number;
  limit: number | null;
  remaining: number | null;
};

export type AdminUsageAnalyticsSummary = {
  periodKey: string;
  breakdown: AdminUsageAnalyticsBreakdownRow[];
  outreachCredits: AdminOutreachCreditsRow[];
  filters?: {
    userId: string | null;
    organizationId: string | null;
    from: string | null;
    to: string | null;
  };
};

export type AdminUsageHistoryEntry = {
  id: string;
  createdAt: string;
  userId: string | null;
  userName: string | null;
  userEmail: string | null;
  metric: string;
  activity: string;
  units: number;
  relatedEntityType: string | null;
  relatedEntityId: string | null;
};

export type AdminUsageHistoryResult = {
  history: AdminUsageHistoryEntry[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export type AdminAttributedVisitsSummary = {
  attributedVisits: number;
  previousAttributedVisits: number;
  windowDays: number;
  change: string;
  trend: "up" | "down" | "flat";
  comparison: string;
  updatedAt: string;
};

export type AdminAttributedVisitsBreakdown = {
  windowDays: number;
  total: number;
  bySource: Array<{ source: string; visits: number }>;
  byMedium: Array<{ medium: string; visits: number }>;
  byCampaign: Array<{
    source: string;
    medium: string;
    campaign: string;
    visits: number;
  }>;
  recent: Array<{
    id: string;
    source: string;
    medium: string;
    campaign: string;
    content: string | null;
    term: string | null;
    landingPage: string | null;
    referrer: string | null;
    createdAt: string;
  }>;
  updatedAt: string;
};

export type AdminUtmMetric = {
  value: number;
  previous: number;
  change: string;
  trend: "up" | "down" | "flat";
  comparison: string;
};

export type AdminUtmOverview = {
  windowDays: number;
  visits: AdminUtmMetric;
  signups: AdminUtmMetric;
  demos: AdminUtmMetric;
  conversions: AdminUtmMetric;
  daily: Array<{
    date: string;
    label: string;
    visits: number;
    signups: number;
    demos: number;
    conversions: number;
  }>;
  campaigns: Array<{
    id: string;
    source: string;
    medium: string;
    campaign: string;
    content: string;
    term: string;
    visits: number;
    signups: number;
    demos: number;
    conversions: number;
  }>;
  recentEvents: Array<{
    id: string;
    when: string;
    touch: "First" | "Last";
    source: string;
    medium: string;
    campaign: string;
    landingPage: string;
    outcome: string;
    eventType: string;
  }>;
  updatedAt: string;
};

export type AdminUtmCampaign = {
  id: string;
  name: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmContent: string | null;
  utmTerm: string | null;
  landingPath: string;
  notes: string | null;
  status: "active" | "archived";
  createdBy: string | null;
  createdAt: string;
  updatedAt: string;
  stats?: {
    visits: number;
    signups: number;
    demos: number;
    conversions: number;
  };
};

export type AdminUtmCampaignList = {
  windowDays: number;
  items: AdminUtmCampaign[];
  updatedAt: string;
};

export type CreateAdminUtmCampaignInput = {
  name: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmContent?: string | null;
  utmTerm?: string | null;
  landingPath?: string;
  notes?: string | null;
};

export type UpdateAdminUtmCampaignInput = Partial<CreateAdminUtmCampaignInput> & {
  status?: "active" | "archived";
};

export type AdminVoiceDemoLead = {
  id: string;
  company: string;
  email: string;
  phone: string;
  job: string;
  status: "dialed" | "failed";
  dialedCount: number;
  errorMessage: string | null;
  createdAt: string | null;
};

export type ClientApiKeyRow = {
  id: string;
  organizationId: string;
  organisation?: string;
  maskedKey: string;
  label: string;
  revokedAt: string | null;
  lastUsedAt: string | null;
  createdAt: string | null;
  active: boolean;
};

export type VocallabsAccountWaitingReason =
  | "no_user"
  | "unverified"
  | "inactive"
  | "organisation_taken"
  | "not_owner";

export type VocallabsAccountRow = {
  id: string;
  /** huntlo.ai login. Equals `voiceEmail` until the account is matched. */
  email: string;
  /** voice.huntlo.ai login; empty on accounts added before it was stored. */
  voiceEmail: string;
  organizationId: string;
  organisation: string;
  status: "linked" | "waiting";
  waitingReason: VocallabsAccountWaitingReason | null;
  /** Set when an admin can link the account by hand. */
  linkTarget: { organizationId: string; organisation: string } | null;
  linkedAt: string | null;
  clientIdHint: string;
  providerAccountId: string;
  callbackUrl: string;
  callbackApplied: boolean;
  lastSyncedAt: string | null;
  lastSyncError: string;
  createdAt: string | null;
};

const WAITING_LABELS: Record<VocallabsAccountWaitingReason, string> = {
  no_user: "Waiting for signup",
  unverified: "Email not verified",
  inactive: "User is not active",
  organisation_taken: "Organisation already has an account",
  not_owner: "Needs approval",
};

/** Why a calling account is not linked to an organisation yet. */
export function vocallabsWaitingLabel(row: VocallabsAccountRow): string {
  if (row.waitingReason === "no_user" && row.voiceEmail === row.email) return "Not matched";
  return row.waitingReason ? WAITING_LABELS[row.waitingReason] : "Not linked";
}

export type VocallabsCallbackSetup = {
  callbackUrl: string;
  updated: number;
  alreadySet: number;
  keptOwnUrl: string[];
  failed: string[];
};

export type ClientWebhookRow = {
  id: string;
  organizationId: string;
  organisation?: string;
  url: string;
  enabled: boolean;
  lastDeliveryStatus: string;
  lastDeliveryAt: string | null;
  lastDeliveryHttpStatus: number | null;
  lastDeliveryError: string;
  updatedAt: string | null;
};

export type ClientWebhookDeliveryRow = {
  id: string;
  organizationId: string;
  organisation?: string;
  callId: string;
  webhookUrl: string;
  status: string;
  httpStatus: number | null;
  error: string;
  attemptCount: number;
  payload: Record<string, unknown> | null;
  deliveredAt: string | null;
};

export type VocallabsAgentAssignment = {
  id: string;
  userId: string;
  agentId: string;
  agentName: string;
  name: string;
  email: string;
  phone: string;
  organisation: string;
  organizationId: string;
  role: string;
  status: string;
};

export type Paginated<T> = {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

export interface AdminApi {
  getDashboard(): Promise<AdminDashboard>;
  listUsers(params?: { page?: number; limit?: number; q?: string; status?: string }): Promise<Paginated<AdminUser>>;
  getUser(id: string): Promise<AdminUser & Record<string, unknown>>;
  createUser(input: Record<string, unknown>): Promise<AdminUser & Record<string, unknown>>;
  updateUser(id: string, input: Record<string, unknown>): Promise<AdminUser & Record<string, unknown>>;
  suspendUser(id: string): Promise<AdminUser & Record<string, unknown>>;
  activateUser(id: string): Promise<AdminUser & Record<string, unknown>>;
  resetPassword(id: string, newPassword?: string): Promise<{ reset: boolean; temporaryPassword?: string }>;
  assignPlan(id: string, plan: string): Promise<AdminUser & Record<string, unknown>>;
  adjustQuota(id: string, input: { metric: string; delta: number; reason?: string }): Promise<unknown>;
  listOrganizations(params?: { page?: number; limit?: number; q?: string }): Promise<Paginated<Record<string, unknown>>>;
  listPlans(): Promise<AdminPlan[]>;
  createPlan(input: Record<string, unknown>): Promise<AdminPlan>;
  updatePlan(id: string, input: Record<string, unknown>): Promise<AdminPlan>;
  setDefaultSignupPlan(id: string): Promise<AdminPlan>;
  listCoupons(): Promise<AdminCoupon[]>;
  createCoupon(input: Record<string, unknown>): Promise<AdminCoupon>;
  updateCoupon(id: string, input: Record<string, unknown>): Promise<AdminCoupon>;
  listCouponRedemptions(id: string): Promise<AdminCouponRedemption[]>;
  getUsage(): Promise<{ byAction: Array<Record<string, unknown>>; periodKey: string }>;
  getUsageAnalyticsSummary(params?: {
    userId?: string;
    organizationId?: string;
    from?: string;
    to?: string;
  }): Promise<AdminUsageAnalyticsSummary>;
  getUsageAnalyticsHistory(params?: {
    userId?: string;
    organizationId?: string;
    from?: string;
    to?: string;
    page?: number;
    limit?: number;
  }): Promise<AdminUsageHistoryResult>;
  getAttributedVisits(params?: {
    days?: number;
    from?: string;
    to?: string;
  }): Promise<AdminAttributedVisitsSummary>;
  getAttributedVisitsBreakdown(params?: {
    days?: number;
    from?: string;
    to?: string;
  }): Promise<AdminAttributedVisitsBreakdown>;
  getUtmOverview(params?: {
    days?: number;
    from?: string;
    to?: string;
  }): Promise<AdminUtmOverview>;
  listUtmCampaigns(params?: {
    days?: number;
    from?: string;
    to?: string;
    status?: "active" | "archived" | "all";
  }): Promise<AdminUtmCampaignList>;
  createUtmCampaign(input: CreateAdminUtmCampaignInput): Promise<AdminUtmCampaign>;
  updateUtmCampaign(
    id: string,
    input: UpdateAdminUtmCampaignInput
  ): Promise<AdminUtmCampaign>;
  archiveUtmCampaign(id: string): Promise<AdminUtmCampaign>;
  listCandidates(params?: { page?: number; limit?: number; q?: string }): Promise<Paginated<AdminCandidate>>;
  listCampaigns(params?: {
    page?: number;
    limit?: number;
    status?: string;
    q?: string;
  }): Promise<Paginated<AdminCampaign>>;
  listScreenings(params?: { page?: number; limit?: number }): Promise<Paginated<Record<string, unknown>>>;
  listInterviews(params?: { page?: number; limit?: number }): Promise<Paginated<Record<string, unknown>>>;
  listSourcingSessions(params?: {
    page?: number;
    limit?: number;
    q?: string;
    status?: string;
    userId?: string;
    organizationId?: string;
  }): Promise<Paginated<AdminSourcingSession>>;
  listVoiceDemoLeads(params?: {
    page?: number;
    limit?: number;
    q?: string;
    status?: string;
  }): Promise<Paginated<AdminVoiceDemoLead>>;
  listBackgroundJobs(params?: { page?: number; limit?: number; status?: string }): Promise<Paginated<Record<string, unknown>>>;
  listPendingWorkerTasks(params?: {
    queue?: "all" | "background" | "outreach" | "campaign";
    includeScheduled?: boolean;
    limit?: number;
    offset?: number;
  }): Promise<AdminPendingTasksResult>;
  cancelWorkerTask(id: string): Promise<unknown>;
  retryWorkerTask(id: string): Promise<unknown>;
  listWebhooks(params?: { page?: number; limit?: number; status?: string }): Promise<Paginated<Record<string, unknown>>>;
  getProviderHealth(): Promise<{ providers: ProviderHealth[] }>;
  getPlatformSettings(): Promise<AdminPlatformSettings>;
  updatePlatformSettings(input: Record<string, unknown>): Promise<AdminPlatformSettings>;
  listBlog(params?: { page?: number; limit?: number; status?: string }): Promise<Paginated<BlogArticle>>;
  createBlog(input: Record<string, unknown>): Promise<BlogArticle>;
  updateBlog(id: string, input: Record<string, unknown>): Promise<BlogArticle>;
  deleteBlog(id: string): Promise<{ deleted: boolean }>;
  publishBlog(id: string): Promise<BlogArticle>;
  unpublishBlog(id: string): Promise<BlogArticle>;
  listEmailTemplates(params?: { type?: string }): Promise<{ items: EmailTemplate[] }>;
  getEmailTemplate(id: string): Promise<EmailTemplate>;
  updateEmailTemplate(id: string, input: Record<string, unknown>): Promise<EmailTemplate>;
  sendEmailTemplateTest(
    id: string,
    input: { to: string; firstName?: string }
  ): Promise<{ sent: boolean; to: string; subject: string; mailConfigured: boolean }>;
  listWhatsAppTemplates(): Promise<{ items: WhatsAppTemplate[] }>;
  createWhatsAppTemplate(input: {
    name: string;
    bodyText?: string;
    enabled?: boolean;
  }): Promise<WhatsAppTemplate>;
  updateWhatsAppTemplate(
    id: string,
    input: Record<string, unknown>
  ): Promise<WhatsAppTemplate>;
  deleteWhatsAppTemplate(id: string): Promise<{ deleted: boolean }>;
  sendWhatsAppTemplateTest(
    id: string,
    input: { to: string; firstName?: string }
  ): Promise<{
    sent: boolean;
    to: string;
    metaTemplateName: string | null;
    whatsappConfigured: boolean;
    previewBody: string;
    buttonLabel: string | null;
    buttonUrl: string;
  }>;
  listMetaWhatsAppTemplates(): Promise<{ items: MetaWhatsAppTemplate[] }>;
  listHiringFlows(): Promise<ApiHiringFlow[]>;
  getHiringFlow(id: string): Promise<ApiHiringFlow>;
  createHiringFlow(input: HiringFlowCreateInput): Promise<ApiHiringFlow>;
  updateHiringFlow(id: string, input: HiringFlowUpdateInput): Promise<ApiHiringFlow>;
  archiveHiringFlow(id: string): Promise<{ archived: boolean; id: string }>;
  assignHiringFlow(
    id: string,
    organizationIds: string[]
  ): Promise<ApiHiringFlow>;
  createVocallabsAgent(
    accountId: string,
    input: { name: string }
  ): Promise<{ id: string | null; name: string }>;
  getVocallabsAgent(accountId: string, id: string): Promise<{
    id: string;
    name: string;
    contactId: string;
    welcomeMessage: string;
    agentPrompt: string;
    analyticsPrompt: string;
    language: string;
    callTokenId: string;
    voiceId: string;
    record: Record<string, unknown>;
  }>;
  updateVocallabsAgent(
    accountId: string,
    id: string,
    input: {
      name: string;
      contactId?: string;
      welcomeMessage?: string;
      agentPrompt?: string;
      analyticsPrompt?: string;
      language?: string;
      callTokenId?: string;
      voiceId?: string;
      inputsNeeded?: Record<string, unknown>;
    }
  ): Promise<{ id: string | null; name: string }>;
  listVocallabsAgents(
    accountId: string,
    params?: {
      limit?: number;
      offset?: number;
    }
  ): Promise<{
    items: Array<{ id: string; name: string; createdAt: string | null }>;
    total: number;
    limit: number;
    offset: number;
  }>;
  listVocallabsVoices(accountId: string): Promise<{ items: Array<{ id: string; alias: string }> }>;
  listVocallabsAccounts(): Promise<{ items: VocallabsAccountRow[] }>;
  createVocallabsAccount(input: {
    email: string;
    voiceEmail?: string;
    clientId: string;
    clientSecret: string;
    /** Organisation of the picked Huntlo account; links it straight away. */
    organizationId?: string;
  }): Promise<VocallabsAccountRow>;
  updateVocallabsAccountKeys(
    id: string,
    input: { clientId: string; clientSecret: string; voiceEmail?: string }
  ): Promise<VocallabsAccountRow>;
  linkVocallabsAccount(
    id: string,
    input: { organizationId: string; email?: string }
  ): Promise<VocallabsAccountRow>;
  removeVocallabsAccount(id: string): Promise<{ removed: boolean; campaignsDetached: number }>;
  getVocallabsAccountBalance(id: string): Promise<{ balance: number | null }>;
  setUpVocallabsAccountCallbacks(id: string): Promise<VocallabsCallbackSetup>;
  attachVocallabsAccountCampaigns(id: string): Promise<{ attached: number; skipped: number }>;
  listVocallabsCallTokens(accountId: string): Promise<{ items: Array<{ id: string; label: string }> }>;
  listVocallabsAgentAssignments(agentId: string): Promise<{ items: VocallabsAgentAssignment[] }>;
  listVocallabsAgentsAssignedToOrganization(
    organizationId: string
  ): Promise<{ items: Array<{ id: string; name: string }> }>;
  assignVocallabsAgentUsers(
    agentId: string,
    input: { agentName: string; userIds: string[] }
  ): Promise<{ items: VocallabsAgentAssignment[] }>;
  testVocallabsAgent(
    accountId: string,
    agentId: string,
    input: { phone: string }
  ): Promise<{ agentId: string; prospectId: string; call: unknown }>;
  listClientApiKeys(params?: {
    limit?: number;
    offset?: number;
  }): Promise<{
    items: ClientApiKeyRow[];
    total: number;
    limit: number;
    offset: number;
  }>;
  revokeClientApiKey(id: string): Promise<ClientApiKeyRow>;
  listClientWebhooks(params?: {
    limit?: number;
    offset?: number;
  }): Promise<{
    items: ClientWebhookRow[];
    total: number;
    limit: number;
    offset: number;
  }>;
  updateClientWebhook(
    organizationId: string,
    input: { url?: string; enabled?: boolean }
  ): Promise<ClientWebhookRow>;
  listClientWebhookDeliveries(params?: {
    organizationId?: string;
    limit?: number;
    offset?: number;
  }): Promise<{
    items: ClientWebhookDeliveryRow[];
    total: number;
    limit: number;
    offset: number;
  }>;
  resendClientWebhookDelivery(id: string): Promise<{
    id: string;
    status: string;
    httpStatus: number | null;
    error: string;
    attemptCount: number;
  }>;
  deleteClientApiTransform(params?: {
    organizationId?: string;
    agentId?: string;
  }): Promise<{ deleted: boolean; organizationId: string; agentId: string }>;
  getClientApiTransform(params?: {
    organizationId?: string;
    agentId?: string;
  }): Promise<{
    organizationId: string;
    agentId: string;
    fieldMap: Record<string, string>;
    updatedAt: string | null;
    resolvedFrom: "agent" | "organization" | "global" | "builtin";
  }>;
  updateClientApiTransform(input: {
    organizationId?: string;
    agentId?: string;
    fieldMap: Record<string, string>;
  }): Promise<{
    organizationId: string;
    agentId: string;
    fieldMap: Record<string, string>;
    updatedAt: string | null;
    resolvedFrom: "agent" | "organization" | "global" | "builtin";
  }>;
  listClientApiTransforms(params?: {
    organizationId?: string;
    limit?: number;
    offset?: number;
  }): Promise<{
    items: Array<{
      id: string;
      organizationId: string;
      agentId: string;
      fieldMap: Record<string, string>;
      updatedAt: string | null;
      resolvedFrom: "agent" | "organization" | "global" | "builtin";
    }>;
    total: number;
    limit: number;
    offset: number;
  }>;
}

const liveAdminApi: AdminApi = {
  async getDashboard() {
    const result = await apiClient.get<AdminDashboard>("/admin/dashboard");
    return result.data;
  },
  async listUsers(params) {
    const result = await apiClient.get<Paginated<AdminUser>>(
      `/admin/users${buildQueryString(params)}`
    );
    return result.data;
  },
  async getUser(id) {
    const result = await apiClient.get<AdminUser & Record<string, unknown>>(`/admin/users/${id}`);
    return result.data;
  },
  async createUser(input) {
    const result = await apiClient.post<AdminUser & Record<string, unknown>>("/admin/users", input);
    return result.data;
  },
  async updateUser(id, input) {
    const result = await apiClient.patch<AdminUser & Record<string, unknown>>(
      `/admin/users/${id}`,
      input
    );
    return result.data;
  },
  async suspendUser(id) {
    const result = await apiClient.post<AdminUser & Record<string, unknown>>(
      `/admin/users/${id}/suspend`
    );
    return result.data;
  },
  async activateUser(id) {
    const result = await apiClient.post<AdminUser & Record<string, unknown>>(
      `/admin/users/${id}/activate`
    );
    return result.data;
  },
  async resetPassword(id, newPassword) {
    const result = await apiClient.post<{ reset: boolean; temporaryPassword?: string }>(
      `/admin/users/${id}/reset-password`,
      { newPassword },
      { sensitive: true }
    );
    return result.data;
  },
  async assignPlan(id, plan) {
    const result = await apiClient.post<AdminUser & Record<string, unknown>>(
      `/admin/users/${id}/assign-plan`,
      { plan }
    );
    return result.data;
  },
  async adjustQuota(id, input) {
    const result = await apiClient.post(`/admin/users/${id}/adjust-quota`, input);
    return result.data;
  },
  async listOrganizations(params) {
    const result = await apiClient.get<Paginated<Record<string, unknown>>>(
      `/admin/organizations${buildQueryString(params)}`
    );
    return result.data;
  },
  async listPlans() {
    const result = await apiClient.get<AdminPlan[]>("/admin/plans");
    return result.data;
  },
  async createPlan(input) {
    const result = await apiClient.post<AdminPlan>("/admin/plans", input);
    return result.data;
  },
  async updatePlan(id, input) {
    const result = await apiClient.patch<AdminPlan>(`/admin/plans/${id}`, input);
    return result.data;
  },
  async setDefaultSignupPlan(id: string) {
    const result = await apiClient.post<AdminPlan>(
      `/admin/plans/${id}/set-default-signup`
    );
    return result.data;
  },
  async listCoupons() {
    const result = await apiClient.get<AdminCoupon[]>("/admin/coupons");
    return result.data;
  },
  async createCoupon(input) {
    const result = await apiClient.post<AdminCoupon>("/admin/coupons", input);
    return result.data;
  },
  async updateCoupon(id, input) {
    const result = await apiClient.patch<AdminCoupon>(`/admin/coupons/${id}`, input);
    return result.data;
  },
  async listCouponRedemptions(id) {
    const result = await apiClient.get<AdminCouponRedemption[]>(
      `/admin/coupons/${id}/redemptions`
    );
    return result.data;
  },
  async getUsage() {
    const result = await apiClient.get<{
      byAction: Array<Record<string, unknown>>;
      periodKey: string;
    }>("/admin/usage");
    return result.data;
  },
  async getUsageAnalyticsSummary(params) {
    const result = await apiClient.get<AdminUsageAnalyticsSummary>(
      `/admin/usage-analytics/summary${buildQueryString(params)}`
    );
    return result.data;
  },
  async getUsageAnalyticsHistory(params) {
    const result = await apiClient.get<AdminUsageHistoryResult>(
      `/admin/usage-analytics/history${buildQueryString(params)}`
    );
    return result.data;
  },
  async getAttributedVisits(params) {
    const result = await apiClient.get<AdminAttributedVisitsSummary>(
      `/admin/utm/attributed-visits${buildQueryString(params)}`
    );
    return result.data;
  },
  async getAttributedVisitsBreakdown(params) {
    const result = await apiClient.get<AdminAttributedVisitsBreakdown>(
      `/admin/utm/attributed-visits/breakdown${buildQueryString(params)}`
    );
    return result.data;
  },
  async getUtmOverview(params) {
    const result = await apiClient.get<AdminUtmOverview>(
      `/admin/utm/overview${buildQueryString(params)}`
    );
    return result.data;
  },
  async listUtmCampaigns(params) {
    const result = await apiClient.get<AdminUtmCampaignList>(
      `/admin/utm/campaigns${buildQueryString(params)}`
    );
    return result.data;
  },
  async createUtmCampaign(input) {
    const result = await apiClient.post<AdminUtmCampaign>(
      "/admin/utm/campaigns",
      input
    );
    return result.data;
  },
  async updateUtmCampaign(id, input) {
    const result = await apiClient.patch<AdminUtmCampaign>(
      `/admin/utm/campaigns/${id}`,
      input
    );
    return result.data;
  },
  async archiveUtmCampaign(id) {
    const result = await apiClient.post<AdminUtmCampaign>(
      `/admin/utm/campaigns/${id}/archive`
    );
    return result.data;
  },
  async listCandidates(params) {
    const result = await apiClient.get<Paginated<AdminCandidate>>(
      `/admin/candidates${buildQueryString(params)}`
    );
    return result.data;
  },
  async listCampaigns(params) {
    const result = await apiClient.get<Paginated<AdminCampaign>>(
      `/admin/campaigns${buildQueryString(params)}`
    );
    return result.data;
  },
  async listScreenings(params) {
    const result = await apiClient.get<Paginated<Record<string, unknown>>>(
      `/admin/screenings${buildQueryString(params)}`
    );
    return result.data;
  },
  async listInterviews(params) {
    const result = await apiClient.get<Paginated<Record<string, unknown>>>(
      `/admin/interviews${buildQueryString(params)}`
    );
    return result.data;
  },
  async listSourcingSessions(params) {
    const result = await apiClient.get<Paginated<AdminSourcingSession>>(
      `/admin/sourcing-sessions${buildQueryString(params)}`
    );
    return result.data;
  },
  async listVoiceDemoLeads(params) {
    const result = await apiClient.get<Paginated<AdminVoiceDemoLead>>(
      `/admin/voice-demo-leads${buildQueryString(params)}`
    );
    return result.data;
  },
  async listBackgroundJobs(params) {
    const result = await apiClient.get<Paginated<Record<string, unknown>>>(
      `/admin/background-jobs${buildQueryString(params)}`
    );
    return result.data;
  },
  async listPendingWorkerTasks(params) {
    const result = await apiClient.get<AdminPendingTasksResult>(
      `/admin/jobs/pending${buildQueryString(params)}`
    );
    return result.data;
  },
  async cancelWorkerTask(id) {
    const result = await apiClient.post(`/admin/jobs/${id}/cancel`);
    return result.data;
  },
  async retryWorkerTask(id) {
    const result = await apiClient.post(`/admin/jobs/${id}/retry`);
    return result.data;
  },
  async listWebhooks(params) {
    const result = await apiClient.get<Paginated<Record<string, unknown>>>(
      `/admin/webhooks${buildQueryString(params)}`
    );
    return result.data;
  },
  async getProviderHealth() {
    const result = await apiClient.get<{ providers: ProviderHealth[] }>(
      "/admin/provider-health"
    );
    return result.data;
  },
  async getPlatformSettings() {
    const result = await apiClient.get<AdminPlatformSettings>("/admin/platform-settings");
    return result.data;
  },
  async updatePlatformSettings(input) {
    const result = await apiClient.patch<AdminPlatformSettings>(
      "/admin/platform-settings",
      input,
      {
        sensitive: true,
      }
    );
    return result.data;
  },
  async listBlog(params) {
    const result = await apiClient.get<Paginated<BlogArticle>>(
      `/admin/blog${buildQueryString(params)}`
    );
    return result.data;
  },
  async createBlog(input) {
    const result = await apiClient.post<BlogArticle>("/admin/blog", input);
    return result.data;
  },
  async updateBlog(id, input) {
    const result = await apiClient.patch<BlogArticle>(`/admin/blog/${id}`, input);
    return result.data;
  },
  async deleteBlog(id) {
    const result = await apiClient.delete<{ deleted: boolean }>(`/admin/blog/${id}`);
    return result.data;
  },
  async publishBlog(id) {
    const result = await apiClient.post<BlogArticle>(`/admin/blog/${id}/publish`);
    return result.data;
  },
  async unpublishBlog(id) {
    const result = await apiClient.post<BlogArticle>(`/admin/blog/${id}/unpublish`);
    return result.data;
  },
  async listEmailTemplates(params) {
    const result = await apiClient.get<{ items: EmailTemplate[] }>(
      `/admin/email-templates${buildQueryString(params)}`
    );
    return result.data;
  },
  async getEmailTemplate(id) {
    const result = await apiClient.get<EmailTemplate>(`/admin/email-templates/${id}`);
    return result.data;
  },
  async updateEmailTemplate(id, input) {
    const result = await apiClient.patch<EmailTemplate>(`/admin/email-templates/${id}`, input);
    return result.data;
  },
  async sendEmailTemplateTest(id, input) {
    const result = await apiClient.post<{
      sent: boolean;
      to: string;
      subject: string;
      mailConfigured: boolean;
    }>(`/admin/email-templates/${id}/send-test`, input);
    return result.data;
  },
  async listWhatsAppTemplates() {
    const result = await apiClient.get<{ items: WhatsAppTemplate[] }>(
      "/admin/whatsapp-templates"
    );
    return result.data;
  },
  async createWhatsAppTemplate(input) {
    const result = await apiClient.post<WhatsAppTemplate>(
      "/admin/whatsapp-templates",
      input
    );
    return result.data;
  },
  async updateWhatsAppTemplate(id, input) {
    const result = await apiClient.patch<WhatsAppTemplate>(
      `/admin/whatsapp-templates/${id}`,
      input
    );
    return result.data;
  },
  async deleteWhatsAppTemplate(id) {
    const result = await apiClient.delete<{ deleted: boolean }>(
      `/admin/whatsapp-templates/${id}`
    );
    return result.data;
  },
  async sendWhatsAppTemplateTest(id, input) {
    const result = await apiClient.post<{
      sent: boolean;
      to: string;
      metaTemplateName: string | null;
      whatsappConfigured: boolean;
      previewBody: string;
      buttonLabel: string | null;
      buttonUrl: string;
    }>(`/admin/whatsapp-templates/${id}/send-test`, input);
    return result.data;
  },
  async listMetaWhatsAppTemplates() {
    const result = await apiClient.get<{ items: MetaWhatsAppTemplate[] }>(
      "/admin/whatsapp/meta-templates"
    );
    return result.data;
  },
  async listHiringFlows() {
    const result = await apiClient.get<ApiHiringFlow[]>("/admin/hiring-flows");
    return result.data;
  },
  async getHiringFlow(id) {
    const result = await apiClient.get<ApiHiringFlow>(`/admin/hiring-flows/${id}`);
    return result.data;
  },
  async createHiringFlow(input) {
    const result = await apiClient.post<ApiHiringFlow>("/admin/hiring-flows", input, {
      sensitive: true,
    });
    return result.data;
  },
  async updateHiringFlow(id, input) {
    const result = await apiClient.patch<ApiHiringFlow>(
      `/admin/hiring-flows/${id}`,
      input,
      { sensitive: true }
    );
    return result.data;
  },
  async archiveHiringFlow(id) {
    const result = await apiClient.delete<{ archived: boolean; id: string }>(
      `/admin/hiring-flows/${id}`
    );
    return result.data;
  },
  async assignHiringFlow(id, organizationIds) {
    const result = await apiClient.post<ApiHiringFlow>(
      `/admin/hiring-flows/${id}/assign`,
      { organizationIds }
    );
    return result.data;
  },
  async createVocallabsAgent(accountId, input) {
    const result = await apiClient.post<{ id: string | null; name: string }>(
      `/admin/vocallabs/agents${buildQueryString({ accountId })}`,
      input
    );
    return result.data;
  },
  async getVocallabsAgent(accountId, id) {
    const result = await apiClient.get<{
      id: string;
      name: string;
      contactId: string;
      welcomeMessage: string;
      agentPrompt: string;
      analyticsPrompt: string;
      language: string;
      callTokenId: string;
      voiceId: string;
      record: Record<string, unknown>;
    }>(`/admin/vocallabs/agents/${encodeURIComponent(id)}${buildQueryString({ accountId })}`);
    return result.data;
  },
  async updateVocallabsAgent(accountId, id, input) {
    const result = await apiClient.patch<{ id: string | null; name: string }>(
      `/admin/vocallabs/agents/${encodeURIComponent(id)}${buildQueryString({ accountId })}`,
      input
    );
    return result.data;
  },
  async listVocallabsAgents(accountId, params) {
    const result = await apiClient.get<{
      items: Array<{ id: string; name: string; createdAt: string | null }>;
      total: number;
      limit: number;
      offset: number;
    }>(`/admin/vocallabs/agents${buildQueryString({ ...params, accountId })}`);
    return result.data;
  },
  async listVocallabsVoices(accountId) {
    const result = await apiClient.get<{ items: Array<{ id: string; alias: string }> }>(
      `/admin/vocallabs/voices${buildQueryString({ accountId })}`
    );
    return result.data;
  },
  async listVocallabsCallTokens(accountId) {
    const result = await apiClient.get<{ items: Array<{ id: string; label: string }> }>(
      `/admin/vocallabs/call-tokens${buildQueryString({ accountId })}`
    );
    return result.data;
  },
  async listVocallabsAgentAssignments(agentId) {
    const result = await apiClient.get<{ items: VocallabsAgentAssignment[] }>(
      `/admin/vocallabs/agents/${encodeURIComponent(agentId)}/assignments`
    );
    return result.data;
  },
  async listVocallabsAgentsAssignedToOrganization(organizationId) {
    const result = await apiClient.get<{ items: Array<{ id: string; name: string }> }>(
      `/admin/vocallabs/organizations/${encodeURIComponent(organizationId)}/assigned-agents`
    );
    return result.data;
  },
  async assignVocallabsAgentUsers(agentId, input) {
    const result = await apiClient.put<{ items: VocallabsAgentAssignment[] }>(
      `/admin/vocallabs/agents/${encodeURIComponent(agentId)}/assignments`,
      input
    );
    return result.data;
  },
  async testVocallabsAgent(accountId, agentId, input) {
    const result = await apiClient.post<{ agentId: string; prospectId: string; call: unknown }>(
      `/admin/vocallabs/agents/${encodeURIComponent(agentId)}/test${buildQueryString({ accountId })}`,
      input
    );
    return result.data;
  },
  async listVocallabsAccounts() {
    const result = await apiClient.get<{ items: VocallabsAccountRow[] }>(
      "/admin/vocallabs/accounts"
    );
    return result.data;
  },
  async createVocallabsAccount(input) {
    const result = await apiClient.post<VocallabsAccountRow>("/admin/vocallabs/accounts", input);
    return result.data;
  },
  async updateVocallabsAccountKeys(id, input) {
    const result = await apiClient.put<VocallabsAccountRow>(
      `/admin/vocallabs/accounts/${encodeURIComponent(id)}/keys`,
      input
    );
    return result.data;
  },
  async linkVocallabsAccount(id, input) {
    const result = await apiClient.post<VocallabsAccountRow>(
      `/admin/vocallabs/accounts/${encodeURIComponent(id)}/link`,
      input
    );
    return result.data;
  },
  async removeVocallabsAccount(id) {
    const result = await apiClient.delete<{ removed: boolean; campaignsDetached: number }>(
      `/admin/vocallabs/accounts/${encodeURIComponent(id)}`
    );
    return result.data;
  },
  async getVocallabsAccountBalance(id) {
    const result = await apiClient.get<{ balance: number | null }>(
      `/admin/vocallabs/accounts/${encodeURIComponent(id)}/balance`
    );
    return result.data;
  },
  async setUpVocallabsAccountCallbacks(id) {
    const result = await apiClient.post<VocallabsCallbackSetup>(
      `/admin/vocallabs/accounts/${encodeURIComponent(id)}/callbacks`
    );
    return result.data;
  },
  async attachVocallabsAccountCampaigns(id) {
    const result = await apiClient.post<{ attached: number; skipped: number }>(
      `/admin/vocallabs/accounts/${encodeURIComponent(id)}/campaigns`
    );
    return result.data;
  },
  async listClientApiKeys(params) {
    const result = await apiClient.get<{
      items: ClientApiKeyRow[];
      total: number;
      limit: number;
      offset: number;
    }>(`/admin/vocallabs/client-api/api-keys${buildQueryString(params)}`);
    return result.data;
  },
  async revokeClientApiKey(id) {
    const result = await apiClient.post<ClientApiKeyRow>(
      `/admin/vocallabs/client-api/api-keys/${encodeURIComponent(id)}/revoke`
    );
    return result.data;
  },
  async listClientWebhooks(params) {
    const result = await apiClient.get<{
      items: ClientWebhookRow[];
      total: number;
      limit: number;
      offset: number;
    }>(`/admin/vocallabs/client-api/webhooks${buildQueryString(params)}`);
    return result.data;
  },
  async updateClientWebhook(organizationId, input) {
    const result = await apiClient.patch<ClientWebhookRow>(
      `/admin/vocallabs/client-api/webhooks/${encodeURIComponent(organizationId)}`,
      input
    );
    return result.data;
  },
  async listClientWebhookDeliveries(params) {
    const result = await apiClient.get<{
      items: ClientWebhookDeliveryRow[];
      total: number;
      limit: number;
      offset: number;
    }>(`/admin/vocallabs/client-api/deliveries${buildQueryString(params)}`);
    return result.data;
  },
  async getClientApiTransform(params) {
    const result = await apiClient.get<{
      organizationId: string;
      agentId: string;
      fieldMap: Record<string, string>;
      updatedAt: string | null;
      resolvedFrom: "agent" | "organization" | "global" | "builtin";
    }>(`/admin/vocallabs/client-api/transform${buildQueryString(params)}`);
    return result.data;
  },
  async updateClientApiTransform(input) {
    const result = await apiClient.put<{
      organizationId: string;
      agentId: string;
      fieldMap: Record<string, string>;
      updatedAt: string | null;
      resolvedFrom: "agent" | "organization" | "global" | "builtin";
    }>("/admin/vocallabs/client-api/transform", input);
    return result.data;
  },
  async listClientApiTransforms(params) {
    const result = await apiClient.get<{
      items: Array<{
        id: string;
        organizationId: string;
        agentId: string;
        fieldMap: Record<string, string>;
        updatedAt: string | null;
        resolvedFrom: "agent" | "organization" | "global" | "builtin";
      }>;
      total: number;
      limit: number;
      offset: number;
    }>(`/admin/vocallabs/client-api/transforms${buildQueryString(params)}`);
    return result.data;
  },
  async resendClientWebhookDelivery(id) {
    const result = await apiClient.post<{
      id: string;
      status: string;
      httpStatus: number | null;
      error: string;
      attemptCount: number;
    }>(`/admin/vocallabs/client-api/deliveries/${encodeURIComponent(id)}/resend`);
    return result.data;
  },
  async deleteClientApiTransform(params) {
    const result = await apiClient.delete<{
      deleted: boolean;
      organizationId: string;
      agentId: string;
    }>(`/admin/vocallabs/client-api/transform${buildQueryString(params)}`);
    return result.data;
  },
};

let mockWhatsAppTemplates: WhatsAppTemplate[] = [];

const mockAdminApi: AdminApi = {
  async getDashboard() {
    await simulateMockLatency();
    const { ADMIN_METRICS, ADMIN_CHARTS } = await import("@/lib/mock-admin");
    return {
      metrics: ADMIN_METRICS.map(({ icon: _, ...rest }) => {
        void _;
        return rest;
      }),
      charts: ADMIN_CHARTS,
    };
  },
  async listUsers(params) {
    await simulateMockLatency();
    const { ADMIN_USERS } = await import("@/lib/mock-admin");
    const page = Math.max(1, Number(params?.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(params?.limit) || 20));
    const q = String(params?.q || "")
      .trim()
      .toLowerCase();
    const filtered = q
      ? ADMIN_USERS.filter(
          (user) =>
            user.name.toLowerCase().includes(q) ||
            user.email.toLowerCase().includes(q) ||
            (user.phone || "").toLowerCase().includes(q) ||
            user.organisation.toLowerCase().includes(q)
        )
      : ADMIN_USERS;
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const safePage = Math.min(page, totalPages);
    const start = (safePage - 1) * limit;
    return {
      items: filtered.slice(start, start + limit),
      total,
      page: safePage,
      limit,
      totalPages,
    };
  },
  async getUser(id) {
    const list = await this.listUsers();
    const user = list.items.find((item) => item.id === id);
    if (!user) throw new Error("User not found");
    return user;
  },
  async createUser(input) {
    return {
      id: `u_${Date.now()}`,
      name: `${input.firstName} ${input.lastName}`,
      email: String(input.email),
      organisation: String(input.organizationName || "Workspace"),
      plan: "Starter",
      role: String(input.role || "recruiter"),
      status: "Active",
    };
  },
  async updateUser(id, input) {
    const user = await this.getUser(id);
    return { ...user, ...input };
  },
  async suspendUser(id) {
    const user = await this.getUser(id);
    return { ...user, status: "Suspended" };
  },
  async activateUser(id) {
    const user = await this.getUser(id);
    return { ...user, status: "Active" };
  },
  async resetPassword() {
    return { reset: true, temporaryPassword: "TempPass123!" };
  },
  async assignPlan(id, plan) {
    const user = await this.getUser(id);
    return { ...user, plan };
  },
  async adjustQuota() {
    return { ok: true };
  },
  async listOrganizations() {
    return { items: [], total: 0, page: 1, limit: 20, totalPages: 1 };
  },
  async listPlans() {
    await simulateMockLatency();
    const { ADMIN_PLANS, ADMIN_MODULES } = await import("@/lib/mock-admin");
    const FEATURE_KEY_BY_LABEL: Record<string, string> = {
      Sourcing: "sourcing",
      "People Scout": "peopleScout",
      Outreach: "outreach",
      "Huntlo 360": "huntlo360",
      Screening: "screening",
      Scheduling: "assessments",
      Analytics: "analytics",
      Integrations: "integrations",
      Team: "team",
    };
    const parseLimit = (value: string) => {
      const trimmed = value.trim().toLowerCase();
      if (!trimmed) return 0;
      if (trimmed === "unlimited" || trimmed === "custom") return 999_999_999;
      return Number(trimmed.replace(/[^\d]/g, "")) || 0;
    };
    return ADMIN_PLANS.map((plan) => {
      const featureAccess: Record<string, boolean> = {};
      for (const label of ADMIN_MODULES) {
        const key = FEATURE_KEY_BY_LABEL[label];
        if (key) featureAccess[key] = plan.modules.includes(label);
      }
      return {
        id: plan.id,
        name: plan.name,
        code: plan.code,
        description: plan.description,
        active: plan.active,
        public: plan.public,
        sortOrder: plan.sortOrder,
        isDefaultSignup: plan.isDefaultSignup,
        isTrialPlan: plan.isTrialPlan,
        trialDays: plan.trialDays,
        currency: plan.currency,
        billingCycles:
          plan.billingCycle === "Annual"
            ? (["yearly"] as const)
            : (["monthly", "yearly"] as const),
        prices: {
          monthly: plan.priceInrMonthly === "" ? null : Number(plan.priceInrMonthly),
          yearly: plan.priceInrYearly === "" ? null : Number(plan.priceInrYearly),
        },
        usdPrices: {
          monthly: plan.priceUsdMonthly === "" ? null : Number(plan.priceUsdMonthly),
          yearly: plan.priceUsdYearly === "" ? null : Number(plan.priceUsdYearly),
        },
        priceLabel: {
          monthly:
            plan.priceInrMonthly === ""
              ? "Custom"
              : plan.priceInrMonthly === "0"
                ? "Free"
                : `₹${Number(plan.priceInrMonthly).toLocaleString("en-IN")}`,
          yearly:
            plan.priceInrYearly === ""
              ? "Custom"
              : plan.priceInrYearly === "0"
                ? "Free"
                : `₹${Number(plan.priceInrYearly).toLocaleString("en-IN")}`,
        },
        usdPriceLabel: {
          monthly:
            plan.priceUsdMonthly === ""
              ? "Custom"
              : plan.priceUsdMonthly === "0"
                ? "Free"
                : `$${Number(plan.priceUsdMonthly).toLocaleString("en-US")}`,
          yearly:
            plan.priceUsdYearly === ""
              ? "Custom"
              : plan.priceUsdYearly === "0"
                ? "Free"
                : `$${Number(plan.priceUsdYearly).toLocaleString("en-US")}`,
        },
        limits: {
          candidate_search: parseLimit(plan.searchLimit),
          email_reveal: parseLimit(plan.emailRevealLimit),
          mobile_reveal: parseLimit(plan.mobileRevealLimit),
          people_scout: parseLimit(plan.peopleScoutLimit),
          easy_scout: parseLimit(plan.easyScoutLimit),
          easy_scout_email_reveal: parseLimit(plan.easyScoutEmailLimit),
          easy_scout_phone_reveal: parseLimit(plan.easyScoutPhoneLimit),
          email_outreach: parseLimit(plan.emailOutreachLimit),
          whatsapp_outreach: parseLimit(plan.whatsappLimit),
          ai_voice_minutes: parseLimit(plan.aiVoiceLimit),
          assessment_invites: parseLimit(plan.assessmentInviteLimit),
          team_seats: parseLimit(plan.teamMemberLimit),
          allowOverage: plan.allowOverage,
        },
        featureAccess,
      };
    });
  },
  async createPlan(input) {
    return {
      id: `plan_${Date.now()}`,
      name: String(input.name || "Plan"),
      code: String(input.code || "plan"),
      active: true,
      public: true,
      isDefaultSignup: Boolean(input.isDefaultSignup),
      isTrialPlan: Boolean(input.isTrialPlan),
      trialDays: Number(input.trialDays) || 14,
    };
  },
  async updatePlan(id, input) {
    return {
      id,
      name: String(input.name || "Plan"),
      code: "plan",
      active: input.active !== false,
      public: input.public !== false,
      isDefaultSignup: Boolean(input.isDefaultSignup),
      isTrialPlan: Boolean(input.isTrialPlan),
      trialDays: Number(input.trialDays) || 14,
    };
  },
  async setDefaultSignupPlan(id) {
    return {
      id,
      name: "Trial",
      code: "trial",
      active: true,
      isDefaultSignup: true,
      isTrialPlan: true,
      trialDays: 14,
    };
  },
  async listCoupons() {
    await simulateMockLatency();
    return [
      {
        id: "coupon_mock_1",
        code: "GROWTH10",
        description: "10% off Growth",
        discountType: "percent" as const,
        discountValue: 10,
        currency: null,
        planCodes: ["growth"],
        maxRedemptions: 100,
        maxPerOrganization: 1,
        appliedCount: 12,
        redemptionCount: 3,
        startsAt: null,
        expiresAt: null,
        active: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];
  },
  async createCoupon(input) {
    await simulateMockLatency();
    return {
      id: `coupon_${Date.now()}`,
      code: String(input.code || "CODE").toUpperCase(),
      description: (input.description as string) || null,
      discountType: (input.discountType as "percent" | "fixed") || "percent",
      discountValue: Number(input.discountValue) || 10,
      currency: (input.currency as "INR" | "USD" | null) ?? null,
      planCodes: (input.planCodes as string[]) || [],
      maxRedemptions: (input.maxRedemptions as number | null) ?? null,
      maxPerOrganization: Number(input.maxPerOrganization) || 1,
      appliedCount: 0,
      redemptionCount: 0,
      startsAt: null,
      expiresAt: null,
      active: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  },
  async updateCoupon(id, input) {
    await simulateMockLatency();
    const [row] = await this.listCoupons();
    return { ...row, id, ...input, updatedAt: new Date().toISOString() } as AdminCoupon;
  },
  async listCouponRedemptions() {
    await simulateMockLatency();
    return [];
  },
  async getUsage() {
    return { byAction: [], periodKey: "current" };
  },
  async getUsageAnalyticsSummary() {
    await simulateMockLatency();
    return {
      periodKey: "2026-07",
      breakdown: [
        {
          eventType: "people_scout_lookup" as const,
          sources: {
            user_cache: { count: 12, credits: 0 },
            shared_cache: { count: 34, credits: 34 },
            futurejobs: { count: 18, credits: 18 },
            not_found: { count: 6, credits: 0 },
          },
          total: { count: 70, credits: 52 },
        },
        {
          eventType: "email_unveil" as const,
          sources: {
            user_cache: { count: 8, credits: 0 },
            shared_cache: { count: 22, credits: 44 },
            futurejobs: { count: 15, credits: 30 },
            not_found: { count: 4, credits: 0 },
          },
          total: { count: 49, credits: 74 },
        },
        {
          eventType: "phone_unveil" as const,
          sources: {
            user_cache: { count: 5, credits: 0 },
            shared_cache: { count: 11, credits: 55 },
            futurejobs: { count: 9, credits: 45 },
            not_found: { count: 3, credits: 0 },
          },
          total: { count: 28, credits: 100 },
        },
      ],
      outreachCredits: [
        {
          metric: "email_outreach",
          label: "Email outreach",
          used: 420,
          limit: 2000,
          remaining: 1580,
        },
        {
          metric: "whatsapp_outreach",
          label: "WhatsApp outreach",
          used: 88,
          limit: 500,
          remaining: 412,
        },
        {
          metric: "ai_voice_minutes",
          label: "AI voice minutes",
          used: 36,
          limit: 100,
          remaining: 64,
        },
      ],
    };
  },
  async getUsageAnalyticsHistory() {
    await simulateMockLatency();
    return {
      history: [
        {
          id: "hist_1",
          createdAt: new Date().toISOString(),
          userId: "u_1",
          userName: "Ananya Sharma",
          userEmail: "ananya@acmetalent.com",
          metric: "people_scout",
          activity: "People Scout lookups",
          units: 1,
          relatedEntityType: "people_scout_lookup",
          relatedEntityId: "lookup_1",
        },
      ],
      pagination: { page: 1, limit: 50, total: 1, totalPages: 1 },
    };
  },
  async getAttributedVisits() {
    await simulateMockLatency();
    return {
      attributedVisits: 0,
      previousAttributedVisits: 0,
      windowDays: 30,
      change: "0%",
      trend: "flat" as const,
      comparison: "vs prior 30 days",
      updatedAt: new Date().toISOString(),
    };
  },
  async getAttributedVisitsBreakdown() {
    await simulateMockLatency();
    return {
      windowDays: 30,
      total: 0,
      bySource: [],
      byMedium: [],
      byCampaign: [],
      recent: [],
      updatedAt: new Date().toISOString(),
    };
  },
  async getUtmOverview() {
    await simulateMockLatency();
    return {
      windowDays: 30,
      visits: {
        value: 0,
        previous: 0,
        change: "0%",
        trend: "flat" as const,
        comparison: "vs prior 30 days",
      },
      signups: {
        value: 0,
        previous: 0,
        change: "0%",
        trend: "flat" as const,
        comparison: "attributed signups",
      },
      demos: {
        value: 0,
        previous: 0,
        change: "0%",
        trend: "flat" as const,
        comparison: "Book Demo clicks",
      },
      conversions: {
        value: 0,
        previous: 0,
        change: "0%",
        trend: "flat" as const,
        comparison: "signup conversions",
      },
      daily: [],
      campaigns: [],
      recentEvents: [],
      updatedAt: new Date().toISOString(),
    };
  },
  async listUtmCampaigns() {
    await simulateMockLatency();
    return {
      windowDays: 30,
      items: [],
      updatedAt: new Date().toISOString(),
    };
  },
  async createUtmCampaign(input) {
    await simulateMockLatency();
    return {
      id: `utm_camp_${Date.now()}`,
      name: input.name,
      utmSource: input.utmSource,
      utmMedium: input.utmMedium,
      utmCampaign: input.utmCampaign,
      utmContent: input.utmContent ?? null,
      utmTerm: input.utmTerm ?? null,
      landingPath: input.landingPath || "/",
      notes: input.notes ?? null,
      status: "active" as const,
      createdBy: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      stats: { visits: 0, signups: 0, demos: 0, conversions: 0 },
    };
  },
  async updateUtmCampaign(id, input) {
    await simulateMockLatency();
    return {
      id,
      name: input.name || "Campaign",
      utmSource: input.utmSource || "source",
      utmMedium: input.utmMedium || "medium",
      utmCampaign: input.utmCampaign || "campaign",
      utmContent: input.utmContent ?? null,
      utmTerm: input.utmTerm ?? null,
      landingPath: input.landingPath || "/",
      notes: input.notes ?? null,
      status: input.status || "active",
      createdBy: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      stats: { visits: 0, signups: 0, demos: 0, conversions: 0 },
    };
  },
  async archiveUtmCampaign(id) {
    await simulateMockLatency();
    return {
      id,
      name: "Archived campaign",
      utmSource: "source",
      utmMedium: "medium",
      utmCampaign: "campaign",
      utmContent: null,
      utmTerm: null,
      landingPath: "/",
      notes: null,
      status: "archived" as const,
      createdBy: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      stats: { visits: 0, signups: 0, demos: 0, conversions: 0 },
    };
  },
  async listCandidates() {
    await simulateMockLatency();
    const { ADMIN_CANDIDATES } = await import("@/lib/mock-admin");
    return {
      items: ADMIN_CANDIDATES,
      total: ADMIN_CANDIDATES.length,
      page: 1,
      limit: 20,
      totalPages: 1,
    };
  },
  async listCampaigns(params) {
    await simulateMockLatency();
    const { ADMIN_CAMPAIGNS } = await import("@/lib/mock-admin");
    const page = Math.max(1, Number(params?.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(params?.limit) || 20));
    const q = String(params?.q || "")
      .trim()
      .toLowerCase();
    const filtered = q
      ? ADMIN_CAMPAIGNS.filter(
          (campaign) =>
            campaign.name.toLowerCase().includes(q) ||
            campaign.workspace.toLowerCase().includes(q)
        )
      : ADMIN_CAMPAIGNS;
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const safePage = Math.min(page, totalPages);
    const start = (safePage - 1) * limit;
    return {
      items: filtered.slice(start, start + limit),
      total,
      page: safePage,
      limit,
      totalPages,
    };
  },
  async listScreenings() {
    return { items: [], total: 0, page: 1, limit: 20, totalPages: 1 };
  },
  async listInterviews() {
    return { items: [], total: 0, page: 1, limit: 20, totalPages: 1 };
  },
  async listVoiceDemoLeads(params) {
    await simulateMockLatency();
    const page = Math.max(1, Number(params?.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(params?.limit) || 20));
    return {
      items: [] as AdminVoiceDemoLead[],
      total: 0,
      page,
      limit,
      totalPages: 1,
    };
  },
  async listSourcingSessions(params) {
    await simulateMockLatency();
    const page = Math.max(1, Number(params?.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(params?.limit) || 20));
    const samples: AdminSourcingSession[] = [
      {
        id: "ss1",
        title: "Senior React engineers in Bengaluru",
        query: "Senior React engineers in Bengaluru with 5+ years",
        status: "completed",
        userId: "u1",
        userName: "Ananya Sharma",
        userEmail: "ananya@acmetalent.in",
        organizationId: "org1",
        organisation: "Acme Talent Partners",
        totalResults: 128,
        quotaConsumed: 1,
        createdAt: new Date().toISOString(),
        completedAt: new Date().toISOString(),
      },
      {
        id: "ss2",
        title: "Product managers – remote India",
        query: "Product managers remote India B2B SaaS",
        status: "polling",
        userId: "u2",
        userName: "Rahul Verma",
        userEmail: "rahul@northstar.hiring",
        organizationId: "org2",
        organisation: "Northstar Hiring",
        totalResults: 42,
        quotaConsumed: 1,
        createdAt: new Date(Date.now() - 3600_000).toISOString(),
        completedAt: null,
      },
    ];
    const q = String(params?.q || "")
      .trim()
      .toLowerCase();
    const filtered = q
      ? samples.filter(
          (row) =>
            row.title.toLowerCase().includes(q) ||
            row.query.toLowerCase().includes(q) ||
            row.userName.toLowerCase().includes(q) ||
            row.userEmail.toLowerCase().includes(q) ||
            row.organisation.toLowerCase().includes(q)
        )
      : samples;
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const safePage = Math.min(page, totalPages);
    const start = (safePage - 1) * limit;
    return {
      items: filtered.slice(start, start + limit),
      total,
      page: safePage,
      limit,
      totalPages,
    };
  },
  async listBackgroundJobs() {
    return { items: [], total: 0, page: 1, limit: 20, totalPages: 1 };
  },
  async listPendingWorkerTasks() {
    await simulateMockLatency();
    return {
      summary: {
        backgroundDue: 0,
        backgroundScheduled: 0,
        outreachDue: 0,
        outreachScheduled: 0,
        outreachInFlight: 0,
        outreachFailed24h: 0,
        campaignDue: 0,
        campaignScheduled: 0,
        inFlight: 0,
        failed24h: 0,
      },
      items: [],
      total: 0,
      limit: 100,
      offset: 0,
    };
  },
  async cancelWorkerTask() {
    await simulateMockLatency();
    return { cancelled: true };
  },
  async retryWorkerTask() {
    await simulateMockLatency();
    return { retried: true };
  },
  async listWebhooks() {
    return { items: [], total: 0, page: 1, limit: 20, totalPages: 1 };
  },
  async getProviderHealth() {
    await simulateMockLatency();
    const { PLATFORM_SETTINGS } = await import("@/lib/mock-admin");
    return {
      providers: PLATFORM_SETTINGS.map((p) => ({
        id: p.id,
        name: p.name,
        configured: p.status === "Connected",
        status: p.status.toLowerCase().replace(/\s+/g, "_"),
        lastTested: null,
        maskedIdentifier: p.fields?.[0]?.value ?? null,
        errorSummary: null,
      })),
    };
  },
  async getPlatformSettings() {
    const health = await this.getProviderHealth();
    const {
      ROSHNI_INTRODUCTION,
      ROSHNI_AGENT_PROMPT_TEMPLATE,
    } = await import("@/lib/roshni-agent-prompt");
    const metricCosts = {
      candidate_search: 1,
      email_reveal: 2,
      mobile_reveal: 5,
      people_scout: 1,
      easy_scout: 1,
      easy_scout_email_reveal: 2,
      easy_scout_phone_reveal: 5,
      email_outreach: 1,
      whatsapp_outreach: 2,
      ai_voice_minutes: 1,
      assessment_invites: 1,
      team_seats: 1,
    };
    return {
      maintenanceMode: false,
      featureFlags: {},
      providers: health.providers,
      metricCosts,
      metricCostDefaults: { ...metricCosts },
      metricCostLabels: {
        candidate_search: "Candidate searches",
        email_reveal: "Email reveals",
        mobile_reveal: "Mobile reveals",
        people_scout: "People Scout lookups",
        easy_scout: "Easy Scout lookups",
        easy_scout_email_reveal: "Easy Scout email reveals",
        easy_scout_phone_reveal: "Easy Scout phone reveals",
        email_outreach: "Email outreach",
        whatsapp_outreach: "WhatsApp outreach",
        ai_voice_minutes: "AI voice minutes",
        assessment_invites: "Assessment invites",
        team_seats: "Team seats",
      },
      roshniPrompt: {
        introduction: null,
        agentPrompt: null,
        version: 0,
        effectiveIntroduction: ROSHNI_INTRODUCTION,
        effectiveAgentPrompt: ROSHNI_AGENT_PROMPT_TEMPLATE,
        introductionSource: "file" as const,
        agentPromptSource: "file" as const,
        bundledIntroduction: ROSHNI_INTRODUCTION,
        bundledAgentPrompt: ROSHNI_AGENT_PROMPT_TEMPLATE,
      },
    };
  },
  async updatePlatformSettings(input) {
    const current = await this.getPlatformSettings();
    const patch = input as {
      metricCosts?: Record<string, number>;
      roshniPrompt?: { introduction?: string | null; agentPrompt?: string | null };
    };
    if (patch.metricCosts) {
      return {
        ...current,
        ...input,
        metricCosts: { ...current.metricCosts, ...patch.metricCosts },
      } as AdminPlatformSettings;
    }
    if (!patch.roshniPrompt) return { ...current, ...input } as AdminPlatformSettings;
    const nextIntro =
      patch.roshniPrompt.introduction === undefined
        ? current.roshniPrompt!.introduction
        : patch.roshniPrompt.introduction;
    const nextAgent =
      patch.roshniPrompt.agentPrompt === undefined
        ? current.roshniPrompt!.agentPrompt
        : patch.roshniPrompt.agentPrompt;
    const version =
      nextIntro !== current.roshniPrompt!.introduction ||
      nextAgent !== current.roshniPrompt!.agentPrompt
        ? current.roshniPrompt!.version + 1
        : current.roshniPrompt!.version;
    return {
      ...current,
      roshniPrompt: {
        ...current.roshniPrompt!,
        introduction: nextIntro ?? null,
        agentPrompt: nextAgent ?? null,
        version,
        effectiveIntroduction:
          String(nextIntro || "").trim() || current.roshniPrompt!.bundledIntroduction,
        effectiveAgentPrompt:
          String(nextAgent || "").trim() || current.roshniPrompt!.bundledAgentPrompt,
        introductionSource: String(nextIntro || "").trim() ? "db" : "file",
        agentPromptSource: String(nextAgent || "").trim() ? "db" : "file",
      },
    };
  },
  async listBlog() {
    await simulateMockLatency();
    const { BLOG_ARTICLES } = await import("@/lib/mock-admin");
    return {
      items: BLOG_ARTICLES.map((article, index) => ({
        ...article,
        id: `blog_${index}`,
        status: article.status === "Published" ? "published" : "draft",
        seoStatus: "ok",
        publishedAt: article.publishedAt || null,
        body: "",
        tags: [],
        featured: false,
      })),
      total: BLOG_ARTICLES.length,
      page: 1,
      limit: 20,
      totalPages: 1,
    };
  },
  async createBlog(input) {
    const status = String(input.status || "draft");
    return {
      id: `blog_${Date.now()}`,
      title: String(input.title || "Untitled"),
      slug: String(input.slug || "untitled"),
      category: String(input.category || "playbooks"),
      author: String(input.author || "Huntlo Team"),
      excerpt: String(input.excerpt || ""),
      body: String(input.body || ""),
      coverImageUrl: String(input.coverImageUrl || ""),
      tags: Array.isArray(input.tags) ? (input.tags as string[]) : [],
      seoTitle: String(input.seoTitle || ""),
      seoDescription: String(input.seoDescription || ""),
      ogImageUrl: String(input.ogImageUrl || ""),
      featured: Boolean(input.featured),
      status,
      seoStatus: String(input.seoStatus || "missing"),
      publishedAt: status === "published" ? new Date().toISOString() : null,
    };
  },
  async updateBlog(id, input) {
    const status = String(input.status || "draft");
    return {
      id,
      title: String(input.title || "Untitled"),
      slug: String(input.slug || "untitled"),
      category: String(input.category || "playbooks"),
      author: String(input.author || "Huntlo Team"),
      excerpt: String(input.excerpt || ""),
      body: String(input.body || ""),
      coverImageUrl: String(input.coverImageUrl || ""),
      tags: Array.isArray(input.tags) ? (input.tags as string[]) : [],
      seoTitle: String(input.seoTitle || ""),
      seoDescription: String(input.seoDescription || ""),
      ogImageUrl: String(input.ogImageUrl || ""),
      featured: Boolean(input.featured),
      status,
      seoStatus: String(input.seoStatus || "ok"),
      publishedAt: status === "published" ? new Date().toISOString() : null,
    };
  },
  async deleteBlog() {
    return { deleted: true };
  },
  async publishBlog(id) {
    return {
      id,
      title: "Published",
      slug: "published",
      category: "Product",
      author: "Huntlo",
      excerpt: "",
      status: "published",
      seoStatus: "ok",
      publishedAt: new Date().toISOString(),
    };
  },
  async unpublishBlog(id) {
    const article = await this.publishBlog(id);
    return { ...article, status: "draft", publishedAt: null };
  },
  async listEmailTemplates(params) {
    await simulateMockLatency();
    const eventItems: EmailTemplate[] = [
      {
        id: "email_tpl_event_first_search",
        key: "event.first_search_completed",
        type: "event",
        dayOffset: 0,
        name: "Search completed · unlock nudge",
        subject: "Your shortlist is ready.",
        bodyHtml:
          "<p>Hi {{firstName}},</p><p>Great start.</p><p>Now unlock a profile to view verified contact details and continue your hiring workflow.</p>",
        bodyText:
          "Hi {{firstName}},\n\nGreat start.\n\nNow unlock a profile to view verified contact details and continue your hiring workflow.",
        enabled: true,
      },
      {
        id: "email_tpl_event_no_search",
        key: "event.no_search",
        type: "event",
        dayOffset: 1,
        name: "No search · cool-off nudge",
        subject: "Stop searching with filters. Start hiring with intent.",
        bodyHtml: "<p>Hi {{firstName}},</p><p>Simply describe your ideal hire.</p>",
        bodyText: "Hi {{firstName}},\n\nSimply describe your ideal hire.",
        enabled: true,
      },
      {
        id: "email_tpl_event_campaign_draft",
        key: "event.campaign_draft",
        type: "event",
        dayOffset: 2,
        name: "Campaign draft · launch nudge",
        subject: "Your campaign is almost ready.",
        bodyHtml: "<p>Hi {{firstName}},</p><p>Review and launch your campaign today.</p>",
        bodyText: "Hi {{firstName}},\n\nReview and launch your campaign today.",
        enabled: true,
      },
      {
        id: "email_tpl_event_campaign_live",
        key: "event.campaign_live",
        type: "event",
        dayOffset: 3,
        name: "Campaign live · confirmation",
        subject: "Your campaign is live.",
        bodyHtml: "<p>Hi {{firstName}},</p><p>We'll notify you as replies arrive.</p>",
        bodyText: "Hi {{firstName}},\n\nWe'll notify you as replies arrive.",
        enabled: true,
      },
      {
        id: "email_tpl_event_no_replies",
        key: "event.no_replies",
        type: "event",
        dayOffset: 4,
        name: "No replies · optimize nudge",
        subject: "Let's improve your response rate.",
        bodyHtml: "<p>Hi {{firstName}},</p><p>Review your campaign and continue hiring.</p>",
        bodyText: "Hi {{firstName}},\n\nReview your campaign and continue hiring.",
        enabled: true,
      },
      {
        id: "email_tpl_event_first_reply",
        key: "event.first_reply",
        type: "event",
        dayOffset: 5,
        name: "First reply · habit loop",
        subject: "Someone replied.",
        bodyHtml: "<p>Hi {{firstName}},</p><p>Continue the conversation inside Huntlo.</p>",
        bodyText: "Hi {{firstName}},\n\nContinue the conversation inside Huntlo.",
        enabled: true,
      },
      {
        id: "email_tpl_event_try_ai_voice",
        key: "event.try_ai_voice",
        type: "event",
        dayOffset: 6,
        name: "Try AI Voice · cool-off nudge",
        subject: "Let AI qualify candidates for you.",
        bodyHtml:
          "<p>Hi {{firstName}},</p><p>Let Huntlo's AI Voice Recruiter handle the first conversation.</p>",
        bodyText:
          "Hi {{firstName}},\n\nLet Huntlo's AI Voice Recruiter handle the first conversation.",
        enabled: true,
      },
    ];
    const dripItems: EmailTemplate[] = [0, 6, 7].map((dayOffset) => ({
      id: `email_tpl_${dayOffset}`,
      key: `post_signup.day_${dayOffset}`,
      type: "post_signup" as const,
      dayOffset,
      name: `Day ${dayOffset}`,
      subject: `Mock subject day ${dayOffset}`,
      bodyHtml: `<p>Hi {{firstName}}, mock body for day ${dayOffset}.</p>`,
      bodyText: `Hi {{firstName}}, mock body for day ${dayOffset}.`,
      enabled: true,
    }));

    if (params?.type === "event") return { items: eventItems };
    if (params?.type === "post_signup") return { items: dripItems };
    return { items: [...dripItems, ...eventItems] };
  },
  async getEmailTemplate(id) {
    const { items } = await this.listEmailTemplates();
    return items.find((item) => item.id === id) ?? items[0];
  },
  async updateEmailTemplate(id, input) {
    const existing = await this.getEmailTemplate(id);
    return {
      ...existing,
      name: String(input.name ?? existing.name),
      subject: String(input.subject ?? existing.subject),
      bodyHtml: String(input.bodyHtml ?? existing.bodyHtml),
      bodyText: String(input.bodyText ?? existing.bodyText),
      enabled: input.enabled !== undefined ? Boolean(input.enabled) : existing.enabled,
    };
  },
  async sendEmailTemplateTest(_id, input) {
    await simulateMockLatency();
    return {
      sent: true,
      to: input.to,
      subject: "Mock test email",
      mailConfigured: true,
    };
  },
  async listWhatsAppTemplates() {
    await simulateMockLatency();
    return { items: [...mockWhatsAppTemplates] };
  },
  async createWhatsAppTemplate(input) {
    await simulateMockLatency();
    const created: WhatsAppTemplate = {
      id: `wa-mock-${Date.now()}`,
      key: `wa.${input.name.toLowerCase().replace(/\s+/g, "_").slice(0, 40)}`,
      name: input.name,
      bodyText: input.bodyText ?? "",
      enabled: input.enabled !== undefined ? Boolean(input.enabled) : true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    mockWhatsAppTemplates = [created, ...mockWhatsAppTemplates];
    return created;
  },
  async updateWhatsAppTemplate(id, input) {
    await simulateMockLatency();
    const index = mockWhatsAppTemplates.findIndex((item) => item.id === id);
    if (index < 0) throw new Error("WhatsApp template not found");
    const existing = mockWhatsAppTemplates[index];
    const updated: WhatsAppTemplate = {
      ...existing,
      name: String(input.name ?? existing.name),
      bodyText: String(input.bodyText ?? existing.bodyText),
      enabled:
        input.enabled !== undefined ? Boolean(input.enabled) : existing.enabled,
      updatedAt: new Date().toISOString(),
    };
    mockWhatsAppTemplates = mockWhatsAppTemplates.map((item) =>
      item.id === id ? updated : item
    );
    return updated;
  },
  async deleteWhatsAppTemplate(id) {
    await simulateMockLatency();
    mockWhatsAppTemplates = mockWhatsAppTemplates.filter((item) => item.id !== id);
    return { deleted: true };
  },
  async sendWhatsAppTemplateTest(_id, input) {
    await simulateMockLatency();
    return {
      sent: true,
      to: input.to,
      metaTemplateName: "welcome_signup",
      whatsappConfigured: true,
      previewBody: `Hi ${input.firstName || "Alex"},\nWelcome to Huntlo\nYour 7-day trial is now active.\nLet's help you find your first candidate today.`,
      buttonLabel: "Start Here",
      buttonUrl: "https://example.com/login",
    };
  },
  async listMetaWhatsAppTemplates() {
    await simulateMockLatency();
    return {
      items: [
        {
          id: "resume_share",
          name: "resume_share",
          language: "en",
          status: "APPROVED",
          category: "UTILITY",
          body: "Hi {{1}},\n\nFollowing your recent call regarding the {{2}} position, please share your updated resume here.",
          variableCount: 2,
        },
      ],
    };
  },
  async listHiringFlows() {
    await simulateMockLatency();
    return [];
  },
  async getHiringFlow() {
    await simulateMockLatency();
    throw new Error("Not found");
  },
  async createHiringFlow(input) {
    await simulateMockLatency();
    return {
      id: `flow-mock-${Date.now()}`,
      organizationId: null,
      ownerUserId: "admin",
      ownerName: "Admin",
      scope: "platform",
      sourceFlowId: null,
      name: input.name,
      description: input.description ?? null,
      category: input.category || "general",
      status: input.status || "active",
      steps: input.steps || [],
      entryStepId: input.entryStepId || null,
      firstMessageLocked: false,
      usageCount: 0,
      archivedAt: null,
      assignedOrganizations: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  },
  async updateHiringFlow(id, input) {
    await simulateMockLatency();
    const created = await this.createHiringFlow({
      name: input.name || "Hiring flow",
      ...input,
    });
    return { ...created, id };
  },
  async archiveHiringFlow(id) {
    await simulateMockLatency();
    return { archived: true, id };
  },
  async assignHiringFlow(id) {
    await simulateMockLatency();
    return this.getHiringFlow(id);
  },
  async createVocallabsAgent(_accountId, input) {
    await simulateMockLatency();
    return { id: `agent-mock-${Date.now()}`, name: input.name };
  },
  async getVocallabsAgent(_accountId, id) {
    await simulateMockLatency();
    return {
      id,
      name: "",
      contactId: "",
      welcomeMessage: "",
      agentPrompt: "",
      analyticsPrompt: "",
      language: "",
      callTokenId: "",
      voiceId: "",
      record: {},
    };
  },
  async updateVocallabsAgent(_accountId, id, input) {
    await simulateMockLatency();
    return { id, name: input.name };
  },
  async listVocallabsAgents(_accountId, params) {
    await simulateMockLatency();
    return { items: [], total: 0, limit: params?.limit ?? 50, offset: params?.offset ?? 0 };
  },
  async listVocallabsVoices(_accountId) {
    await simulateMockLatency();
    return {
      items: [
        { id: "voice-aliya", alias: "Aliya" },
        { id: "voice-lakshmi", alias: "Lakshmi" },
      ],
    };
  },
  async listVocallabsCallTokens(_accountId) {
    await simulateMockLatency();
    return {
      items: [{ id: "call-token-main", label: "Main line" }],
    };
  },
  async listVocallabsAgentAssignments() {
    await simulateMockLatency();
    return { items: [] };
  },
  async listVocallabsAgentsAssignedToOrganization() {
    await simulateMockLatency();
    return { items: [] };
  },
  async testVocallabsAgent(_accountId, agentId) {
    await simulateMockLatency();
    return { agentId, prospectId: "prospect-test", call: { status: "success" } };
  },
  async assignVocallabsAgentUsers(agentId, input) {
    await simulateMockLatency();
    return {
      items: input.userIds.map((userId) => ({
        id: userId,
        userId,
        agentId,
        agentName: input.agentName,
        name: "",
        email: "",
        phone: "",
        organisation: "",
        organizationId: "",
        role: "",
        status: "",
      })),
    };
  },
  async listVocallabsAccounts() {
    await simulateMockLatency();
    return { items: [] };
  },
  async createVocallabsAccount() {
    await simulateMockLatency();
    throw new Error("Calling accounts need the live API.");
  },
  async updateVocallabsAccountKeys() {
    await simulateMockLatency();
    throw new Error("Calling accounts need the live API.");
  },
  async linkVocallabsAccount() {
    await simulateMockLatency();
    throw new Error("Calling accounts need the live API.");
  },
  async removeVocallabsAccount() {
    await simulateMockLatency();
    return { removed: true, campaignsDetached: 0 };
  },
  async getVocallabsAccountBalance() {
    await simulateMockLatency();
    return { balance: null };
  },
  async setUpVocallabsAccountCallbacks() {
    await simulateMockLatency();
    throw new Error("Calling accounts need the live API.");
  },
  async attachVocallabsAccountCampaigns() {
    await simulateMockLatency();
    return { attached: 0, skipped: 0 };
  },
  async listClientApiKeys(params) {
    await simulateMockLatency();
    return { items: [], total: 0, limit: params?.limit ?? 50, offset: params?.offset ?? 0 };
  },
  async revokeClientApiKey(id) {
    await simulateMockLatency();
    return {
      id,
      organizationId: "",
      maskedKey: "hlk_…xxxx",
      label: "Default",
      revokedAt: new Date().toISOString(),
      lastUsedAt: null,
      createdAt: null,
      active: false,
    };
  },
  async listClientWebhooks(params) {
    await simulateMockLatency();
    return { items: [], total: 0, limit: params?.limit ?? 50, offset: params?.offset ?? 0 };
  },
  async updateClientWebhook(organizationId, input) {
    await simulateMockLatency();
    return {
      id: organizationId,
      organizationId,
      url: input.url || "",
      enabled: input.enabled !== false,
      lastDeliveryStatus: "",
      lastDeliveryAt: null,
      lastDeliveryHttpStatus: null,
      lastDeliveryError: "",
      updatedAt: new Date().toISOString(),
    };
  },
  async listClientWebhookDeliveries(params) {
    await simulateMockLatency();
    return { items: [], total: 0, limit: params?.limit ?? 50, offset: params?.offset ?? 0 };
  },
  async getClientApiTransform(params) {
    await simulateMockLatency();
    return {
      organizationId: params?.organizationId || "",
      agentId: params?.agentId || "",
      fieldMap: {
        callId: "callId",
        status: "status",
        phone: "phone",
        summary: "summary",
        transcript: "transcript",
        recordingUrl: "recordingUrl",
        duration: "duration",
        endedAt: "endedAt",
        agentId: "agentId",
      },
      updatedAt: null,
      resolvedFrom: "builtin" as const,
    };
  },
  async updateClientApiTransform(input) {
    await simulateMockLatency();
    return {
      organizationId: input.organizationId || "",
      agentId: input.agentId || "",
      fieldMap: input.fieldMap,
      updatedAt: new Date().toISOString(),
      resolvedFrom: input.agentId
        ? ("agent" as const)
        : input.organizationId
          ? ("organization" as const)
          : ("global" as const),
    };
  },
  async listClientApiTransforms(params) {
    await simulateMockLatency();
    return { items: [], total: 0, limit: params?.limit ?? 50, offset: params?.offset ?? 0 };
  },
  async resendClientWebhookDelivery(id) {
    await simulateMockLatency();
    return { id, status: "success", httpStatus: 200, error: "", attemptCount: 1 };
  },
  async deleteClientApiTransform(params) {
    await simulateMockLatency();
    return {
      deleted: true,
      organizationId: params?.organizationId || "",
      agentId: params?.agentId || "",
    };
  },
};

export const adminApi = createDomainService({
  mock: mockAdminApi,
  live: liveAdminApi,
});
