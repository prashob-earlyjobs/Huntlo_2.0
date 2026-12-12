import type { Metadata } from "next";

/** Canonical origin (www) — apex huntlo.ai redirects here; OG URLs must not 307-redirect for WhatsApp. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.huntlo.ai";

/** OG images in `public/og_image/` — filenames with spaces are URL-encoded. */
export const OG_IMAGES = {
  platform: "/og_image/Platform.jpg",
  solutions: "/og_image/Solutions.jpg",
  pricing: "/og_image/Pricing.jpg",
  blog: "/og_image/Blog.jpg",
  resources: "/og_image/Resources.jpg",
  bookDemo: "/og_image/Book%20a%20Demo.jpg",
  careers: "/og_image/Careers.jpg",
  about: "/og_image/About.jpg",
  documentation: "/og_image/docs.jpg",
  faqs: "/og_image/FAQs.jpg",
  login: "/og_image/Login.jpg",
  home: "/og_image/home.jpg",
  aiVoiceRecruiter: "/og_image/ai-voice-recruiter.jpg",
  platformVoiceAi: "/og_image/platform-voice-ai.jpg",
  capabilitiesAiVoiceInterviews: "/og_image/capabilities-ai-voice-interviews.jpg",
  capabilitiesAiCandidateScreening: "/og_image/capabilities-ai-candidate-screening.jpg",
  capabilitiesAiCandidateOutreach: "/og_image/capabilities-ai-candidate-outreach.jpg",
  capabilitiesAiCandidateMatching: "/og_image/capabilities-ai-candidate-matching.jpg",
  capabilitiesAiCandidateEngagement: "/og_image/capabilities-ai-candidate-engagement.jpg",
  capabilitiesAiInterviewScheduling: "/og_image/capabilities-ai-interview-scheduling.jpg",
  capabilitiesAiRecruitmentAssessments: "/og_image/capabilities-ai-recruitment-assessments.jpg",
  capabilitiesAiRecruitmentCrm: "/og_image/capabilities-ai-recruitment-crm.jpg",
  capabilitiesAiTalentPoolManagement: "/og_image/capabilities-ai-talent-pool-management.jpg",
  capabilitiesAiRecruitmentAnalytics: "/og_image/capabilities-ai-recruitment-analytics.jpg",
  capabilitiesRecruitmentWorkflowAutomation: "/og_image/capabilities-recruitment-workflow-automation.jpg",
  aiVoiceBpoRecruitment: "/og_image/ai-voice-bpo-recruitment.jpg",
  joiningConfirmation: "/og_image/joining-confirmation.jpg",
  compare: "/og_image/compare.jpg",
  compareHub: "/og_image/compare-hub.jpg",
  compareBolna: "/og_image/compare-bolna.jpg",
  compareBlueMachines: "/og_image/compare-blue-machines.jpg",
  compareJivika: "/og_image/compare-jivika.jpg",
  compareVahan: "/og_image/compare-vahan.jpg",
  screening: "/og_image/screening.jpg",
  platformHub: "/og_image/platform-hub.jpg",
  conversationIntelligence: "/og_image/conversation-intelligence.jpg",
  aiHiringInfrastructure: "/og_image/ai-hiring-infrastructure.jpg",
  aiRecruitingAgent: "/og_image/ai-recruiting-agent.jpg",
  staffingAgencies: "/og_image/staffing-agencies.jpg",
  inAiRecruitingAgent: "/og_image/in-ai-recruiting-agent.jpg",
  inAiVoiceCandidateScreening: "/og_image/in-ai-voice-candidate-screening.jpg",
  inAiVoiceDeliveryPartnerHiring: "/og_image/in-ai-voice-delivery-partner-hiring.jpg",
  inAiVoiceCandidateDatabaseReactivation: "/og_image/in-ai-voice-candidate-database-reactivation.jpg",
  aiHiringAgents: "/og_image/ai-hiring-agents.jpg",
  aiOnboardingAgents: "/og_image/ai-onboarding-agents.jpg",
  aiRetentionAgents: "/og_image/solutions-ai-retention-agents.jpg",
  pricingVoice: "/og_image/pricing-voice.jpg",
  aboutVoice: "/og_image/about-voice.jpg",
  faqsVoice: "/og_image/faqs-voice.jpg",
  capabilitiesHub: "/og_image/capabilities-hub.jpg",
  sourcing: "/og_image/sourcing.jpg",
  candidateOutreach: "/og_image/candidate-outreach.jpg",
  integrations: "/og_image/integrations.jpg",
  platformAiSourcing: "/og_image/platform-ai-sourcing.jpg",
  platformAiEngagement: "/og_image/platform-ai-engagement.jpg",
  hiringOs: "/og_image/hiring-os.jpg",
  agenticHiring: "/og_image/agentic-hiring.jpg",
  agenticAiPlatform: "/og_image/agentic-ai-platform.jpg",
  talentOperations: "/og_image/talent-operations.jpg",
  solutionsCandidateQualification: "/og_image/solutions-candidate-qualification.jpg",
  solutionsHrCoordination: "/og_image/solutions-hr-coordination.jpg",
  solutionsCandidateSourcing: "/og_image/solutions-candidate-sourcing.jpg",
  solutionsAiScreening: "/og_image/solutions-ai-screening.jpg",
  usAgenticAiRecruitingSoftware: "/og_image/us-agentic-ai-recruiting-software.jpg",
  usAiInterviewScheduling: "/og_image/us-ai-interview-scheduling.jpg",
  usAiCandidateReEngagement: "/og_image/us-ai-candidate-re-engagement.jpg",
  usAiContractStaffing: "/og_image/us-ai-contract-staffing.jpg",
  usAiRecruitingAgents: "/og_image/us-ai-recruiting-agents.jpg",
  usRecruitmentAgencyAutomation: "/og_image/us-recruitment-agency-automation.jpg",
  aiSourcingAgent: "/og_image/ai-sourcing-agent.jpg",
  aiOutreachAgent: "/og_image/ai-outreach-agent.jpg",
  usAiRecruitingWorkflowOrchestration: "/og_image/us-ai-recruiting-workflow-orchestration.jpg",
  usAiRecruitmentAutomationRpo: "/og_image/us-ai-recruitment-automation-rpo.jpg",
  usAiRecruitingAutomationRetail: "/og_image/us-ai-recruiting-automation-retail.jpg",
  usAiCandidateResponseIntelligence: "/og_image/us-ai-candidate-response-intelligence.jpg",
  usAiInterviewWorkflowAutomation: "/og_image/us-ai-interview-workflow-automation.jpg",
  usAiRecruitingWorkflowIntelligence:
    "/og_image/us-ai-recruitment-workflow-intelligence.jpg",
  usAiRecruiterHandoffAutomation: "/og_image/us-ai-recruiter-handoff-automation.jpg",
  usAiTalentPoolEngagement: "/og_image/us-ai-talent-pool-engagement.jpg",
  usAiCandidatePipelineAutomation: "/og_image/us-ai-candidate-pipeline-automation.jpg",
  usAiCandidateRelationshipManagement: "/og_image/us-ai-candidate-relationship-management.jpg",
  usAiExecutiveSearchAutomation: "/og_image/us-ai-executive-search-automation.jpg",
  usAiPassiveCandidateEngagement: "/og_image/us-ai-passive-candidate-engagement.jpg",
  usAiRecruiterProductivitySoftware: "/og_image/us-ai-recruiter-productivity-software.jpg",
  usAiRecruitingAutomationManufacturing: "/og_image/us-ai-recruiting-automation-manufacturing.jpg",
  usAiRecruitingOperationsAutomation: "/og_image/us-ai-recruiting-operations-automation.jpg",
  inAiVoiceInterviewReminders: "/og_image/in-ai-voice-interview-reminders.jpg",
  inAiVoiceSecurityFacility: "/og_image/in-ai-voice-security-facility.jpg",
  inAiVoiceInterviewScheduling: "/og_image/in-ai-voice-interview-scheduling.jpg",
  inAiVoiceRecruitmentCalling: "/og_image/in-ai-voice-recruitment-calling.jpg",
  inAiVoiceLogisticsWarehouse: "/og_image/in-ai-voice-logistics-warehouse.jpg",
  inAiVoiceCandidateFollowUp: "/og_image/in-ai-voice-candidate-follow-up.jpg",
  inAiVoiceCallManagement: "/og_image/in-ai-voice-call-management.jpg",
  inAiVoiceCampusFresher: "/og_image/in-ai-voice-campus-fresher.jpg",
  inAiVoiceRetailFrontline: "/og_image/in-ai-voice-retail-frontline.jpg",
  inAiVoiceCandidateAvailability:
    "/og_image/in-ai-voice-candidate-availability-screening.jpg",
  inAiVoiceFieldSalesHiring: "/og_image/in-ai-voice-field-sales-hiring.jpg",
  inAiVoiceInsideSalesHiring: "/og_image/in-ai-voice-inside-sales-hiring.jpg",
  recruitmentOperations: "/og_image/recruitment-operations.jpg",
  whatsappRecruiting: "/og_image/whatsapp-recruiting.jpg",
  interviewScheduling: "/og_image/interview-scheduling.jpg",
  followUpAutomation: "/og_image/follow-up-automation.jpg",
  aiScreeningAgent: "/og_image/ai-screening-agent.jpg",
  aiInterviewAgent: "/og_image/ai-interview-agent.jpg",
  aiSchedulingAgent: "/og_image/ai-scheduling-agent.jpg",
  recruitingAgents: "/og_image/recruiting-agents.jpg",
  huntlo360: "/og_image/huntlo360.jpg",
  gccRecruitmentSoftware: "/og_image/gcc-recruitment-software.jpg",
  recruitingWorkflowAutomation: "/og_image/recruiting-workflow-automation.jpg",
  automatedCandidateFollowUp: "/og_image/automated-candidate-follow-up.jpg",
  gccHiringPlatform: "/og_image/gcc-hiring-platform.jpg",
  aiRecruitingForGccs: "/og_image/ai-recruiting-for-gccs.jpg",
  gccTalentIntelligence: "/og_image/gcc-talent-intelligence.jpg",
  gccSourcingAutomation: "/og_image/gcc-sourcing-automation.jpg",
  interviewCoordination: "/og_image/solutions-interview-coordination.jpg",
  preJoiningFollowUp: "/og_image/solutions-pre-joining-follow-up.jpg",
  day1Readiness: "/og_image/solutions-day-1-readiness.jpg",
  employeeCheckIns: "/og_image/solutions-employee-check-ins.jpg",
  workforceFeedback: "/og_image/solutions-workforce-feedback.jpg",
  globalCapabilityCenters: "/og_image/solutions-global-capability-centers.jpg",
  solutionsRpo: "/og_image/solutions-rpo.jpg",
  solutionsExecutiveSearch: "/og_image/solutions-executive-search.jpg",
  solutionsItStaffing: "/og_image/solutions-it-staffing.jpg",
  solutionsHealthcareRecruitment: "/og_image/solutions-healthcare-recruitment.jpg",
  solutionsManufacturingRecruitment: "/og_image/solutions-manufacturing-recruitment.jpg",
  solutionsBpoRecruitment: "/og_image/solutions-bpo-recruitment.jpg",
  solutionsCampusRecruitment: "/og_image/solutions-campus-recruitment.jpg",
  solutionsRecruitmentFirms: "/og_image/solutions-recruitment-firms.jpg",
  solutionsStartups: "/og_image/solutions-startups.jpg",
  enterpriseHiring: "/og_image/solutions-enterprise-hiring.jpg",
  industriesLogisticsWarehouse: "/og_image/industries-logistics-warehouse.jpg",
  industriesEcommerceQsr: "/og_image/industries-ecommerce-qsr.jpg",
  industriesRetailQsr: "/og_image/industries-retail-qsr.jpg",
  industriesBpoCustomer: "/og_image/industries-bpo-customer.jpg",
  industriesManufacturing: "/og_image/industries-manufacturing.jpg",
  industriesStaffingRecruitment: "/og_image/industries-staffing-recruitment.jpg",
  demoVoice: "/og_image/demo-voice.jpg",
  signupVoice: "/og_image/signup-voice.jpg",
  loginVoice: "/og_image/login-voice.jpg",
  learnHub: "/og_image/learn-hub.jpg",
  learnAgenticHiring: "/og_image/learn-what-is-agentic-hiring.jpg",
  learnAiRecruitingAgents: "/og_image/learn-what-are-ai-recruiting-agents.jpg",
  learnConversationIntelligence: "/og_image/learn-conversation-intelligence.jpg",
  learnAiHiringVsAts: "/og_image/learn-ai-hiring-vs-ats.jpg",
  learnWhatIsAiHiringIntelligence: "/og_image/learn-what-is-ai-hiring-intelligence.jpg",
  learnWhatIsCandidateIntelligence: "/og_image/learn-what-is-candidate-intelligence.jpg",
  learnAiHiringOrchestration: "/og_image/learn-ai-hiring-orchestration.jpg",
  learnWhatIsVoiceAiRecruiting: "/og_image/learn-what-is-voice-ai-recruiting.jpg",
  learnVoiceAiHiringIndia: "/og_image/learn-voice-ai-hiring-india.jpg",
  learnAiPhoneScreeningGuide: "/og_image/learn-ai-phone-screening-guide.jpg",
  researchHub: "/og_image/research-hub.jpg",
  assessments: "/og_image/assessments.jpg",
  interview: "/og_image/interview.jpg",
  peopleScout: "/og_image/people-scout.jpg",
  vibeSourcing: "/og_image/vibe-sourcing.jpg",
  candidatePool: "/og_image/candidate-pool.jpg",
  hiringWorkflows: "/og_image/hiring-workflows.jpg",
  workflowOrchestration: "/og_image/workflow-orchestration.jpg",
  candidateOrchestration: "/og_image/candidate-orchestration.jpg",
  talentPipeline: "/og_image/talent-pipeline.jpg",
  candidateSourcing: "/og_image/candidate-sourcing.jpg",
  talentDiscovery: "/og_image/talent-discovery.jpg",
  talentIntelligence: "/og_image/talent-intelligence.jpg",
  candidateIntelligence: "/og_image/candidate-intelligence.jpg",
  candidateEngagement: "/og_image/candidate-engagement.jpg",
  outreachEngine: "/og_image/outreach-engine.jpg",
  emailOutreach: "/og_image/email-outreach.jpg",
  screeningEngine: "/og_image/screening-engine.jpg",
  assessmentEngine: "/og_image/assessment-engine.jpg",
  interviewOrchestration: "/og_image/interview-orchestration.jpg",
  solutionsHrFollowUps: "/og_image/solutions-hr-follow-ups.jpg",
  solutionsConcernIdentification: "/og_image/solutions-concern-identification.jpg",
  industriesHub: "/og_image/industries.jpg",
  resourcesAiHiring: "/og_image/resources.jpg",
  contactVoice: "/og_image/contact.jpg",
  humanAiHiring: "/og_image/human-ai-hiring.jpg",
  autonomousRecruiting: "/og_image/autonomous-recruiting.jpg",
  futureOfHiringInfrastructure: "/og_image/future-of-hiring-infrastructure.jpg",
  capabilitiesAiCandidateSourcing: "/og_image/capabilities-ai-candidate-sourcing.jpg",
  capabilitiesVibeSourcing: "/og_image/capabilities-vibe-sourcing.jpg",
  toolsHub: "/og_image/tools-hub.jpg",
  toolsCostPerHireCalculator: "/og_image/tools-cost-per-hire-calculator.jpg",
  toolsRecruitmentAutomationRoiCalculator: "/og_image/tools-recruitment-automation-roi-calculator.jpg",
  toolsVoiceScreeningCostCalculator: "/og_image/tools-voice-screening-cost-calculator.jpg",
  usAiRecruitingAutomationMultiLocation: "/og_image/us-ai-recruiting-automation-multi-location.jpg",
  usAiRecruitingAutomationHealthcareStaffing:
    "/og_image/us-ai-recruiting-automation-healthcare-staffing.jpg",
  usAiRecruitingWorkflowIntegration: "/og_image/us-ai-recruiting-workflow-integration.jpg",
  agentsHub: "/og_image/agents-hub.jpg",
  agentsAiHiringAgent: "/og_image/agents-ai-hiring-agent.jpg",
  agentsAiVoiceInterviews: "/og_image/agents-ai-voice-interviews.jpg",
  agentsAiSurveyAgent: "/og_image/agents-ai-survey-agent.jpg",
  agentsAiRehiringAgent: "/og_image/agents-ai-rehiring-agent.jpg",
  agentsAiOnboardingAgent: "/og_image/agents-ai-onboarding-agent.jpg",
  agentsBpoVoiceScreening: "/og_image/agents-bpo-voice-screening.jpg",
  agentsCandidateExperienceSurveys: "/og_image/agents-candidate-experience-surveys.jpg",
  agentsHighVolumeCandidateScreening: "/og_image/agents-high-volume-candidate-screening.jpg",
  agentsHighVolumeHiringWorkflows: "/og_image/agents-high-volume-hiring-workflows.jpg",
  agentsExitInterviewAgent: "/og_image/agents-exit-interview-agent.jpg",
  agentsDormantCandidateReactivation: "/og_image/agents-dormant-candidate-reactivation.jpg",
  agentsFrontlineCandidateScreening: "/og_image/agents-frontline-candidate-screening.jpg",
  agentsFrontlineWorkforceOnboarding: "/og_image/agents-frontline-workforce-onboarding.jpg",
  agentsSeasonalWorkforceRehiring: "/og_image/agents-seasonal-workforce-rehiring.jpg",
  agentsStaffingAgencyScreening: "/og_image/agents-staffing-agency-screening.jpg",
  agentsWorkforceAvailabilityRefresh: "/og_image/agents-workforce-availability-refresh.jpg",
  agentsRecruitmentAgencyHiringAgent: "/og_image/agents-recruitment-agency-hiring-agent.jpg",
  agentsFormerEmployeeRehiring: "/og_image/agents-former-employee-rehiring.jpg",
  aiVoiceScreeningHighVolumeHiring: "/og_image/ai-voice-screening-high-volume-hiring.jpg",
  bulkAiCallingRecruitment: "/og_image/bulk-ai-calling-recruitment.jpg",
  multilingualRecruitment: "/og_image/multilingual-recruitment.jpg",
  agentsInterviewSchedulingAgent: "/og_image/agents-interview-scheduling-agent.jpg",
  agentsJoiningConfirmation: "/og_image/agents-joining-confirmation.jpg",
  agentsPreJoiningEngagement: "/og_image/agents-pre-joining-engagement.jpg",
  agentsOnboardingDocumentReadiness: "/og_image/agents-onboarding-document-readiness.jpg",
  agentsNewHireCheckInSurveys: "/og_image/agents-new-hire-check-in-surveys.jpg",
  agentsEmployeePulseSurveys: "/og_image/agents-employee-pulse-surveys.jpg",
  agentsAiScreeningAgent: "/og_image/agents-ai-screening-agent.jpg",
} as const;

