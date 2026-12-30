import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import cors from 'cors';
import cookieParser from 'cookie-parser';
import express, { type Express } from 'express';
import helmet from 'helmet';

import { getCorsOptions } from './config/cors.js';
import { getEnv } from './config/env.js';
import { authRouter, onboardingRouter } from './modules/auth/index.js';
import {
  organizationRouter,
  rolesRouter,
  teamRouter,
} from './modules/organizations/index.js';
import { jobsRouter } from './modules/jobs/index.js';
import { sourcingRouter } from './modules/sourcing/index.js';
import {
  candidateImportsRouter,
  candidateListsRouter,
  candidatePoolRouter,
  candidatesRouter,
} from './modules/candidates/index.js';
import { peopleScoutRouter } from './modules/people-scout/index.js';
import { easyScoutRouter } from './modules/easy-scout/index.js';
import {
  adminPlansRouter,
  publicPricingRouter,
  plansRouter,
  usageRouter,
} from './modules/plans/index.js';
import { integrationsRouter } from './modules/integrations/index.js';
import { outreachRouter, campaignRoutes } from './modules/outreach/index.js';
import { conversationsRouter } from './modules/conversations/index.js';
import { huntlo360Router } from './modules/huntlo-360/index.js';
import { screeningRouter, hyrefastWebhookRouter } from './modules/screening/index.js';
import {
  hunarVoiceWebhookRouter,
  voiceDefaultsRouter,
  zyastraVoiceWebhookRouter,
} from './modules/voice/index.js';
import {
  assessmentsRouter,
  assessmentWebhookRouter,
} from './modules/assessments/index.js';
import {
  interviewsRouter,
  availabilityRouter,
  schedulingRouter,
  calendlyWebhookRouter,
} from './modules/scheduling/index.js';
import {
  adminCouponsRouter,
  billingRouter,
  dodoWebhookRouter,
  razorpayWebhookRouter,
} from './modules/billing/index.js';
import {
  analyticsRouter,
  dashboardRouter,
  reportsRouter,
} from './modules/analytics/index.js';
import {
  notificationsRouter,
  realtimeRouter,
} from './modules/notifications/index.js';
import { adminJobsRouter, adminConsoleRouter } from './modules/admin/index.js';
import {
  adminWebhooksRouter,
  webhooksRouter,
} from './modules/webhooks/index.js';
import {
  auditLogsRouter,
  preferencesRouter,
  profileRouter,
  settingsRouter,
  usersMeRouter,
} from './modules/users/index.js';
import { errorHandler } from './middleware/error-handler.js';

import { notFoundHandler } from './middleware/not-found.js';
import { requestIdMiddleware } from './middleware/request-id.js';
import { requestTimingMiddleware } from './middleware/request-timing.js';
import { futureJobsActorMiddleware } from './providers/future-jobs/futureJobs.actor-context.js';
import {
  healthRouter,
  openApiRouter,
  publicBlogRouter,
  webhookRouter,
} from './modules/public/index.js';
import { publicUtmRouter } from './modules/utm/index.js';
import { aiVoiceDemoRouter } from './modules/ai-voice-demo/index.js';
import { blogLeadRouter } from './modules/blog-leads/index.js';
import { vocallabsRouter } from './modules/vocallabs/vocallabs.routes.js';
import { vocallabsLiveRouter } from './modules/vocallabs/vocallabs-live.routes.js';
import {
  clientDeveloperRouter,
  clientPublicCallRouter,
  clientPublicCampaignRouter,
  clientRecordingRouter,
} from './modules/vocallabs/client-api.routes.js';
import {
  vocallabsPostWebhookRouter,
  vocallabsPreWebhookRouter,
  vocallabsWebhookRouter,
} from './modules/vocallabs/vocallabs-webhook.routes.js';
import { adminClientApiRouter } from './modules/admin/admin-client-api.routes.js';
import { adminVocallabsAccountsRouter } from './modules/admin/admin-vocallabs-accounts.routes.js';

