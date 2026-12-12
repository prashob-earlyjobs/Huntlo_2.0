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

export const IN_AI_VOICE_FIELD_SALES_HIRING_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/in/ai-voice-field-sales-hiring#webpage",
      url: "https://www.huntlo.ai/in/ai-voice-field-sales-hiring",
      name: "AI Voice Hiring for Field Sales Teams",
      description: "AI calls screen field sales candidates for territory, two-wheeler, language and availability, then schedule interviews with your sales managers.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "Service",
      name: "AI Voice Hiring for Field Sales Teams",
      serviceType: "field sales hiring",
      description: "AI calls screen field sales candidates for territory, two-wheeler, language and availability, then schedule interviews with your sales managers.",
      provider: {
        "@id": "https://www.huntlo.ai/#organization"
      },
      url: "https://www.huntlo.ai/in/ai-voice-field-sales-hiring",
      areaServed: {
        "@type": "Country",
        name: "India"
      },
      availableLanguage: [
        "en",
        "hi"
      ]
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "India",
          item: "https://www.huntlo.ai/in"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "AI Voice Hiring for Field Sales Teams",
          item: "https://www.huntlo.ai/in/ai-voice-field-sales-hiring"
        }
      ]
    }
  ]
} as const;

export const IN_AI_VOICE_INSIDE_SALES_HIRING_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/in/ai-voice-inside-sales-hiring#webpage",
      url: "https://www.huntlo.ai/in/ai-voice-inside-sales-hiring",
      name: "AI Voice Hiring for Inside Sales & Telecallers",
      description: "Hear candidates before you meet them: AI voice calls assess communication, language and pitch basics for inside sales and telecaller roles.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "Service",
      name: "AI Voice Hiring for Inside Sales & Telecallers",
      serviceType: "inside sales hiring",
      description: "Hear candidates before you meet them: AI voice calls assess communication, language and pitch basics for inside sales and telecaller roles.",
      provider: {
        "@id": "https://www.huntlo.ai/#organization"
      },
      url: "https://www.huntlo.ai/in/ai-voice-inside-sales-hiring",
      areaServed: {
        "@type": "Country",
        name: "India"
      },
      availableLanguage: [
        "en",
        "hi"
      ]
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "India",
          item: "https://www.huntlo.ai/in"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "AI Voice Hiring for Inside Sales & Telecallers",
          item: "https://www.huntlo.ai/in/ai-voice-inside-sales-hiring"
        }
      ]
    }
  ]
} as const;

export const RECRUITING_WORKFLOW_AUTOMATION_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/recruiting-workflow-automation#webpage",
      url: "https://www.huntlo.ai/recruiting-workflow-automation",
      name: "Recruiting Workflow Automation Software",
      description: "Automate recruiting workflows from first call to offer: AI voice screening, scheduling and follow-ups triggered by candidate actions.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "SoftwareApplication",
      name: "Recruiting Workflow Automation Software",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: "Automate recruiting workflows from first call to offer: AI voice screening, scheduling and follow-ups triggered by candidate actions.",
      url: "https://www.huntlo.ai/recruiting-workflow-automation",
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        description: "7-day free trial",
        url: "https://www.huntlo.ai/pricing"
      }
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Recruiting Workflow Automation Software",
          item: "https://www.huntlo.ai/recruiting-workflow-automation"
        }
      ]
    }
  ]
} as const;

export const AUTOMATED_CANDIDATE_FOLLOW_UP_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/automated-candidate-follow-up#webpage",
      url: "https://www.huntlo.ai/automated-candidate-follow-up",
      name: "Automated Candidate Follow-Up Software",
      description: "Recruiter-led automated follow-up with clear cadence, stop conditions and human takeover when a candidate replies, calls back or opts out.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "SoftwareApplication",
      name: "Automated Candidate Follow-Up Software",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: "Recruiter-led automated follow-up with clear cadence, stop conditions and human takeover when a candidate replies, calls back or opts out.",
      url: "https://www.huntlo.ai/automated-candidate-follow-up",
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        description: "7-day free trial",
        url: "https://www.huntlo.ai/pricing"
      }
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Automated Candidate Follow-Up Software",
          item: "https://www.huntlo.ai/automated-candidate-follow-up"
        }
      ]
    }
  ]
} as const;

export const GCC_HIRING_PLATFORM_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/gcc-hiring-platform#webpage",
      url: "https://www.huntlo.ai/gcc-hiring-platform",
      name: "GCC Hiring Platform for Enterprise Teams",
      description: "One hiring platform for every GCC workflow: sourcing, voice screening, interviews and recruiter operations with enterprise governance.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "Service",
      name: "GCC Hiring Platform for Enterprise Teams",
      serviceType: "GCC hiring platform",
      description: "One hiring platform for every GCC workflow: sourcing, voice screening, interviews and recruiter operations with enterprise governance.",
      provider: {
        "@id": "https://www.huntlo.ai/#organization"
      },
      url: "https://www.huntlo.ai/gcc-hiring-platform"
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "GCC Hiring Platform for Enterprise Teams",
          item: "https://www.huntlo.ai/gcc-hiring-platform"
        }
      ]
    }
  ]
} as const;

