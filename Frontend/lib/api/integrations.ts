import { apiClient } from "./client";
import type { IntegrationProvider } from "@/lib/mock-integrations";
import {
  INTEGRATION_PROVIDERS as MOCK_PROVIDERS,
} from "@/lib/mock-integrations";
import { createDomainService, simulateMockLatency } from "./service";

export type IntegrationStatusApi =
  | "connected"
  | "disconnected"
  | "needs_attention"
  | "expired"
  | "disabled"
  | "testing";

export type SafeIntegration = {
  id: string;
  provider: string;
  category: string;
  status: IntegrationStatusApi;
  isDefault: boolean;
  displayName: string | null;
  email: string | null;
  phone: string | null;
  providerAccountId: string | null;
  config: Record<string, unknown>;
  scopes: string[];
  lastTestedAt: string | null;
  lastSyncAt: string | null;
  errorCode: string | null;
  errorMessage: string | null;
  disconnectedAt: string | null;
  createdAt: string;
  updatedAt: string;
  connectedIdentity: string | null;
};

export type IntegrationCatalogItem = {
  id: string;
  name: string;
  category: string;
  description: string;
  authModes: string[];
  configured: boolean;
  /** Public Google OAuth client id (Gmail only). */
  oauthClientId?: string | null;
  connection: SafeIntegration | null;
};

export type IntegrationsListResponse = {
  catalog: IntegrationCatalogItem[];
  integrations: SafeIntegration[];
};

export type ConnectResult =
  | {
      mode: "connected";
      message?: string;
      integration: SafeIntegration;
    }
  | {
      mode: "oauth_redirect";
      authorizeUrl: string;
      state: string;
      message?: string;
    }
  | {
      mode: "credentials_required";
      message?: string;
    };

const CATEGORY_UI: Record<string, IntegrationProvider["category"]> = {
  email: "Email",
  whatsapp: "WhatsApp",
  voice: "AI Voice",
  scheduling: "Scheduling",
  ats: "ATS",
  candidate_data: "Candidate Data",
  payment: "Payments",
};

const STATUS_UI: Record<IntegrationStatusApi, IntegrationProvider["status"]> = {
  connected: "Connected",
  disconnected: "Not Connected",
  needs_attention: "Needs Attention",
  expired: "Expired",
  disabled: "Disabled",
  testing: "Connected",
};

