/** Exact JSON-LD graphs from the Voice AI positioning audit sheet. */

export const SCREENING_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/screening#webpage",
      url: "https://www.huntlo.ai/screening",
      name: "AI Candidate Screening by Phone Call",
      description:
        "Huntlo's AI voice agent calls every applicant, asks role-specific questions, checks availability and pay, then scores and shortlists with full transcripts.",
      isPartOf: { "@id": "https://www.huntlo.ai/#website" },
      publisher: { "@id": "https://www.huntlo.ai/#organization" },
    },
    {
      "@type": "SoftwareApplication",
      name: "AI Candidate Screening by Phone Call",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description:
        "Huntlo's AI voice agent calls every applicant, asks role-specific questions, checks availability and pay, then scores and shortlists with full transcripts.",
      url: "https://www.huntlo.ai/screening",
      publisher: { "@id": "https://www.huntlo.ai/#organization" },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        description: "7-day free trial",
        url: "https://www.huntlo.ai/pricing",
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.huntlo.ai/" },
        {
          "@type": "ListItem",
          position: 2,
          name: "AI Candidate Screening by Phone Call",
          item: "https://www.huntlo.ai/screening",
        },
      ],
    },
  ],
} as const;

export const PLATFORM_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/platform#webpage",
      url: "https://www.huntlo.ai/platform",
      name: "Huntlo Platform: Voice AI Agents for Hiring & HR",
      description:
        "One platform for AI voice agents across the workforce journey: sourcing, screening calls, interview scheduling, joining confirmation and employee check-ins.",
      isPartOf: { "@id": "https://www.huntlo.ai/#website" },
      publisher: { "@id": "https://www.huntlo.ai/#organization" },
    },
    {
      "@type": "SoftwareApplication",
      name: "Huntlo Platform: Voice AI Agents for Hiring & HR",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description:
        "One platform for AI voice agents across the workforce journey: sourcing, screening calls, interview scheduling, joining confirmation and employee check-ins.",
      url: "https://www.huntlo.ai/platform",
      publisher: { "@id": "https://www.huntlo.ai/#organization" },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        description: "7-day free trial",
        url: "https://www.huntlo.ai/pricing",
      },
    },
    {
      "@type": "ItemList",
      name: "Huntlo platform modules",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Voice AI Infrastructure for Hiring & HR Teams",
          url: "https://www.huntlo.ai/platform/voice-ai",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "AI Sourcing That Starts the Conversation",
          url: "https://www.huntlo.ai/platform/ai-sourcing",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "AI Candidate Engagement & Follow-Up Calls",
          url: "https://www.huntlo.ai/platform/ai-engagement",
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "Conversation Intelligence for Recruiting Calls",
          url: "https://www.huntlo.ai/platform/conversation-intelligence",
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.huntlo.ai/" },
        {
          "@type": "ListItem",
          position: 2,
          name: "Huntlo Platform: Voice AI Agents for Hiring & HR",
          item: "https://www.huntlo.ai/platform",
        },
      ],
    },
  ],
} as const;

export const CONVERSATION_INTELLIGENCE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/platform/conversation-intelligence#webpage",
      url: "https://www.huntlo.ai/platform/conversation-intelligence",
      name: "Conversation Intelligence for Recruiting Calls",
      description:
        "Every AI and recruiter call becomes structured data: transcripts, summaries, intent, availability and red flags, ready for review and the next action.",
      isPartOf: { "@id": "https://www.huntlo.ai/#website" },
      publisher: { "@id": "https://www.huntlo.ai/#organization" },
    },
    {
      "@type": "SoftwareApplication",
      name: "Conversation Intelligence for Recruiting Calls",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description:
        "Every AI and recruiter call becomes structured data: transcripts, summaries, intent, availability and red flags, ready for review and the next action.",
      url: "https://www.huntlo.ai/platform/conversation-intelligence",
      publisher: { "@id": "https://www.huntlo.ai/#organization" },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        description: "7-day free trial",
        url: "https://www.huntlo.ai/pricing",
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.huntlo.ai/" },
        { "@type": "ListItem", position: 2, name: "Platform", item: "https://www.huntlo.ai/platform" },
        {
          "@type": "ListItem",
          position: 3,
          name: "Conversation Intelligence for Recruiting Calls",
          item: "https://www.huntlo.ai/platform/conversation-intelligence",
        },
      ],
    },
  ],
} as const;