export const AI_RECRUITING_FOR_GCCS_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/ai-recruiting-for-gccs#webpage",
      url: "https://www.huntlo.ai/ai-recruiting-for-gccs",
      name: "AI Recruiting for GCCs: More Hires per Recruiter",
      description: "AI recruiting built for GCCs: voice screening, sourcing and scheduling agents that raise recruiter output without replacing recruiters.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "Service",
      name: "AI Recruiting for GCCs: More Hires per Recruiter",
      serviceType: "AI recruiting for GCCs",
      description: "AI recruiting built for GCCs: voice screening, sourcing and scheduling agents that raise recruiter output without replacing recruiters.",
      provider: {
        "@id": "https://www.huntlo.ai/#organization"
      },
      url: "https://www.huntlo.ai/ai-recruiting-for-gccs"
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "AI Recruiting for GCCs: More Hires per Recruiter",
          item: "https://www.huntlo.ai/ai-recruiting-for-gccs"
        }
      ]
    }
  ]
} as const;

export const GCC_TALENT_INTELLIGENCE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/gcc-talent-intelligence#webpage",
      url: "https://www.huntlo.ai/gcc-talent-intelligence",
      name: "GCC Talent Intelligence Platform",
      description: "Talent intelligence for GCC hiring: skills supply, candidate intent, pipeline health and recruiter productivity in one view.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "Service",
      name: "GCC Talent Intelligence Platform",
      serviceType: "GCC talent intelligence",
      description: "Talent intelligence for GCC hiring: skills supply, candidate intent, pipeline health and recruiter productivity in one view.",
      provider: {
        "@id": "https://www.huntlo.ai/#organization"
      },
      url: "https://www.huntlo.ai/gcc-talent-intelligence"
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "GCC Talent Intelligence Platform",
          item: "https://www.huntlo.ai/gcc-talent-intelligence"
        }
      ]
    }
  ]
} as const;

export const GCC_SOURCING_AUTOMATION_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/gcc-sourcing-automation#webpage",
      url: "https://www.huntlo.ai/gcc-sourcing-automation",
      name: "GCC Sourcing Automation with AI",
      description: "Automate candidate sourcing for Global Capability Centers: discover engineers and specialists faster and engage them by voice, WhatsApp or email.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "Service",
      name: "GCC Sourcing Automation with AI",
      serviceType: "GCC sourcing automation",
      description: "Automate candidate sourcing for Global Capability Centers: discover engineers and specialists faster and engage them by voice, WhatsApp or email.",
      provider: {
        "@id": "https://www.huntlo.ai/#organization"
      },
      url: "https://www.huntlo.ai/gcc-sourcing-automation"
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "GCC Sourcing Automation with AI",
          item: "https://www.huntlo.ai/gcc-sourcing-automation"
        }
      ]
    }
  ]
} as const;

export const HR_FOLLOW_UPS_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/solutions/hr-follow-ups#webpage",
      url: "https://www.huntlo.ai/solutions/hr-follow-ups",
      name: "AI HR Follow-Up Calls for Employees",
      description: "AI voice check-ins collect employee feedback, organise follow-up actions and keep HR on top of every open issue, at any headcount.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "Service",
      name: "AI HR Follow-Up Calls for Employees",
      serviceType: "HR follow-up automation",
      description: "AI voice check-ins collect employee feedback, organise follow-up actions and keep HR on top of every open issue, at any headcount.",
      provider: {
        "@id": "https://www.huntlo.ai/#organization"
      },
      url: "https://www.huntlo.ai/solutions/hr-follow-ups"
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Solutions",
          item: "https://www.huntlo.ai/solutions"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "AI HR Follow-Up Calls for Employees",
          item: "https://www.huntlo.ai/solutions/hr-follow-ups"
        }
      ]
    }
  ]
} as const;

export const CONCERN_IDENTIFICATION_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/solutions/concern-identification#webpage",
      url: "https://www.huntlo.ai/solutions/concern-identification",
      name: "AI Employee Concern Identification",
      description: "Surface employee concerns early through AI voice conversations, organise them by theme and route each one to HR for timely human review.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "Service",
      name: "AI Employee Concern Identification",
      serviceType: "employee concern identification",
      description: "Surface employee concerns early through AI voice conversations, organise them by theme and route each one to HR for timely human review.",
      provider: {
        "@id": "https://www.huntlo.ai/#organization"
      },
      url: "https://www.huntlo.ai/solutions/concern-identification"
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Solutions",
          item: "https://www.huntlo.ai/solutions"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "AI Employee Concern Identification",
          item: "https://www.huntlo.ai/solutions/concern-identification"
        }
      ]
    }
  ]
} as const;

export const INDUSTRIES_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://www.huntlo.ai/industries#webpage",
      url: "https://www.huntlo.ai/industries",
      name: "Industries: Voice AI Hiring by Sector",
      description: "AI voice hiring for logistics, quick commerce, retail and QSR, BPO, manufacturing and staffing, with workflows tuned to each workforce.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "ItemList",
      name: "Industries: Voice AI Hiring by Sector",
      itemListElement: "REPLACE_WITH_ListItem_PER_CHILD_URL"
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Industries: Voice AI Hiring by Sector",
          item: "https://www.huntlo.ai/industries"
        }
      ]
    }
  ]
} as const;

export const RESOURCES_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://www.huntlo.ai/resources#webpage",
      url: "https://www.huntlo.ai/resources",
      name: "Resources: Voice AI Hiring Guides & Tools",
      description: "Guides, research, calculators and comparisons on voice AI in hiring, recruiting automation and HR workflows, for TA and HR leaders.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "ItemList",
      name: "Resources: Voice AI Hiring Guides & Tools",
      itemListElement: "REPLACE_WITH_ListItem_PER_CHILD_URL"
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Resources: Voice AI Hiring Guides & Tools",
          item: "https://www.huntlo.ai/resources"
        }
      ]
    }
  ]
} as const;

