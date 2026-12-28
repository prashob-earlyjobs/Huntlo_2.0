import { isMockApiEnabled } from "./config";
import { apiClient } from "./client";

export type DeveloperApiKey = {
  id: string;
  organizationId: string;
  maskedKey: string;
  label: string;
  revokedAt: string | null;
  lastUsedAt: string | null;
  createdAt: string | null;
  active: boolean;
  secret?: string;
};

export type DeveloperWebhook = {
  id: string;
  organizationId: string;
  url: string;
  enabled: boolean;
  signingSecret?: string;
  lastDeliveryStatus: string;
  lastDeliveryAt: string | null;
  lastDeliveryHttpStatus: number | null;
  lastDeliveryError: string;
  updatedAt: string | null;
};

export type DeveloperLastDelivery = {
  id: string;
  callId: string;
  status: string;
  httpStatus: number | null;
  error: string;
  deliveredAt: string | null;
};

export type DeveloperAgentPayload = {
  agentId: string;
  agentName: string;
  payload: Record<string, unknown>;
};

export type DeveloperConfig = {
  apiKey: DeveloperApiKey | null;
  webhook: DeveloperWebhook | null;
  lastDelivery: DeveloperLastDelivery | null;
  payloadExample?: Record<string, unknown>;
  agentPayloads?: DeveloperAgentPayload[];
};

export interface DeveloperApi {
  getConfig(): Promise<DeveloperConfig>;
  createApiKey(): Promise<DeveloperApiKey>;
  revokeApiKey(): Promise<DeveloperApiKey>;
  saveWebhook(input: { url: string; enabled?: boolean }): Promise<DeveloperWebhook>;
}

const liveDeveloperApi: DeveloperApi = {
  async getConfig() {
    const result = await apiClient.get<DeveloperConfig>("/settings/developer");
    return result.data;
  },
  async createApiKey() {
    const result = await apiClient.post<DeveloperApiKey>("/settings/developer/api-key");
    return result.data;
  },
  async revokeApiKey() {
    const result = await apiClient.delete<DeveloperApiKey>("/settings/developer/api-key");
    return result.data;
  },
  async saveWebhook(input) {
    const result = await apiClient.put<DeveloperWebhook>("/settings/developer/webhook", input);
    return result.data;
  },
};

let mockConfig: DeveloperConfig = {
  apiKey: null,
  webhook: null,
  lastDelivery: null,
};

const mockDeveloperApi: DeveloperApi = {
  async getConfig() {
    return structuredClone(mockConfig);
  },
  async createApiKey() {
    const secret = `hlk_mock_${Date.now().toString(36)}`;
    mockConfig = {
      ...mockConfig,
      apiKey: {
        id: "mock-key",
        organizationId: "mock-org",
        maskedKey: `hlk_…${secret.slice(-4)}`,
        label: "Default",
        revokedAt: null,
        lastUsedAt: null,
        createdAt: new Date().toISOString(),
        active: true,
        secret,
      },
    };
    return { ...mockConfig.apiKey!, secret };
  },
  async revokeApiKey() {
    if (!mockConfig.apiKey) {
      throw new Error("No active API key");
    }
    mockConfig = {
      ...mockConfig,
      apiKey: {
        ...mockConfig.apiKey,
        active: false,
        revokedAt: new Date().toISOString(),
      },
    };
    return mockConfig.apiKey!;
  },
  async saveWebhook(input) {
    mockConfig = {
      ...mockConfig,
      webhook: {
        id: "mock-webhook",
        organizationId: "mock-org",
        url: input.url,
        enabled: input.enabled !== false,
        lastDeliveryStatus: mockConfig.webhook?.lastDeliveryStatus || "",
        lastDeliveryAt: mockConfig.webhook?.lastDeliveryAt || null,
        lastDeliveryHttpStatus: mockConfig.webhook?.lastDeliveryHttpStatus ?? null,
        lastDeliveryError: mockConfig.webhook?.lastDeliveryError || "",
        updatedAt: new Date().toISOString(),
      },
    };
    return mockConfig.webhook!;
  },
};

export const developerApi: DeveloperApi = isMockApiEnabled()
  ? mockDeveloperApi
  : liveDeveloperApi;