export const AI_HIRING_INFRASTRUCTURE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/ai-hiring-infrastructure#webpage",
      url: "https://www.huntlo.ai/ai-hiring-infrastructure",
      name: "AI Hiring Infrastructure Built on Voice Agents",
      description:
        "Huntlo is AI hiring infrastructure: voice agents, candidate intelligence and workflows that run screening, scheduling and follow-ups at any volume.",
      isPartOf: { "@id": "https://www.huntlo.ai/#website" },
      publisher: { "@id": "https://www.huntlo.ai/#organization" },
    },
    {
      "@type": "SoftwareApplication",
      name: "AI Hiring Infrastructure Built on Voice Agents",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description:
        "Huntlo is AI hiring infrastructure: voice agents, candidate intelligence and workflows that run screening, scheduling and follow-ups at any volume.",
      url: "https://www.huntlo.ai/ai-hiring-infrastructure",
      publisher: { "@id": "https://www.huntlo.ai/#organization" },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        description: "7-day free trial",
        url: "https://www.huntlo.ai/pricing",
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.huntlo.ai/" },
        {
          "@type": "ListItem",
          position: 2,
          name: "AI Hiring Infrastructure Built on Voice Agents",
          item: "https://www.huntlo.ai/ai-hiring-infrastructure",
        },
      ],
    },
  ],
} as const;

export const AI_RECRUITING_AGENT_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/ai-recruiting-agent#webpage",
      url: "https://www.huntlo.ai/ai-recruiting-agent",
      name: "AI Recruiting Agent That Calls and Screens",
      description:
        "Huntlo's AI recruiting agent calls applicants, screens them by voice, books interviews and follows up, then hands qualified candidates to your recruiters.",
      isPartOf: { "@id": "https://www.huntlo.ai/#website" },
      publisher: { "@id": "https://www.huntlo.ai/#organization" },
    },
    {
      "@type": "SoftwareApplication",
      name: "AI Recruiting Agent That Calls and Screens",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description:
        "Huntlo's AI recruiting agent calls applicants, screens them by voice, books interviews and follows up, then hands qualified candidates to your recruiters.",
      url: "https://www.huntlo.ai/ai-recruiting-agent",
      publisher: { "@id": "https://www.huntlo.ai/#organization" },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        description: "7-day free trial",
        url: "https://www.huntlo.ai/pricing",
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.huntlo.ai/" },
        {
          "@type": "ListItem",
          position: 2,
          name: "AI Recruiting Agent That Calls and Screens",
          item: "https://www.huntlo.ai/ai-recruiting-agent",
        },
      ],
    },
  ],
} as const;

export const IN_AI_VOICE_CANDIDATE_SCREENING_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/in/ai-voice-candidate-screening#webpage",
      url: "https://www.huntlo.ai/in/ai-voice-candidate-screening",
      name: "AI Voice Candidate Screening for India",
      description:
        "Screen thousands of applicants by AI phone call in Hindi, English and regional languages: fit, availability and pay checks with transcripts and scores.",
      isPartOf: { "@id": "https://www.huntlo.ai/#website" },
      publisher: { "@id": "https://www.huntlo.ai/#organization" },
    },
    {
      "@type": "Service",
      name: "AI Voice Candidate Screening for India",
      serviceType: "AI voice candidate screening",
      description:
        "Screen thousands of applicants by AI phone call in Hindi, English and regional languages: fit, availability and pay checks with transcripts and scores.",
      provider: { "@id": "https://www.huntlo.ai/#organization" },
      url: "https://www.huntlo.ai/in/ai-voice-candidate-screening",
      areaServed: { "@type": "Country", name: "India" },
      availableLanguage: ["en", "hi", "regional languages"],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.huntlo.ai/" },
        { "@type": "ListItem", position: 2, name: "India", item: "https://www.huntlo.ai/in/ai-recruiting-agent" },
        {
          "@type": "ListItem",
          position: 3,
          name: "AI Voice Candidate Screening for India",
          item: "https://www.huntlo.ai/in/ai-voice-candidate-screening",
        },
      ],
    },
  ],
} as const;