export const DOCS_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://www.huntlo.ai/docs#webpage",
      url: "https://www.huntlo.ai/docs",
      name: "Huntlo Docs: Voice Agents, Integrations & API",
      description: "Product documentation for Huntlo: set up AI voice agents, call flows, telephony, ATS integrations, sourcing and outreach.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "ItemList",
      name: "Huntlo Docs: Voice Agents, Integrations & API",
      itemListElement: "REPLACE_WITH_ListItem_PER_CHILD_URL"
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Huntlo Docs: Voice Agents, Integrations & API",
          item: "https://www.huntlo.ai/docs"
        }
      ]
    }
  ]
} as const;

export const CONTACT_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": "https://www.huntlo.ai/contact#webpage",
      url: "https://www.huntlo.ai/contact",
      name: "Contact Huntlo: Sales, Support & Partnerships",
      description: "Talk to Huntlo about AI voice agents for hiring and HR, demos, partnerships or support. Our team in Bangalore usually replies within one business day.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "Organization",
      "@id": "https://www.huntlo.ai/#organization",
      name: "Huntlo",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        url: "https://www.huntlo.ai/contact"
      }
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Contact Huntlo: Sales, Support & Partnerships",
          item: "https://www.huntlo.ai/contact"
        }
      ]
    }
  ]
} as const;

export const HUMAN_AI_HIRING_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/human-ai-hiring#webpage",
      url: "https://www.huntlo.ai/human-ai-hiring",
      name: "Human + AI Hiring: AI Calls, Recruiters Decide",
      description: "Human + AI hiring is Huntlo's model: AI voice agents do the repetitive calls and screening, recruiters make every hiring decision.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "SoftwareApplication",
      name: "Human + AI Hiring: AI Calls, Recruiters Decide",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: "Human + AI hiring is Huntlo's model: AI voice agents do the repetitive calls and screening, recruiters make every hiring decision.",
      url: "https://www.huntlo.ai/human-ai-hiring",
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        description: "7-day free trial",
        url: "https://www.huntlo.ai/pricing"
      }
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Human + AI Hiring: AI Calls, Recruiters Decide",
          item: "https://www.huntlo.ai/human-ai-hiring"
        }
      ]
    }
  ]
} as const;

export const AUTONOMOUS_RECRUITING_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/autonomous-recruiting#webpage",
      url: "https://www.huntlo.ai/autonomous-recruiting",
      name: "Autonomous Recruiting with Human Oversight",
      description: "AI agents run repetitive recruiting steps such as screening calls, follow-ups and scheduling, inside guardrails your recruiters set and review.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "SoftwareApplication",
      name: "Autonomous Recruiting with Human Oversight",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: "AI agents run repetitive recruiting steps such as screening calls, follow-ups and scheduling, inside guardrails your recruiters set and review.",
      url: "https://www.huntlo.ai/autonomous-recruiting",
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        description: "7-day free trial",
        url: "https://www.huntlo.ai/pricing"
      }
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Autonomous Recruiting with Human Oversight",
          item: "https://www.huntlo.ai/autonomous-recruiting"
        }
      ]
    }
  ]
} as const;

export const FUTURE_OF_HIRING_INFRASTRUCTURE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/future-of-hiring-infrastructure#webpage",
      url: "https://www.huntlo.ai/future-of-hiring-infrastructure",
      name: "The Future of Hiring Infrastructure Is Voice",
      description: "Why hiring is moving from disconnected tools to connected AI infrastructure, and why voice is becoming its main interface for frontline and volume hiring.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "Article",
      headline: "The Future of Hiring Infrastructure Is Voice",
      description: "Why hiring is moving from disconnected tools to connected AI infrastructure, and why voice is becoming its main interface for frontline and volume hiring.",
      author: {
        "@type": "Person",
        name: "Saurav Kumar"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      },
      datePublished: "2026-11-13",
      dateModified: "2026-11-13",
      mainEntityOfPage: {
        "@id": "https://www.huntlo.ai/future-of-hiring-infrastructure#webpage"
      }
    },
    {
      "@type": "DefinedTerm",
      name: "future of hiring",
      description: "Why hiring is moving from disconnected tools to connected AI infrastructure, and why voice is becoming its main interface for frontline and volume hiring.",
      inDefinedTermSet: "https://www.huntlo.ai/learn"
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "The Future of Hiring Infrastructure Is Voice",
          item: "https://www.huntlo.ai/future-of-hiring-infrastructure"
        }
      ]
    }
  ]
} as const;

export const CAPABILITIES_AI_CANDIDATE_SOURCING_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/capabilities/ai-candidate-sourcing#webpage",
      url: "https://www.huntlo.ai/capabilities/ai-candidate-sourcing",
      name: "AI Candidate Sourcing Software: Features",
      description: "How Huntlo's AI sourcing works: natural-language role criteria, multi-source search, fit ranking and one-click handoff to AI voice outreach.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "SoftwareApplication",
      name: "AI Candidate Sourcing Software: Features",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: "How Huntlo's AI sourcing works: natural-language role criteria, multi-source search, fit ranking and one-click handoff to AI voice outreach.",
      url: "https://www.huntlo.ai/capabilities/ai-candidate-sourcing",
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        description: "7-day free trial",
        url: "https://www.huntlo.ai/pricing"
      }
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Capabilities",
          item: "https://www.huntlo.ai/capabilities"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "AI Candidate Sourcing Software: Features",
          item: "https://www.huntlo.ai/capabilities/ai-candidate-sourcing"
        }
      ]
    }
  ]
} as const;