/** Backend/public — drop images and other static assets here. Served at /static. */
export function getStaticDir(): string {
  return path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
}

export function createApp(): Express {
  const app = express();
  const env = getEnv();
  const staticDir = getStaticDir();

  if (!fs.existsSync(staticDir)) {
    fs.mkdirSync(staticDir, { recursive: true });
  }

  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  app.use(requestIdMiddleware);
  app.use(futureJobsActorMiddleware);
  app.use(
    helmet({
      contentSecurityPolicy: env.APP_ENV === 'production' ? undefined : false,
      crossOriginEmbedderPolicy: false,
    })
  );
  app.use(cors(getCorsOptions()));
  app.use(cookieParser());

  // Webhook routes require raw body capture before JSON parsing.
  // Mount before the shared webhook routers so those parsers do not consume this body first.
  app.use('/api/v1/webhooks/vocallabs-pre', vocallabsPreWebhookRouter);
  app.use('/api/v1/webhooks/vocallabs-post', vocallabsPostWebhookRouter);
  app.use('/api/v1/public/webhooks/vocallabs-pre', vocallabsPreWebhookRouter);
  app.use('/api/v1/public/webhooks/vocallabs-post', vocallabsPostWebhookRouter);
  app.use('/api/v1/webhooks/vocallabs', vocallabsWebhookRouter);
  app.use('/api/v1/public/webhooks/vocallabs', vocallabsWebhookRouter);
  app.use('/api/v1/webhooks', webhooksRouter);
  app.use('/api/v1/public/webhooks', webhookRouter);
  // Spec-primary Hunar voice callbacks + legacy aliases.
  app.use('/api/integrations/voice/hunar', hunarVoiceWebhookRouter);
  app.use('/api/v1/webhooks/hunar', hunarVoiceWebhookRouter);
  app.use('/api/v1/public/webhooks/hunar', hunarVoiceWebhookRouter);
  // Zyastra (non-Indian) voice callbacks.
  app.use('/api/integrations/voice/zyastra', zyastraVoiceWebhookRouter);
  app.use('/api/v1/webhooks/zyastra', zyastraVoiceWebhookRouter);
  app.use('/api/v1/public/webhooks/zyastra', zyastraVoiceWebhookRouter);
  app.use('/api/v1/webhooks/calendly', calendlyWebhookRouter);
  app.use('/api/v1/public/webhooks/calendly', calendlyWebhookRouter);
  app.use('/api/v1/webhooks/dodo', dodoWebhookRouter);
  app.use('/api/v1/public/webhooks/dodo', dodoWebhookRouter);
  app.use('/api/v1/webhooks/razorpay', razorpayWebhookRouter);
  app.use('/api/v1/public/webhooks/razorpay', razorpayWebhookRouter);
  app.use('/api/v1/webhooks/hyrefast', hyrefastWebhookRouter);
  app.use('/api/v1/public/webhooks/hyrefast', hyrefastWebhookRouter);

  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true, limit: '1mb' }));

  app.use(requestTimingMiddleware);

  app.use('/api/v1/webhooks/assessments', assessmentWebhookRouter);
  app.use('/api/v1/public/webhooks/assessments', assessmentWebhookRouter);

  app.use('/api', healthRouter);
  app.use('/api/blog', publicBlogRouter);
  app.use('/api/v1/public/utm', publicUtmRouter);
  app.use('/api/v1/public/ai-voice-demo', aiVoiceDemoRouter);
  app.use('/api/v1/public/blog-leads', blogLeadRouter);
  app.use('/api/pricing-plans', publicPricingRouter);
  app.use('/api/v1', openApiRouter);
  app.use('/api/v1/auth', authRouter);
  app.use('/api/v1/onboarding', onboardingRouter);
  app.use('/api/v1/organization', organizationRouter);
  app.use('/api/v1/team', teamRouter);
  app.use('/api/v1/roles', rolesRouter);
  app.use('/api/v1/jobs', jobsRouter);
  app.use('/api/v1/sourcing', sourcingRouter);
  app.use('/api/v1/candidates', candidatesRouter);
  app.use('/api/v1/candidate-pool', candidatePoolRouter);
  app.use('/api/v1/candidate-lists', candidateListsRouter);
  app.use('/api/v1/candidate-imports', candidateImportsRouter);
  app.use('/api/v1/people-scout', peopleScoutRouter);
  app.use('/api/v1/easy-scout', easyScoutRouter);
  app.use('/api/v1/plans', plansRouter);
  app.use('/api/v1/usage', usageRouter);
  app.use('/api/v1/admin/plans', adminPlansRouter);
  app.use('/api/v1/admin/coupons', adminCouponsRouter);
  app.use('/api/v1/admin/jobs', adminJobsRouter);
  app.use('/api/v1/admin/webhooks', adminWebhooksRouter);
  app.use('/api/v1/admin', adminConsoleRouter);
  app.use('/api/v1/admin/vocallabs/client-api', adminClientApiRouter);
  app.use('/api/v1/admin/vocallabs/accounts', adminVocallabsAccountsRouter);
  app.use('/api/v1/integrations', integrationsRouter);
  app.use('/api/v1/outreach', outreachRouter);
  // Canonical campaign execution surface — same handlers as /api/v1/outreach/campaigns
  app.use('/api/v1/outreach-campaigns', campaignRoutes);
  app.use('/api/v1/conversations', conversationsRouter);
  app.use('/api/v1/huntlo-360', huntlo360Router);
  app.use('/api/v1/screenings', screeningRouter);
  app.use('/api/v1/voice', voiceDefaultsRouter);
  // Client AI Calls use Huntlo-branded paths. Legacy /vocallabs aliases stay mounted.
  app.use('/api/v1/ai-calls', vocallabsRouter);
  app.use('/api/v1/ai-calls/live', vocallabsLiveRouter);
  app.use('/api/v1/vocallabs', vocallabsRouter);
  app.use('/api/v1/vocallabs/live', vocallabsLiveRouter);
  app.use('/api/v1/settings/developer', clientDeveloperRouter);
  // Huntlo-branded public poll API (clients should use this path).
  app.use('/api/v1/public/calls', clientPublicCallRouter);
  app.use('/api/v1/public/campaigns', clientPublicCampaignRouter);
  app.use('/api/v1/public/recordings', clientRecordingRouter);
  // Legacy alias — kept for existing integrations; prefer /api/v1/public/calls.
  app.use('/api/v1/public/vocallabs/calls', clientPublicCallRouter);
  app.use('/api/v1/assessments', assessmentsRouter);
  app.use('/api/v1/interviews', interviewsRouter);
  app.use('/api/v1/availability', availabilityRouter);
  app.use('/api/v1/scheduling', schedulingRouter);
  app.use('/api/v1/billing', billingRouter);
  app.use('/api/v1/dashboard', dashboardRouter);
  app.use('/api/v1/analytics', analyticsRouter);
  app.use('/api/v1/reports', reportsRouter);
  app.use('/api/v1/notifications', notificationsRouter);
  app.use('/api/v1/realtime', realtimeRouter);
  app.use('/api/v1/profile', profileRouter);
  app.use('/api/v1/preferences', preferencesRouter);
  app.use('/api/v1/users', usersMeRouter);
  app.use('/api/v1/settings', settingsRouter);
  app.use('/api/v1/audit-logs', auditLogsRouter);

  // Static assets from Backend/public, e.g. GET /static/logo.png
  app.use(
    '/static',
    express.static(staticDir, {
      index: false,
      fallthrough: true,
      maxAge: env.APP_ENV === 'production' ? '1d' : 0,
      setHeaders(res) {
        // Frontend runs on a different origin and needs to load these files.
        res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
      },
    })
  );

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