export const IN_AI_VOICE_DELIVERY_PARTNER_HIRING_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/in/ai-voice-delivery-partner-hiring#webpage",
      url: "https://www.huntlo.ai/in/ai-voice-delivery-partner-hiring",
      name: "AI Voice Hiring for Delivery Partners",
      description:
        "Onboard delivery partners at local-demand speed: AI calls check interest, location, vehicle and documents in their language, then confirm joining.",
      isPartOf: { "@id": "https://www.huntlo.ai/#website" },
      publisher: { "@id": "https://www.huntlo.ai/#organization" },
    },
    {
      "@type": "Service",
      name: "AI Voice Hiring for Delivery Partners",
      serviceType: "delivery partner hiring",
      description:
        "Onboard delivery partners at local-demand speed: AI calls check interest, location, vehicle and documents in their language, then confirm joining.",
      provider: { "@id": "https://www.huntlo.ai/#organization" },
      url: "https://www.huntlo.ai/in/ai-voice-delivery-partner-hiring",
      areaServed: { "@type": "Country", name: "India" },
      availableLanguage: ["en", "hi", "regional languages"],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.huntlo.ai/" },
        { "@type": "ListItem", position: 2, name: "India", item: "https://www.huntlo.ai/in/ai-recruiting-agent" },
        {
          "@type": "ListItem",
          position: 3,
          name: "AI Voice Hiring for Delivery Partners",
          item: "https://www.huntlo.ai/in/ai-voice-delivery-partner-hiring",
        },
      ],
    },
  ],
} as const;

export const IN_AI_VOICE_CANDIDATE_DATABASE_REACTIVATION_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/in/ai-voice-candidate-database-reactivation#webpage",
      url: "https://www.huntlo.ai/in/ai-voice-candidate-database-reactivation",
      name: "AI Voice Calls to Reactivate Candidate Databases",
      description:
        "Reactivate your Naukri, job-board and ATS databases with AI voice calls that confirm interest and availability and route warm candidates to recruiters.",
      isPartOf: { "@id": "https://www.huntlo.ai/#website" },
      publisher: { "@id": "https://www.huntlo.ai/#organization" },
    },
    {
      "@type": "Service",
      name: "AI Voice Calls to Reactivate Candidate Databases",
      serviceType: "candidate database reactivation",
      description:
        "Reactivate your Naukri, job-board and ATS databases with AI voice calls that confirm interest and availability and route warm candidates to recruiters.",
      provider: { "@id": "https://www.huntlo.ai/#organization" },
      url: "https://www.huntlo.ai/in/ai-voice-candidate-database-reactivation",
      areaServed: { "@type": "Country", name: "India" },
      availableLanguage: ["en", "hi", "regional languages"],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.huntlo.ai/" },
        { "@type": "ListItem", position: 2, name: "India", item: "https://www.huntlo.ai/in/ai-recruiting-agent" },
        {
          "@type": "ListItem",
          position: 3,
          name: "AI Voice Calls to Reactivate Candidate Databases",
          item: "https://www.huntlo.ai/in/ai-voice-candidate-database-reactivation",
        },
      ],
    },
  ],
} as const;

export const AI_HIRING_AGENTS_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/solutions/ai-hiring-agents#webpage",
      url: "https://www.huntlo.ai/solutions/ai-hiring-agents",
      name: "AI Voice Hiring Agents for Recruiting Teams",
      description:
        "AI voice agents call new applicants within minutes, qualify them, answer questions and book interviews, so no candidate waits for a recruiter.",
      isPartOf: { "@id": "https://www.huntlo.ai/#website" },
      publisher: { "@id": "https://www.huntlo.ai/#organization" },
    },
    {
      "@type": "Service",
      name: "AI Voice Hiring Agents for Recruiting Teams",
      serviceType: "AI hiring agents",
      description:
        "AI voice agents call new applicants within minutes, qualify them, answer questions and book interviews, so no candidate waits for a recruiter.",
      provider: { "@id": "https://www.huntlo.ai/#organization" },
      url: "https://www.huntlo.ai/solutions/ai-hiring-agents",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.huntlo.ai/" },
        { "@type": "ListItem", position: 2, name: "Solutions", item: "https://www.huntlo.ai/solutions/ai-hiring-agents" },
        {
          "@type": "ListItem",
          position: 3,
          name: "AI Voice Hiring Agents for Recruiting Teams",
          item: "https://www.huntlo.ai/solutions/ai-hiring-agents",
        },
      ],
    },
  ],
} as const;