export const CAPABILITIES_VIBE_SOURCING_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/capabilities/vibe-sourcing#webpage",
      url: "https://www.huntlo.ai/capabilities/vibe-sourcing",
      name: "Vibe Sourcing Feature: How It Works",
      description: "How Vibe Sourcing works: describe the ideal hire in plain language and Huntlo ranks candidates by intent, context and working style.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "SoftwareApplication",
      name: "Vibe Sourcing Feature: How It Works",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: "How Vibe Sourcing works: describe the ideal hire in plain language and Huntlo ranks candidates by intent, context and working style.",
      url: "https://www.huntlo.ai/capabilities/vibe-sourcing",
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        description: "7-day free trial",
        url: "https://www.huntlo.ai/pricing"
      }
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Capabilities",
          item: "https://www.huntlo.ai/capabilities"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Vibe Sourcing Feature: How It Works",
          item: "https://www.huntlo.ai/capabilities/vibe-sourcing"
        }
      ]
    }
  ]
} as const;

export const CAPABILITIES_AI_CANDIDATE_MATCHING_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/capabilities/ai-candidate-matching#webpage",
      url: "https://www.huntlo.ai/capabilities/ai-candidate-matching",
      name: "AI Candidate Matching Software",
      description: "Rank candidates by real fit: AI compares career paths, skills and screening-call answers with each requisition and surfaces the best matches first.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "SoftwareApplication",
      name: "AI Candidate Matching Software",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: "Rank candidates by real fit: AI compares career paths, skills and screening-call answers with each requisition and surfaces the best matches first.",
      url: "https://www.huntlo.ai/capabilities/ai-candidate-matching",
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        description: "7-day free trial",
        url: "https://www.huntlo.ai/pricing"
      }
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Capabilities",
          item: "https://www.huntlo.ai/capabilities"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "AI Candidate Matching Software",
          item: "https://www.huntlo.ai/capabilities/ai-candidate-matching"
        }
      ]
    }
  ]
} as const;

/** Exact JSON-LD graphs for P3 pages 61–82 from the Voice AI positioning audit sheet. */

export const CAPABILITIES_AI_CANDIDATE_ENGAGEMENT_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/capabilities/ai-candidate-engagement#webpage",
      url: "https://www.huntlo.ai/capabilities/ai-candidate-engagement",
      name: "AI Candidate Engagement Software",
      description: "Keep candidates informed between first interest and interview with AI follow-up calls, answers to role questions and timely updates.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "SoftwareApplication",
      name: "AI Candidate Engagement Software",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: "Keep candidates informed between first interest and interview with AI follow-up calls, answers to role questions and timely updates.",
      url: "https://www.huntlo.ai/capabilities/ai-candidate-engagement",
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        description: "7-day free trial",
        url: "https://www.huntlo.ai/pricing"
      }
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Capabilities",
          item: "https://www.huntlo.ai/capabilities"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "AI Candidate Engagement Software",
          item: "https://www.huntlo.ai/capabilities/ai-candidate-engagement"
        }
      ]
    }
  ]
} as const;

export const CAPABILITIES_AI_INTERVIEW_SCHEDULING_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/capabilities/ai-interview-scheduling#webpage",
      url: "https://www.huntlo.ai/capabilities/ai-interview-scheduling",
      name: "AI Interview Scheduling Software",
      description: "Self-scheduling, panel availability, time zones and AI confirmation calls in one flow, so interviews get booked and attended without back-and-forth.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "SoftwareApplication",
      name: "AI Interview Scheduling Software",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: "Self-scheduling, panel availability, time zones and AI confirmation calls in one flow, so interviews get booked and attended without back-and-forth.",
      url: "https://www.huntlo.ai/capabilities/ai-interview-scheduling",
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        description: "7-day free trial",
        url: "https://www.huntlo.ai/pricing"
      }
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Capabilities",
          item: "https://www.huntlo.ai/capabilities"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "AI Interview Scheduling Software",
          item: "https://www.huntlo.ai/capabilities/ai-interview-scheduling"
        }
      ]
    }
  ]
} as const;

export const CAPABILITIES_AI_RECRUITMENT_ASSESSMENTS_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/capabilities/ai-recruitment-assessments#webpage",
      url: "https://www.huntlo.ai/capabilities/ai-recruitment-assessments",
      name: "AI Recruitment Assessments",
      description: "Role-based skill assessments between screening and interviews, scored automatically and attached to each candidate's profile.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "SoftwareApplication",
      name: "AI Recruitment Assessments",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: "Role-based skill assessments between screening and interviews, scored automatically and attached to each candidate's profile.",
      url: "https://www.huntlo.ai/capabilities/ai-recruitment-assessments",
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        description: "7-day free trial",
        url: "https://www.huntlo.ai/pricing"
      }
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Capabilities",
          item: "https://www.huntlo.ai/capabilities"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "AI Recruitment Assessments",
          item: "https://www.huntlo.ai/capabilities/ai-recruitment-assessments"
        }
      ]
    }
  ]
} as const;

export const CAPABILITIES_AI_RECRUITMENT_CRM_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/capabilities/ai-recruitment-crm#webpage",
      url: "https://www.huntlo.ai/capabilities/ai-recruitment-crm",
      name: "AI Recruitment CRM: One Record per Candidate",
      description: "Every call, transcript, message and stage in one living candidate record, searchable across requisitions and ready for re-engagement.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "SoftwareApplication",
      name: "AI Recruitment CRM: One Record per Candidate",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: "Every call, transcript, message and stage in one living candidate record, searchable across requisitions and ready for re-engagement.",
      url: "https://www.huntlo.ai/capabilities/ai-recruitment-crm",
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        description: "7-day free trial",
        url: "https://www.huntlo.ai/pricing"
      }
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Capabilities",
          item: "https://www.huntlo.ai/capabilities"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "AI Recruitment CRM: One Record per Candidate",
          item: "https://www.huntlo.ai/capabilities/ai-recruitment-crm"
        }
      ]
    }
  ]
} as const;