/** Fallback when a page has no dedicated OG image in `public/og_image/`. */
export const DEFAULT_OG_IMAGE = OG_IMAGES.platform;

export type OgImageKey = keyof typeof OG_IMAGES;

export function absoluteUrl(path = ""): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  // Self-referencing home canonical uses a trailing slash (https://www.huntlo.ai/).
  return normalized === "/" || normalized === "" ? `${SITE_URL}/` : `${SITE_URL}${normalized}`;
}

export function absoluteOgImage(ogImagePath: string): string {
  return `${SITE_URL}${ogImagePath}`;
}

type PageMetadataInput = {
  title: string;
  description: string;
  /** Open Graph title — defaults to `title`. */
  ogTitle?: string;
  /** Open Graph description — defaults to `description`. */
  ogDescription?: string;
  /** Twitter card title — defaults to `title`. */
  twitterTitle?: string;
  /** Twitter card description — defaults to `description`. */
  twitterDescription?: string;
  /** Defaults to `DEFAULT_OG_IMAGE` (`/og_image/Platform.jpg`). */
  ogImage?: string;
  /** Open Graph / Twitter image alt — defaults to OG title. */
  ogImageAlt?: string;
  /** Open Graph site_name — defaults to Huntlo. */
  siteName?: string;
  path?: string;
  /** Absolute canonical URL. Defaults to the self-referencing page URL. */
  canonical?: string;
};

export function buildPageMetadata({
  title,
  description,
  ogTitle,
  ogDescription,
  twitterTitle,
  twitterDescription,
  ogImage,
  ogImageAlt,
  siteName = "Huntlo",
  path = "",
  canonical,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const canonicalUrl = canonical || url;
  const imagePath = String(ogImage || "").trim() || DEFAULT_OG_IMAGE;
  const imageUrl = absoluteOgImage(imagePath);
  const resolvedOgTitle = ogTitle || title;
  const ogDesc = ogDescription || description;
  const resolvedTwitterTitle = twitterTitle || title;
  const twitterDesc = twitterDescription || description;
  const imageAlt = ogImageAlt || resolvedOgTitle;

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: process.env.NEXT_PUBLIC_ALLOW_INDEXING !== "false",
      follow: process.env.NEXT_PUBLIC_ALLOW_INDEXING !== "false",
    },
    openGraph: {
      title: resolvedOgTitle,
      description: ogDesc,
      url,
      siteName,
      type: "website",
      images: [{ url: imageUrl, width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTwitterTitle,
      description: twitterDesc,
      images: [{ url: imageUrl, alt: imageAlt }],
    },
  };
}