export const STAFFING_AGENCIES_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/solutions/staffing-agencies#webpage",
      url: "https://www.huntlo.ai/solutions/staffing-agencies",
      name: "Voice AI Hiring for Staffing Agencies",
      description:
        "AI voice agents screen and follow up with candidates for every client requirement, beside your ATS, so agencies fill more roles per recruiter.",
      isPartOf: { "@id": "https://www.huntlo.ai/#website" },
      publisher: { "@id": "https://www.huntlo.ai/#organization" },
    },
    {
      "@type": "Service",
      name: "Voice AI Hiring for Staffing Agencies",
      serviceType: "staffing agency software",
      description:
        "AI voice agents screen and follow up with candidates for every client requirement, beside your ATS, so agencies fill more roles per recruiter.",
      provider: { "@id": "https://www.huntlo.ai/#organization" },
      url: "https://www.huntlo.ai/solutions/staffing-agencies",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.huntlo.ai/" },
        { "@type": "ListItem", position: 2, name: "Solutions", item: "https://www.huntlo.ai/solutions/ai-hiring-agents" },
        {
          "@type": "ListItem",
          position: 3,
          name: "Voice AI Hiring for Staffing Agencies",
          item: "https://www.huntlo.ai/solutions/staffing-agencies",
        },
      ],
    },
  ],
} as const;

export const AI_RETENTION_AGENTS_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/solutions/ai-retention-agents#webpage",
      url: "https://www.huntlo.ai/solutions/ai-retention-agents",
      name: "AI Employee Retention & Check-In Calls",
      description:
        "AI voice check-ins at 30/60/90 days capture employee feedback, spot attrition risk early and route concerns to HR for a human follow-up.",
      isPartOf: { "@id": "https://www.huntlo.ai/#website" },
      publisher: { "@id": "https://www.huntlo.ai/#organization" },
    },
    {
      "@type": "Service",
      name: "AI Employee Retention & Check-In Calls",
      serviceType: "AI employee retention",
      description:
        "AI voice check-ins at 30/60/90 days capture employee feedback, spot attrition risk early and route concerns to HR for a human follow-up.",
      provider: { "@id": "https://www.huntlo.ai/#organization" },
      url: "https://www.huntlo.ai/solutions/ai-retention-agents",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.huntlo.ai/" },
        { "@type": "ListItem", position: 2, name: "Solutions", item: "https://www.huntlo.ai/solutions/ai-hiring-agents" },
        {
          "@type": "ListItem",
          position: 3,
          name: "AI Employee Retention & Check-In Calls",
          item: "https://www.huntlo.ai/solutions/ai-retention-agents",
        },
      ],
    },
  ],
} as const;

export const AI_ONBOARDING_AGENTS_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/solutions/ai-onboarding-agents#webpage",
      url: "https://www.huntlo.ai/solutions/ai-onboarding-agents",
      name: "AI Onboarding Agents: Joining & Day-1 Calls",
      description:
        "AI voice agents confirm joining, chase documents, prepare new hires for Day 1 and flag drop-off risk before the start date. HR sees every outcome.",
      isPartOf: { "@id": "https://www.huntlo.ai/#website" },
      publisher: { "@id": "https://www.huntlo.ai/#organization" },
    },
    {
      "@type": "Service",
      name: "AI Onboarding Agents: Joining & Day-1 Calls",
      serviceType: "AI onboarding agents",
      description:
        "AI voice agents confirm joining, chase documents, prepare new hires for Day 1 and flag drop-off risk before the start date. HR sees every outcome.",
      provider: { "@id": "https://www.huntlo.ai/#organization" },
      url: "https://www.huntlo.ai/solutions/ai-onboarding-agents",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.huntlo.ai/" },
        { "@type": "ListItem", position: 2, name: "Solutions", item: "https://www.huntlo.ai/solutions/ai-onboarding-agents" },
        {
          "@type": "ListItem",
          position: 3,
          name: "AI Onboarding Agents: Joining & Day-1 Calls",
          item: "https://www.huntlo.ai/solutions/ai-onboarding-agents",
        },
      ],
    },
  ],
} as const;