export const CAPABILITIES_AI_TALENT_POOL_MANAGEMENT_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/capabilities/ai-talent-pool-management#webpage",
      url: "https://www.huntlo.ai/capabilities/ai-talent-pool-management",
      name: "AI Talent Pool Management",
      description: "Organise saved candidates into reusable pools by role, skills and status, and refresh availability with AI voice check-ins before you search again.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "SoftwareApplication",
      name: "AI Talent Pool Management",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: "Organise saved candidates into reusable pools by role, skills and status, and refresh availability with AI voice check-ins before you search again.",
      url: "https://www.huntlo.ai/capabilities/ai-talent-pool-management",
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        description: "7-day free trial",
        url: "https://www.huntlo.ai/pricing"
      }
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Capabilities",
          item: "https://www.huntlo.ai/capabilities"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "AI Talent Pool Management",
          item: "https://www.huntlo.ai/capabilities/ai-talent-pool-management"
        }
      ]
    }
  ]
} as const;

export const CAPABILITIES_AI_RECRUITMENT_ANALYTICS_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/capabilities/ai-recruitment-analytics#webpage",
      url: "https://www.huntlo.ai/capabilities/ai-recruitment-analytics",
      name: "AI Recruitment Analytics & Call Insights",
      description: "See outreach volume, call connect rates, screening outcomes, pipeline speed and recruiter productivity in one recruitment analytics view.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "SoftwareApplication",
      name: "AI Recruitment Analytics & Call Insights",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: "See outreach volume, call connect rates, screening outcomes, pipeline speed and recruiter productivity in one recruitment analytics view.",
      url: "https://www.huntlo.ai/capabilities/ai-recruitment-analytics",
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        description: "7-day free trial",
        url: "https://www.huntlo.ai/pricing"
      }
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Capabilities",
          item: "https://www.huntlo.ai/capabilities"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "AI Recruitment Analytics & Call Insights",
          item: "https://www.huntlo.ai/capabilities/ai-recruitment-analytics"
        }
      ]
    }
  ]
} as const;

export const CAPABILITIES_RECRUITMENT_WORKFLOW_AUTOMATION_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/capabilities/recruitment-workflow-automation#webpage",
      url: "https://www.huntlo.ai/capabilities/recruitment-workflow-automation",
      name: "Recruitment Workflow Automation: Features",
      description: "How Huntlo workflow automation works: triggers, stop rules, AI voice steps and recruiter approvals that move candidates between hiring stages.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "SoftwareApplication",
      name: "Recruitment Workflow Automation: Features",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: "How Huntlo workflow automation works: triggers, stop rules, AI voice steps and recruiter approvals that move candidates between hiring stages.",
      url: "https://www.huntlo.ai/capabilities/recruitment-workflow-automation",
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        description: "7-day free trial",
        url: "https://www.huntlo.ai/pricing"
      }
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Capabilities",
          item: "https://www.huntlo.ai/capabilities"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Recruitment Workflow Automation: Features",
          item: "https://www.huntlo.ai/capabilities/recruitment-workflow-automation"
        }
      ]
    }
  ]
} as const;

export const LEARN_WHAT_IS_AI_HIRING_INTELLIGENCE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/learn/what-is-ai-hiring-intelligence#webpage",
      url: "https://www.huntlo.ai/learn/what-is-ai-hiring-intelligence",
      name: "What Is AI Hiring Intelligence? Definition",
      description: "AI hiring intelligence combines candidate, call and pipeline data so recruiters make better decisions. Definition, examples and how it works.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "Article",
      headline: "What Is AI Hiring Intelligence? Definition",
      description: "AI hiring intelligence combines candidate, call and pipeline data so recruiters make better decisions. Definition, examples and how it works.",
      author: {
        "@type": "Person",
        name: "Saurav Kumar"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      },
      datePublished: "2026-11-13",
      dateModified: "2026-11-13",
      mainEntityOfPage: {
        "@id": "https://www.huntlo.ai/learn/what-is-ai-hiring-intelligence#webpage"
      }
    },
    {
      "@type": "DefinedTerm",
      name: "AI hiring intelligence",
      description: "AI hiring intelligence combines candidate, call and pipeline data so recruiters make better decisions. Definition, examples and how it works.",
      inDefinedTermSet: "https://www.huntlo.ai/learn"
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Learn",
          item: "https://www.huntlo.ai/learn"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "What Is AI Hiring Intelligence? Definition",
          item: "https://www.huntlo.ai/learn/what-is-ai-hiring-intelligence"
        }
      ]
    }
  ]
} as const;

