const clientApiSecurity = [{ ApiKeyAuth: [] }, { BearerAuth: [] }];

const clientApiAuthNote =
  'Authenticate with the `x-api-key` header or `Authorization: Bearer <api key>`. Shares the limit of 50 requests per minute per organisation with the other client API endpoints.';

const clientApiPageParameters = [
  {
    name: 'limit',
    in: 'query',
    required: false,
    schema: { type: 'integer', minimum: 1, maximum: 100, default: 50 },
  },
  {
    name: 'offset',
    in: 'query',
    required: false,
    schema: { type: 'integer', minimum: 0, default: 0 },
  },
];

const clientApiCampaignIdParameter = {
  name: 'campaignId',
  in: 'path',
  required: true,
  schema: { type: 'string' },
  description: 'Campaign id returned by GET /public/campaigns.',
};

const clientApiErrorResponses = {
  '401': { description: 'API key missing or invalid' },
  '429': { description: 'Rate limit exceeded' },
};

const clientApiPageProperties = {
  total: { type: 'integer', example: 120 },
  limit: { type: 'integer', example: 50 },
  offset: { type: 'integer', example: 0 },
};

export const openApiSpec = {
  openapi: '3.1.0',
  info: {
    title: 'Huntlo API',
    version: '0.1.0',
    description:
      'Huntlo agentic AI recruiting platform API. Candidate search uses apply (POST /wl/search) → persist.',
  },
  servers: [
    {
      url: '/api/v1',
      description: 'Current API version',
    },
  ],
  tags: [
    { name: 'Health', description: 'Liveness and readiness probes' },
    { name: 'Meta', description: 'API metadata' },
    {
      name: 'Candidate Search',
      description:
        'Annotate → filter drawer → apply → poll → persist → WebSocket candidate search flow',
    },
    {
      name: 'Outreach Config',
      description:
        'Configuration layer: email/WhatsApp plans, templates, AI sequence drafts under /outreach',
    },
    {
      name: 'Outreach Campaigns',
      description:
        'Canonical campaign execution under /outreach-campaigns (also aliased at /outreach/campaigns)',
    },
    {
      name: 'Call results',
      description:
        'Completed call results from assigned agents, available by webhook and by the poll API.',
    },
  ],
  paths: {
    '/health': {
      get: {
        tags: ['Health'],
        summary: 'Liveness probe',
        responses: {
          '200': {
            description: 'Service is alive',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    data: {
                      type: 'object',
                      properties: {
                        status: { type: 'string', example: 'ok' },
                        timestamp: { type: 'string', format: 'date-time' },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
    '/health/ready': {
      get: {
        tags: ['Health'],
        summary: 'Readiness probe',
        description: 'Returns 503 when MongoDB is not connected.',
        responses: {
          '200': { description: 'Service is ready' },
          '503': { description: 'Service is not ready' },
        },
      },
    },
    '/version': {
      get: {
        tags: ['Meta'],
        summary: 'Application version',
        responses: {
          '200': { description: 'Version metadata' },
        },
      },
    },
    '/candidates/search/prompt-from-job': {
      post: {
        tags: ['Candidate Search'],
        summary: 'Convert a job JD into a natural-language search prompt',
        description:
          'Loads the full job description and rewrites it with Gemini into a talent-search brief for POST /wl/search. Falls back to a structured prompt when GEMINI_API_KEY is unset. Does not consume candidate_search quota.',
        responses: {
          '200': { description: '{ prompt, source: gemini | fallback | unavailable }' },
          '404': { description: 'Job not found in this organization' },
        },
      },
    },
    '/candidates/search/annotate': {
      post: {
        tags: ['Candidate Search'],
        summary: 'No-op filter-form stub (does not call Future Jobs get-annotation)',
        description:
          'Does not consume candidate_search quota and does not call Future Jobs. Search apply converts filters to natural language locally.',
        responses: {
          '200': { description: 'filterForm for the advanced-filter drawer' },
        },
      },
    },
    '/candidates/search/apply': {
      post: {
        tags: ['Candidate Search'],
        summary: 'Search candidates via natural-language jdText (POST /wl/search)',
        description:
          'Converts prompt + drawer filters to natural language, calls Future Jobs POST /wl/search with optional structured YoE, country, and city filters, and waits for the response (no poll). Consumes one candidate_search quota. sessionId = Future Jobs id; savedSessionId = Mongo id.',
        responses: {
          '200': {
            description: 'Candidates in the same response; polling is always false',
          },
          '429': { description: 'SEARCH_QUOTA_EXHAUSTED' },
          '422': { description: 'INVALID_SEARCH_PROMPT / INVALID_FILTER_FORM' },
        },
      },
    },
    '/candidates/search': {
      post: {
        tags: ['Candidate Search'],
        summary: 'Legacy one-shot search',
        description: 'LEGACY — prefer POST /candidates/search/apply. Same implementation.',
        responses: {
          '200': { description: 'Same as apply' },
        },
      },
    },
    '/candidates/filters/autocomplete': {
      get: {
        tags: ['Candidate Search'],
        summary: 'Filter autocomplete suggestions',
        responses: {
          '200': { description: 'Suggestions list' },
          '400': { description: 'AUTOCOMPLETE_QUERY_TOO_SHORT' },
        },
      },
    },
    '/candidates/session/{sessionId}/profiles': {
      get: {
        tags: ['Candidate Search'],
        summary: 'Reload session profiles (MongoDB first)',
        responses: {
          '200': { description: 'fromStored true when Mongo has candidates' },
        },
      },
    },
    '/candidates/session/{sessionId}/fetch-more': {
      post: {
        tags: ['Candidate Search'],
        summary: 'Request more candidates (consumes one search quota)',
        responses: {
          '200': { description: 'Merged candidates; never drops stored rows' },
          '429': { description: 'SEARCH_QUOTA_EXHAUSTED' },
        },
      },
    },
    '/candidates/session/{sessionId}/stored-candidates': {
      get: {
        tags: ['Candidate Search'],
        summary: 'MongoDB-only stored candidates (primary reopen path)',
        responses: {
          '200': { description: 'metaOnly / all / paginated modes' },
        },
      },
    },
    '/candidates/sessions': {
      get: {
        tags: ['Candidate Search'],
        summary: 'Search history (paginated)',
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          { name: 'limit', in: 'query', schema: { type: 'integer', minimum: 1, maximum: 100, default: 20 } },
        ],
        responses: {
          '200': {
            description: 'Session summaries with page/limit/total/totalPages and org metrics',
          },
        },
      },
    },
    '/candidates/recent-searches': {
      get: {
        tags: ['Candidate Search'],
        summary: 'Compact recent searches',
        responses: { '200': { description: 'Recent search shortcuts' } },
      },
    },
    '/outreach/plans': {
      get: {
        tags: ['Outreach Config'],
        summary: 'List email outreach plans',
        responses: { '200': { description: 'Plan list' } },
      },
      post: {
        tags: ['Outreach Config'],
        summary: 'Create email outreach plan',
        responses: { '201': { description: 'Created plan' } },
      },
    },
    '/outreach/plans/{id}': {
      get: {
        tags: ['Outreach Config'],
        summary: 'Get email outreach plan',
        responses: { '200': { description: 'Plan' } },
      },
      put: {
        tags: ['Outreach Config'],
        summary: 'Update email outreach plan',
        responses: { '200': { description: 'Updated plan' } },
      },
      delete: {
        tags: ['Outreach Config'],
        summary: 'Delete email outreach plan',
        responses: { '200': { description: 'Deleted' } },
      },
    },
    '/outreach/whatsapp/plans': {
      get: {
        tags: ['Outreach Config'],
        summary: 'List WhatsApp outreach plans',
        responses: { '200': { description: 'Plan list' } },
      },
      post: {
        tags: ['Outreach Config'],
        summary: 'Create WhatsApp outreach plan',
        responses: { '201': { description: 'Created plan' } },
      },
    },
    '/outreach/whatsapp/plans/{id}': {
      put: {
        tags: ['Outreach Config'],
        summary: 'Update WhatsApp outreach plan',
        responses: { '200': { description: 'Updated plan' } },
      },
      delete: {
        tags: ['Outreach Config'],
        summary: 'Delete WhatsApp outreach plan',
        responses: { '200': { description: 'Deleted' } },
      },
    },
    '/outreach/ai/generate-sequence': {
      post: {
        tags: ['Outreach Config'],
        summary: 'Generate AI sequence draft (never auto-launches)',
        responses: { '200': { description: 'Draft only' } },
      },
    },
    '/outreach/generate': {
      post: {
        tags: ['Outreach Config'],
        summary: 'Deprecated alias of /outreach/ai/generate-sequence',
        deprecated: true,
        responses: { '200': { description: 'Draft only' } },
      },
    },
    '/outreach-campaigns': {
      get: {
        tags: ['Outreach Campaigns'],
        summary: 'List campaigns',
        responses: { '200': { description: 'Campaign list' } },
      },
      post: {
        tags: ['Outreach Campaigns'],
        summary: 'Create campaign',
        responses: { '201': { description: 'Created campaign' } },
      },
    },
    '/outreach-campaigns/drafts': {
      post: {
        tags: ['Outreach Campaigns'],
        summary: 'Create empty builder draft',
        responses: { '201': { description: 'Draft campaign' } },
      },
    },
    '/outreach-campaigns/{id}/builder': {
      get: {
        tags: ['Outreach Campaigns'],
        summary: 'Load builder state',
        responses: { '200': { description: 'Builder state' } },
      },
    },
    '/outreach-campaigns/{id}/steps/{stepKey}': {
      patch: {
        tags: ['Outreach Campaigns'],
        summary: 'Save one builder step',
        responses: { '200': { description: 'Updated builder state' } },
      },
    },
    '/outreach-campaigns/{id}/validate': {
      post: {
        tags: ['Outreach Campaigns'],
        summary: 'Validate campaign (compiles builder first)',
        responses: { '200': { description: 'Validation result' } },
      },
    },
    '/outreach-campaigns/{id}/launch': {
      post: {
        tags: ['Outreach Campaigns'],
        summary: 'Launch campaign with compile + enrollment + lock',
        responses: {
          '200': { description: 'Launch summary' },
          '409': { description: 'Already launched/running' },
          '422': { description: 'Builder/validation blockers' },
          '429': { description: 'Quota exhausted' },
        },
      },
    },
    '/outreach-campaigns/{id}/tracking': {
      get: {
        tags: ['Outreach Campaigns'],
        summary: 'Campaign tracking metrics',
        responses: { '200': { description: 'Tracking payload' } },
      },
    },
    '/outreach-campaigns/{id}/candidates/{candidateId}/actions': {
      post: {
        tags: ['Outreach Campaigns'],
        summary: 'Recruiter candidate action',
        responses: { '200': { description: 'Action result' } },
      },
    },
    '/outreach/campaigns': {
      get: {
        tags: ['Outreach Campaigns'],
        summary: 'Deprecated alias of /outreach-campaigns',
        deprecated: true,
        responses: { '200': { description: 'Campaign list' } },
      },
      post: {
        tags: ['Outreach Campaigns'],
        summary: 'Deprecated alias of /outreach-campaigns',
        deprecated: true,
        responses: { '201': { description: 'Created campaign' } },
      },
    },
    '/public/calls/{callId}': {
      get: {
        tags: ['Call results'],
        summary: 'Poll a completed call result',
        description:
          'Returns the Huntlo call result for a call that belongs to the organisation of the API key. The response body has the same shape as the payload Huntlo posts to the organisation webhook. Authenticate with the `x-api-key` header or `Authorization: Bearer <api key>`. Limited to 50 requests per minute per organisation.',
        security: [{ ApiKeyAuth: [] }, { BearerAuth: [] }],
        parameters: [
          {
            name: 'callId',
            in: 'path',
            required: true,
            schema: { type: 'string' },
            description: 'Call id returned when the call was started, or included in the webhook payload.',
          },
        ],
        responses: {
          '200': {
            description: 'Huntlo call result',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/HuntloCallResult' },
              },
            },
          },
          '401': { description: 'API key missing or invalid' },
          '404': { description: 'Call result not found for this organisation' },
          '429': { description: 'Rate limit exceeded' },
        },
      },
    },
    '/public/campaigns': {
      get: {
        tags: ['Call results'],
        summary: 'List AI calling campaigns',
        description: `Returns the AI calling campaigns of the API key's organisation, newest first. ${clientApiAuthNote}`,
        security: clientApiSecurity,
        parameters: clientApiPageParameters,
        responses: {
          '200': {
            description: 'Page of campaigns',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    items: {
                      type: 'array',
                      items: { $ref: '#/components/schemas/HuntloCampaign' },
                    },
                    ...clientApiPageProperties,
                  },
                },
              },
            },
          },
          '400': { description: 'Invalid limit or offset' },
          ...clientApiErrorResponses,
        },
      },
    },
    '/public/campaigns/{campaignId}': {
      get: {
        tags: ['Call results'],
        summary: 'Get an AI calling campaign',
        description: `Returns one campaign that belongs to the API key's organisation. ${clientApiAuthNote}`,
        security: clientApiSecurity,
        parameters: [clientApiCampaignIdParameter],
        responses: {
          '200': {
            description: 'Campaign details',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/HuntloCampaign' },
              },
            },
          },
          '404': { description: 'Campaign not found for this organisation' },
          ...clientApiErrorResponses,
        },
      },
    },
    '/public/campaigns/{campaignId}/calls': {
      get: {
        tags: ['Call results'],
        summary: 'List the calls of an AI calling campaign',
        description: `Returns the calls placed for a campaign. Each item has the same shape as GET /public/calls/{callId}. Contacts that have not been called yet are left out. ${clientApiAuthNote}`,
        security: clientApiSecurity,
        parameters: [clientApiCampaignIdParameter, ...clientApiPageParameters],
        responses: {
          '200': {
            description: 'Page of call results',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    campaignId: { type: 'string', example: 'campaign_123' },
                    items: {
                      type: 'array',
                      items: { $ref: '#/components/schemas/HuntloCallResult' },
                    },
                    ...clientApiPageProperties,
                  },
                },
              },
            },
          },
          '400': { description: 'Invalid limit or offset' },
          '404': { description: 'Campaign not found for this organisation' },
          ...clientApiErrorResponses,
        },
      },
    },
    '/public/recordings/{callId}': {
      get: {
        tags: ['Call results'],
        summary: 'Download a call recording through Huntlo',
        description:
          'Streams the recording for a call from a signed Huntlo link. The `sig` query parameter is required. The `recordingUrl` field in the call result contains the original recording URL instead.',
        parameters: [
          { name: 'callId', in: 'path', required: true, schema: { type: 'string' } },
          { name: 'sig', in: 'query', required: true, schema: { type: 'string' } },
        ],
        responses: {
          '200': { description: 'Recording audio' },
          '404': { description: 'Recording not found' },
        },
      },
    },
  },
  webhooks: {
    callCompleted: {
      post: {
        tags: ['Call results'],
        summary: 'Call completed webhook',
        description:
          'When a call from an assigned agent finishes, including campaign calls and agent test calls, Huntlo POSTs this payload to the webhook URL configured for the organisation. The body uses the same shape as GET /public/calls/{callId}. Headers: X-Huntlo-Event: call.completed, X-Huntlo-Timestamp, and X-Huntlo-Signature: sha256=<hex HMAC-SHA256 of "<timestamp>.<raw body>" using the webhook signing secret>. Failed deliveries are retried up to 3 times. Webhook URLs on private or local addresses are rejected.',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/HuntloCallResult' },
            },
          },
        },
        responses: {
          '200': { description: 'The receiver accepted the delivery' },
        },
      },
    },
  },
  components: {
    securitySchemes: {
      ApiKeyAuth: { type: 'apiKey', in: 'header', name: 'x-api-key' },
      BearerAuth: { type: 'http', scheme: 'bearer' },
    },
    schemas: {
      HuntloCampaign: {
        type: 'object',
        description: 'An AI calling campaign.',
        properties: {
          campaignId: { type: 'string', example: 'campaign_123' },
          name: { type: 'string', example: 'Sales hiring drive' },
          agentId: { type: 'string', example: 'agent_123' },
          active: { type: 'boolean', example: true },
          contactCount: {
            type: 'integer',
            example: 100,
            description: 'Contacts stored for this campaign.',
          },
          callCount: {
            type: 'integer',
            example: 80,
            description: 'Contacts that have a call.',
          },
          createdAt: { type: 'string', format: 'date-time', nullable: true },
        },
      },
      HuntloCallResult: {
        type: 'object',
        description:
          'Default Huntlo call result. An organisation or agent transform can rename these keys. The poll endpoint and the webhook use this same shape.',
        properties: {
          callId: { type: 'string', example: 'call_123' },
          status: { type: 'string', example: 'completed' },
          phone: { type: 'string', example: '+919876543210' },
          summary: { type: 'string', example: 'Candidate confirmed availability.' },
          transcript: { type: 'string', example: 'assistant: Hello\nuser: Hi' },
          recordingUrl: {
            type: 'string',
            example: 'https://example.com/recording.mp3',
            description: 'Original URL of the call recording.',
          },
          duration: { type: 'number', nullable: true, example: 42 },
          endedAt: { type: 'string', format: 'date-time', nullable: true },
          agentId: { type: 'string', example: 'agent_123' },
          answers: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                key: { type: 'string' },
                value: { type: 'string' },
              },
            },
          },
        },
      },
      SuccessEnvelope: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: true },
          data: { type: 'object' },
          meta: {
            type: 'object',
            properties: {
              requestId: { type: 'string' },
            },
          },
        },
      },
      ErrorEnvelope: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: false },
          error: {
            type: 'object',
            properties: {
              code: { type: 'string' },
              message: { type: 'string' },
              details: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    path: { type: 'string' },
                    message: { type: 'string' },
                  },
                },
              },
            },
          },
          requestId: { type: 'string' },
        },
      },
      CandidateSearchPollEvent: {
        type: 'object',
        description: 'WebSocket event candidates.search.poll',
        properties: {
          type: { type: 'string', example: 'candidates.search.poll' },
          sessionId: { type: 'string', description: 'Future Jobs session id' },
          savedSessionId: { type: 'string', description: 'Mongo SourcingSession id' },
          status: {
            type: 'string',
            enum: ['polling', 'partial', 'completed', 'failed', 'cancelled'],
          },
          polling: { type: 'boolean' },
          newCandidateCount: { type: 'integer' },
          totalDocs: { type: 'integer' },
          canFetchMore: { type: 'boolean' },
          regionExpandFallbackUsed: { type: 'boolean' },
          error: { type: 'string', nullable: true },
          timestamp: { type: 'string', format: 'date-time' },
        },
      },
      SearchPendingResponse: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: false },
          sessionPending: { type: 'boolean', example: true },
          fjStatusCode: { type: 'integer', example: 207 },
          sessionId: { type: 'string' },
          savedSessionId: { type: 'string' },
          message: { type: 'string' },
          filterForm: { type: 'object' },
        },
      },
    },
  },
} as const;