function formatRelative(iso: string | null): string | null {
  if (!iso) return null;
  const ms = Date.now() - new Date(iso).getTime();
  if (!Number.isFinite(ms) || ms < 0) return null;
  const minutes = Math.floor(ms / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 48) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

function catalogToProvider(item: IntegrationCatalogItem): IntegrationProvider {
  const template =
    MOCK_PROVIDERS.find((p) => p.id === item.id) ||
    ({
      id: item.id,
      name: item.name,
      description: item.description,
      category: CATEGORY_UI[item.category] || "Email",
      status: "Not Connected" as const,
      connectedIdentity: null,
      lastSynced: null,
      docsLabel: `${item.name} docs`,
      initials: item.name.slice(0, 2),
      accent: "neutral" as const,
      permissions: [],
      usage: [],
      connectionDetails: [],
      isDefault: false,
      configKind:
        item.id === "zwayam-amplify"
          ? ("zwayam" as const)
          : item.id === "calendly"
            ? ("calendly" as const)
            : item.id === "live-outbound"
              ? ("live-outbound" as const)
              : item.id === "hunar"
                ? ("voice" as const)
                : ("generic" as const),
    } satisfies IntegrationProvider);

  const displayName =
    item.id === "hunar" ? "Huntlo Voice AI" : item.name || template.name;

  const connection = item.connection;
  if (!connection) {
    return {
      ...template,
      name: displayName,
      status: "Not Connected",
      connectedIdentity: null,
      lastSynced: null,
      isDefault: false,
      serverConfigured: item.configured,
      oauthClientId: item.oauthClientId ?? null,
      connectionDetails: item.configured
        ? [{ label: "Server", value: "Ready to connect" }]
        : [{ label: "Server", value: "Provider not configured" }],
      usage: [],
    };
  }

  const details: { label: string; value: string }[] = [];
  const config = connection.config || {};

  if (item.id === "smtp" || template.configKind === "smtp") {
    const fromEmail =
      connection.email || connection.connectedIdentity || connection.providerAccountId;
    if (fromEmail) details.push({ label: "From email", value: String(fromEmail) });
    if (connection.displayName) {
      details.push({ label: "Display name", value: String(connection.displayName) });
    }
    if (config.username != null && String(config.username).trim()) {
      details.push({ label: "Username", value: String(config.username) });
    }
    const smtpHost = config.smtpHost != null ? String(config.smtpHost) : "";
    const smtpPort = config.smtpPort != null ? String(config.smtpPort) : "";
    const security = config.smtpSecurity != null ? String(config.smtpSecurity) : "";
    if (smtpHost) {
      details.push({
        label: "SMTP",
        value: [smtpHost, smtpPort].filter(Boolean).join(":") + (security ? ` (${security})` : ""),
      });
    }
    const imapHost = config.imapHost != null ? String(config.imapHost) : "";
    const imapPort = config.imapPort != null ? String(config.imapPort) : "";
    if (imapHost) {
      details.push({
        label: "IMAP",
        value: [imapHost, imapPort].filter(Boolean).join(":"),
      });
    }
  } else if (item.id === "live-outbound" || template.configKind === "live-outbound") {
    const hint =
      config.clientIdHint != null
        ? String(config.clientIdHint)
        : config.outboundAccountHint != null
          ? String(config.outboundAccountHint)
          : "";
    if (hint) details.push({ label: "Client ID", value: hint });
    details.push({ label: "Used for", value: "Live AI Call dialing" });
  } else {
    if (connection.scopes?.length) {
      details.push({
        label: "Scopes",
        value: connection.scopes.slice(0, 4).join(", "),
      });
    }
    for (const [key, value] of Object.entries(config)) {
      if (value == null || typeof value === "object") continue;
      details.push({ label: key, value: String(value) });
    }
  }

  if (connection.errorMessage) {
    details.push({ label: "Error", value: connection.errorMessage });
  }

  const liveOutboundIdentity =
    item.id === "live-outbound"
      ? String(
          config.clientIdHint ||
            config.outboundAccountHint ||
            connection.displayName ||
            "Live Outbound Voice"
        )
      : null;

  return {
    ...template,
    name: displayName,
    status: STATUS_UI[connection.status] || "Not Connected",
    connectedIdentity: liveOutboundIdentity || connection.connectedIdentity,
    lastSynced: formatRelative(connection.lastSyncAt || connection.updatedAt),
    isDefault: connection.isDefault,
    connectionDetails: details.slice(0, 8),
    connectionConfig: config,
    connectedEmail: connection.email,
    connectedDisplayName: connection.displayName,
    integrationRecordId: connection.id,
    serverConfigured: item.configured,
    oauthClientId: item.oauthClientId ?? null,
  };
}

export type AtsConnectedProvider = {
  provider: string;
  name: string;
  integrationId: string;
  status: string;
  displayName: string | null;
  isDefault: boolean;
};

export type AtsJob = {
  id: string;
  title: string;
  status: string | null;
  jobBoard: string | null;
  location: string | null;
};

export type AtsApplication = {
  id: string;
  jobId: string | null;
  name: string;
  email: string | null;
  phone: string | null;
  headline: string | null;
  currentTitle: string | null;
  currentCompany: string | null;
  location: string | null;
  experienceYears: number | null;
  resumeUrl: string | null;
  stage: string | null;
};

export type AtsImportResult = {
  provider: string;
  jobId: string;
  imported: number;
  created: number;
  updated: number;
  missing: string[];
  candidates: Array<{
    id: string;
    created: boolean;
    applyId: string;
    name: string;
  }>;
};

export interface IntegrationsApi {
  listProviders(): Promise<IntegrationProvider[]>;
  listRaw(): Promise<IntegrationsListResponse>;
  get(id: string): Promise<SafeIntegration>;
  connect(
    providerId: string,
    body?: Record<string, unknown>
  ): Promise<ConnectResult>;
  completeOAuthCallback(
    providerId: string,
    query: Record<string, string | null | undefined>
  ): Promise<ConnectResult>;
  test(id: string): Promise<{ ok: boolean; message: string; integration?: SafeIntegration }>;
  setDefault(id: string): Promise<SafeIntegration>;
  update(id: string, body: Record<string, unknown>): Promise<SafeIntegration>;
  disconnect(id: string): Promise<void>;
  /** @deprecated Prefer disconnect by integration record id */
  disconnectByProvider(providerId: string): Promise<void>;
  listAtsProviders(): Promise<AtsConnectedProvider[]>;
  listAtsJobs(
    provider: string,
    query?: { page?: number; pageSize?: number; search?: string }
  ): Promise<{ jobs: AtsJob[]; page: number; pageSize: number; total: number | null }>;
  listAtsApplications(
    provider: string,
    jobId: string,
    query?: { page?: number; pageSize?: number }
  ): Promise<{
    applications: AtsApplication[];
    page: number;
    pageSize: number;
    total: number | null;
  }>;
  importAtsApplications(
    provider: string,
    body: { jobId: string; applicationIds: string[]; huntloJobId?: string | null }
  ): Promise<AtsImportResult>;
}

const mockIntegrationsApi: IntegrationsApi = {
  async listProviders() {
    await simulateMockLatency();
    return MOCK_PROVIDERS.filter((provider) => provider.id !== "future-jobs");
  },
  async listRaw() {
    await simulateMockLatency();
    return { catalog: [], integrations: [] };
  },
  async get() {
    await simulateMockLatency();
    throw new Error("Not available in mock mode");
  },
  async connect(providerId) {
    await simulateMockLatency();
    const provider = MOCK_PROVIDERS.find((item) => item.id === providerId);
    if (!provider) throw new Error("Provider not found");
    return {
      mode: "connected",
      integration: {
        id: `mock-${providerId}`,
        provider: providerId,
        category: "email",
        status: "connected",
        isDefault: false,
        displayName: provider.name,
        email: provider.connectedIdentity,
        phone: null,
        providerAccountId: null,
        config: {},
        scopes: [],
        lastTestedAt: null,
        lastSyncAt: null,
        errorCode: null,
        errorMessage: null,
        disconnectedAt: null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        connectedIdentity: provider.connectedIdentity,
      },
    };
  },
  async completeOAuthCallback(providerId) {
    return this.connect(providerId, { code: "mock" });
  },
  async test() {
    await simulateMockLatency();
    return { ok: true, message: "Mock connection OK" };
  },
  async setDefault(id) {
    await simulateMockLatency();
    throw new Error(`Mock setDefault ${id}`);
  },
  async update(id) {
    await simulateMockLatency();
    throw new Error(`Mock update ${id}`);
  },
  async disconnect() {
    await simulateMockLatency();
  },
  async disconnectByProvider() {
    await simulateMockLatency();
  },
  async listAtsProviders() {
    await simulateMockLatency();
    return [];
  },
  async listAtsJobs() {
    await simulateMockLatency();
    return { jobs: [], page: 1, pageSize: 20, total: 0 };
  },
  async listAtsApplications() {
    await simulateMockLatency();
    return { applications: [], page: 1, pageSize: 50, total: 0 };
  },
  async importAtsApplications() {
    await simulateMockLatency();
    return {
      provider: "zwayam-amplify",
      jobId: "",
      imported: 0,
      created: 0,
      updated: 0,
      missing: [],
      candidates: [],
    };
  },
};

const liveIntegrationsApi: IntegrationsApi = {
  async listRaw() {
    const result = await apiClient.get<IntegrationsListResponse>("/integrations");
    return result.data;
  },
  async listProviders() {
    const data = await this.listRaw();
    return data.catalog
      .filter((item) => item.id !== "future-jobs")
      .map(catalogToProvider);
  },
  async get(id) {
    const result = await apiClient.get<SafeIntegration>(`/integrations/${id}`);
    return result.data;
  },
  async connect(providerId, body = {}) {
    const result = await apiClient.post<ConnectResult>(
      `/integrations/${providerId}/connect`,
      body,
      { sensitive: true }
    );
    return result.data;
  },
  async completeOAuthCallback(providerId, query) {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(query)) {
      if (value != null && String(value).trim()) {
        params.set(key, String(value));
      }
    }
    const qs = params.toString();
    const result = await apiClient.get<ConnectResult>(
      `/integrations/${encodeURIComponent(providerId)}/callback${qs ? `?${qs}` : ""}`,
      { sensitive: true }
    );
    return result.data;
  },
  async test(id) {
    const result = await apiClient.post<{
      ok: boolean;
      message: string;
      integration?: SafeIntegration;
    }>(`/integrations/${id}/test`, undefined, { sensitive: true });
    return result.data;
  },
  async setDefault(id) {
    const result = await apiClient.post<SafeIntegration>(
      `/integrations/${id}/default`,
      undefined,
      { sensitive: true }
    );
    return result.data;
  },
  async update(id, body) {
    const result = await apiClient.patch<SafeIntegration>(
      `/integrations/${id}`,
      body,
      { sensitive: true }
    );
    return result.data;
  },
  async disconnect(id) {
    await apiClient.delete(`/integrations/${id}`, { sensitive: true });
  },
  async disconnectByProvider(providerId) {
    const data = await this.listRaw();
    const match = data.integrations.find(
      (row) =>
        row.provider === providerId &&
        row.status !== "disconnected" &&
        row.status !== "disabled"
    );
    if (match) await this.disconnect(match.id);
  },
  async listAtsProviders() {
    const result = await apiClient.get<{ providers: AtsConnectedProvider[] }>(
      "/integrations/ats"
    );
    return result.data.providers;
  },
  async listAtsJobs(provider, query = {}) {
    const params = new URLSearchParams();
    if (query.page) params.set("page", String(query.page));
    if (query.pageSize) params.set("pageSize", String(query.pageSize));
    if (query.search) params.set("search", query.search);
    const qs = params.toString();
    const result = await apiClient.get<{
      jobs: AtsJob[];
      page: number;
      pageSize: number;
      total: number | null;
    }>(`/integrations/ats/${encodeURIComponent(provider)}/jobs${qs ? `?${qs}` : ""}`);
    return result.data;
  },
  async listAtsApplications(provider, jobId, query = {}) {
    const params = new URLSearchParams();
    if (query.page) params.set("page", String(query.page));
    if (query.pageSize) params.set("pageSize", String(query.pageSize));
    const qs = params.toString();
    const result = await apiClient.get<{
      applications: AtsApplication[];
      page: number;
      pageSize: number;
      total: number | null;
    }>(
      `/integrations/ats/${encodeURIComponent(provider)}/jobs/${encodeURIComponent(jobId)}/applications${qs ? `?${qs}` : ""}`
    );
    return result.data;
  },
  async importAtsApplications(provider, body) {
    const result = await apiClient.post<AtsImportResult>(
      `/integrations/ats/${encodeURIComponent(provider)}/import`,
      body,
      { sensitive: true }
    );
    return result.data;
  },
};

export const integrationsApi = createDomainService({
  mock: mockIntegrationsApi,
  live: liveIntegrationsApi,
});