export const LEARN_WHAT_IS_CANDIDATE_INTELLIGENCE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/learn/what-is-candidate-intelligence#webpage",
      url: "https://www.huntlo.ai/learn/what-is-candidate-intelligence",
      name: "What Is Candidate Intelligence in Recruitment?",
      description: "Candidate intelligence is an evidence-based view of a candidate's skills, interest, availability and history with your team. How it works.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "Article",
      headline: "What Is Candidate Intelligence in Recruitment?",
      description: "Candidate intelligence is an evidence-based view of a candidate's skills, interest, availability and history with your team. How it works.",
      author: {
        "@type": "Person",
        name: "Saurav Kumar"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      },
      datePublished: "2026-11-13",
      dateModified: "2026-11-13",
      mainEntityOfPage: {
        "@id": "https://www.huntlo.ai/learn/what-is-candidate-intelligence#webpage"
      }
    },
    {
      "@type": "DefinedTerm",
      name: "candidate intelligence",
      description: "Candidate intelligence is an evidence-based view of a candidate's skills, interest, availability and history with your team. How it works.",
      inDefinedTermSet: "https://www.huntlo.ai/learn"
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Learn",
          item: "https://www.huntlo.ai/learn"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "What Is Candidate Intelligence in Recruitment?",
          item: "https://www.huntlo.ai/learn/what-is-candidate-intelligence"
        }
      ]
    }
  ]
} as const;

export const LEARN_AI_HIRING_ORCHESTRATION_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/learn/ai-hiring-orchestration#webpage",
      url: "https://www.huntlo.ai/learn/ai-hiring-orchestration",
      name: "What Is AI Hiring Orchestration?",
      description: "AI hiring orchestration coordinates AI agents, recruiters and systems so candidates move between stages without manual chasing.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "Article",
      headline: "What Is AI Hiring Orchestration?",
      description: "AI hiring orchestration coordinates AI agents, recruiters and systems so candidates move between stages without manual chasing.",
      author: {
        "@type": "Person",
        name: "Saurav Kumar"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      },
      datePublished: "2026-11-13",
      dateModified: "2026-11-13",
      mainEntityOfPage: {
        "@id": "https://www.huntlo.ai/learn/ai-hiring-orchestration#webpage"
      }
    },
    {
      "@type": "DefinedTerm",
      name: "AI hiring orchestration",
      description: "AI hiring orchestration coordinates AI agents, recruiters and systems so candidates move between stages without manual chasing.",
      inDefinedTermSet: "https://www.huntlo.ai/learn"
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Learn",
          item: "https://www.huntlo.ai/learn"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "What Is AI Hiring Orchestration?",
          item: "https://www.huntlo.ai/learn/ai-hiring-orchestration"
        }
      ]
    }
  ]
} as const;

export const TOOLS_HUB_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://www.huntlo.ai/tools#webpage",
      url: "https://www.huntlo.ai/tools",
      name: "Free Recruitment Calculators",
      description: "Free recruitment calculators for cost per hire and automation ROI, with every formula and assumption shown so you can check the maths.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "ItemList",
      name: "Free Recruitment Calculators",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Cost Per Hire Calculator",
          url: "https://www.huntlo.ai/tools/cost-per-hire-calculator"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Recruitment Automation ROI Calculator",
          url: "https://www.huntlo.ai/tools/recruitment-automation-roi-calculator"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Voice Screening Cost Calculator",
          url: "https://www.huntlo.ai/tools/voice-screening-cost-calculator"
        }
      ]
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Free Recruitment Calculators",
          item: "https://www.huntlo.ai/tools"
        }
      ]
    }
  ]
} as const;

export const TOOLS_COST_PER_HIRE_CALCULATOR_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/tools/cost-per-hire-calculator#webpage",
      url: "https://www.huntlo.ai/tools/cost-per-hire-calculator",
      name: "Cost Per Hire Calculator: Free Formula",
      description: "Calculate cost per hire from internal and external recruiting costs using the ANSI/SHRM formula, with a full breakdown you can share.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "WebApplication",
      name: "Cost Per Hire Calculator: Free Formula",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: "https://www.huntlo.ai/tools/cost-per-hire-calculator",
      description: "Calculate cost per hire from internal and external recruiting costs using the ANSI/SHRM formula, with a full breakdown you can share.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Tools",
          item: "https://www.huntlo.ai/tools"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Cost Per Hire Calculator: Free Formula",
          item: "https://www.huntlo.ai/tools/cost-per-hire-calculator"
        }
      ]
    }
  ]
} as const;

export const TOOLS_RECRUITMENT_AUTOMATION_ROI_CALCULATOR_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/tools/recruitment-automation-roi-calculator#webpage",
      url: "https://www.huntlo.ai/tools/recruitment-automation-roi-calculator",
      name: "Recruitment Automation ROI Calculator",
      description: "Estimate hours saved, recruiter time value, ROI and payback from recruitment automation and AI screening calls using your own numbers.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "WebApplication",
      name: "Recruitment Automation ROI Calculator",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: "https://www.huntlo.ai/tools/recruitment-automation-roi-calculator",
      description: "Estimate hours saved, recruiter time value, ROI and payback from recruitment automation and AI screening calls using your own numbers.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Tools",
          item: "https://www.huntlo.ai/tools"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Recruitment Automation ROI Calculator",
          item: "https://www.huntlo.ai/tools/recruitment-automation-roi-calculator"
        }
      ]
    }
  ]
} as const;

export const SOLUTIONS_RPO_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/solutions/rpo#webpage",
      url: "https://www.huntlo.ai/solutions/rpo",
      name: "AI Platform for RPO Providers",
      description: "Run sourcing, AI voice screening, outreach and scheduling for every RPO client program from one workspace, with per-client reporting.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "Service",
      name: "AI Platform for RPO Providers",
      serviceType: "RPO software",
      description: "Run sourcing, AI voice screening, outreach and scheduling for every RPO client program from one workspace, with per-client reporting.",
      provider: {
        "@id": "https://www.huntlo.ai/#organization"
      },
      url: "https://www.huntlo.ai/solutions/rpo"
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Solutions",
          item: "https://www.huntlo.ai/solutions"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "AI Platform for RPO Providers",
          item: "https://www.huntlo.ai/solutions/rpo"
        }
      ]
    }
  ]
} as const;

export const SOLUTIONS_EXECUTIVE_SEARCH_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/solutions/executive-search#webpage",
      url: "https://www.huntlo.ai/solutions/executive-search",
      name: "AI Platform for Executive Search Firms",
      description: "Map senior talent, prioritise candidates and coordinate outreach for every search, with research and follow-ups automated.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "Service",
      name: "AI Platform for Executive Search Firms",
      serviceType: "executive search software",
      description: "Map senior talent, prioritise candidates and coordinate outreach for every search, with research and follow-ups automated.",
      provider: {
        "@id": "https://www.huntlo.ai/#organization"
      },
      url: "https://www.huntlo.ai/solutions/executive-search"
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Solutions",
          item: "https://www.huntlo.ai/solutions"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "AI Platform for Executive Search Firms",
          item: "https://www.huntlo.ai/solutions/executive-search"
        }
      ]
    }
  ]
} as const;

export const SOLUTIONS_IT_STAFFING_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/solutions/it-staffing#webpage",
      url: "https://www.huntlo.ai/solutions/it-staffing",
      name: "AI Platform for IT Staffing Agencies",
      description: "Source developers by skill depth, check availability and rates with AI voice calls, and submit reviewed shortlists to clients faster.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "Service",
      name: "AI Platform for IT Staffing Agencies",
      serviceType: "IT staffing software",
      description: "Source developers by skill depth, check availability and rates with AI voice calls, and submit reviewed shortlists to clients faster.",
      provider: {
        "@id": "https://www.huntlo.ai/#organization"
      },
      url: "https://www.huntlo.ai/solutions/it-staffing"
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Solutions",
          item: "https://www.huntlo.ai/solutions"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "AI Platform for IT Staffing Agencies",
          item: "https://www.huntlo.ai/solutions/it-staffing"
        }
      ]
    }
  ]
} as const;

export const SOLUTIONS_HEALTHCARE_RECRUITMENT_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/solutions/healthcare-recruitment#webpage",
      url: "https://www.huntlo.ai/solutions/healthcare-recruitment",
      name: "AI Healthcare Recruitment Software",
      description: "Reach nurses, allied health and support staff with AI voice screens, WhatsApp and email outreach and self-scheduling for interviews.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "Service",
      name: "AI Healthcare Recruitment Software",
      serviceType: "healthcare recruitment software",
      description: "Reach nurses, allied health and support staff with AI voice screens, WhatsApp and email outreach and self-scheduling for interviews.",
      provider: {
        "@id": "https://www.huntlo.ai/#organization"
      },
      url: "https://www.huntlo.ai/solutions/healthcare-recruitment"
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Solutions",
          item: "https://www.huntlo.ai/solutions"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "AI Healthcare Recruitment Software",
          item: "https://www.huntlo.ai/solutions/healthcare-recruitment"
        }
      ]
    }
  ]
} as const;

export const SOLUTIONS_MANUFACTURING_RECRUITMENT_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/solutions/manufacturing-recruitment#webpage",
      url: "https://www.huntlo.ai/solutions/manufacturing-recruitment",
      name: "AI Manufacturing Recruitment Software",
      description: "Hire plant, production and engineering talent across sites with AI voice and WhatsApp screening for shift, location and skills.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "Service",
      name: "AI Manufacturing Recruitment Software",
      serviceType: "manufacturing recruitment software",
      description: "Hire plant, production and engineering talent across sites with AI voice and WhatsApp screening for shift, location and skills.",
      provider: {
        "@id": "https://www.huntlo.ai/#organization"
      },
      url: "https://www.huntlo.ai/solutions/manufacturing-recruitment"
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Solutions",
          item: "https://www.huntlo.ai/solutions"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "AI Manufacturing Recruitment Software",
          item: "https://www.huntlo.ai/solutions/manufacturing-recruitment"
        }
      ]
    }
  ]
} as const;

export const SOLUTIONS_BPO_RECRUITMENT_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/solutions/bpo-recruitment#webpage",
      url: "https://www.huntlo.ai/solutions/bpo-recruitment",
      name: "AI BPO Recruitment Software for Volume Hiring",
      description: "Screen and schedule large BPO applicant volumes with AI voice calls that check communication, shifts and availability for support roles.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "Service",
      name: "AI BPO Recruitment Software for Volume Hiring",
      serviceType: "BPO recruitment software",
      description: "Screen and schedule large BPO applicant volumes with AI voice calls that check communication, shifts and availability for support roles.",
      provider: {
        "@id": "https://www.huntlo.ai/#organization"
      },
      url: "https://www.huntlo.ai/solutions/bpo-recruitment"
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Solutions",
          item: "https://www.huntlo.ai/solutions"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "AI BPO Recruitment Software for Volume Hiring",
          item: "https://www.huntlo.ai/solutions/bpo-recruitment"
        }
      ]
    }
  ]
} as const;

export const SOLUTIONS_CAMPUS_RECRUITMENT_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/solutions/campus-recruitment#webpage",
      url: "https://www.huntlo.ai/solutions/campus-recruitment",
      name: "AI Campus Recruitment Software",
      description: "Run campus drives at scale: AI voice calls to students, assessments, screening and interview scheduling for graduate hiring.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "Service",
      name: "AI Campus Recruitment Software",
      serviceType: "campus recruitment software",
      description: "Run campus drives at scale: AI voice calls to students, assessments, screening and interview scheduling for graduate hiring.",
      provider: {
        "@id": "https://www.huntlo.ai/#organization"
      },
      url: "https://www.huntlo.ai/solutions/campus-recruitment"
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Solutions",
          item: "https://www.huntlo.ai/solutions"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "AI Campus Recruitment Software",
          item: "https://www.huntlo.ai/solutions/campus-recruitment"
        }
      ]
    }
  ]
} as const;

export const SOLUTIONS_RECRUITMENT_FIRMS_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/solutions/recruitment-firms#webpage",
      url: "https://www.huntlo.ai/solutions/recruitment-firms",
      name: "AI Hiring Infrastructure for Recruitment Firms",
      description: "Automate sourcing, AI voice screening and follow-ups for recruitment firms, so consultants spend time on clients and closes.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "Service",
      name: "AI Hiring Infrastructure for Recruitment Firms",
      serviceType: "recruitment firm software",
      description: "Automate sourcing, AI voice screening and follow-ups for recruitment firms, so consultants spend time on clients and closes.",
      provider: {
        "@id": "https://www.huntlo.ai/#organization"
      },
      url: "https://www.huntlo.ai/solutions/recruitment-firms"
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Solutions",
          item: "https://www.huntlo.ai/solutions"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "AI Hiring Infrastructure for Recruitment Firms",
          item: "https://www.huntlo.ai/solutions/recruitment-firms"
        }
      ]
    }
  ]
} as const;

export const SOLUTIONS_STARTUPS_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/solutions/startups#webpage",
      url: "https://www.huntlo.ai/solutions/startups",
      name: "AI Hiring for Startups Without a Recruiting Team",
      description: "Hire fast without a recruiting team: Huntlo sources, screens by AI voice call and schedules interviews so founders only meet the best candidates.",
      isPartOf: {
        "@id": "https://www.huntlo.ai/#website"
      },
      publisher: {
        "@id": "https://www.huntlo.ai/#organization"
      }
    },
    {
      "@type": "Service",
      name: "AI Hiring for Startups Without a Recruiting Team",
      serviceType: "startup hiring",
      description: "Hire fast without a recruiting team: Huntlo sources, screens by AI voice call and schedules interviews so founders only meet the best candidates.",
      provider: {
        "@id": "https://www.huntlo.ai/#organization"
      },
      url: "https://www.huntlo.ai/solutions/startups"
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.huntlo.ai/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Solutions",
          item: "https://www.huntlo.ai/solutions"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "AI Hiring for Startups Without a Recruiting Team",
          item: "https://www.huntlo.ai/solutions/startups"
        }
      ]
    }
  ]
} as const;

/** Exact audit JSON-LD for /us/ai-executive-search-automation (AC title override applied to name). */
export const US_AI_EXECUTIVE_SEARCH_AUTOMATION_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/us/ai-executive-search-automation#webpage",
      url: "https://www.huntlo.ai/us/ai-executive-search-automation",
      name: "AI Executive Search Automation for US Firms",
      description:
        "US executive search teams use Huntlo to coordinate research, candidate outreach and follow-ups, so partners spend their time on relationships.",
      isPartOf: { "@id": "https://www.huntlo.ai/#website" },
      publisher: { "@id": "https://www.huntlo.ai/#organization" },
    },
    {
      "@type": "Service",
      name: "AI Executive Search Automation for US Firms",
      serviceType: "executive search automation",
      description:
        "US executive search teams use Huntlo to coordinate research, candidate outreach and follow-ups, so partners spend their time on relationships.",
      provider: { "@id": "https://www.huntlo.ai/#organization" },
      url: "https://www.huntlo.ai/us/ai-executive-search-automation",
      areaServed: { "@type": "Country", name: "United States" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.huntlo.ai/" },
        { "@type": "ListItem", position: 2, name: "United States", item: "https://www.huntlo.ai/us" },
        {
          "@type": "ListItem",
          position: 3,
          name: "AI Executive Search Automation for US Firms",
          item: "https://www.huntlo.ai/us/ai-executive-search-automation",
        },
      ],
    },
  ],
} as const;

/** Exact audit JSON-LD for /industries/staffing-recruitment (AC title override applied to name). */
export const INDUSTRIES_STAFFING_RECRUITMENT_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/industries/staffing-recruitment#webpage",
      url: "https://www.huntlo.ai/industries/staffing-recruitment",
      name: "AI Voice Recruiting for the Staffing Industry",
      description:
        "Turn staffing candidate databases into live hiring conversations: AI voice calls source, qualify and follow up for every client requirement.",
      isPartOf: { "@id": "https://www.huntlo.ai/#website" },
      publisher: { "@id": "https://www.huntlo.ai/#organization" },
    },
    {
      "@type": "Service",
      name: "AI Voice Recruiting for the Staffing Industry",
      serviceType: "staffing recruitment",
      description:
        "Turn staffing candidate databases into live hiring conversations: AI voice calls source, qualify and follow up for every client requirement.",
      provider: { "@id": "https://www.huntlo.ai/#organization" },
      url: "https://www.huntlo.ai/industries/staffing-recruitment",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.huntlo.ai/" },
        {
          "@type": "ListItem",
          position: 2,
          name: "Industries",
          item: "https://www.huntlo.ai/industries",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "AI Voice Recruiting for the Staffing Industry",
          item: "https://www.huntlo.ai/industries/staffing-recruitment",
        },
      ],
    },
  ],
} as const;
