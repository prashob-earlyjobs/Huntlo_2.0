import { apiClient } from "./client";
import { createDomainService, simulateMockLatency } from "./service";
import type { PaginationMeta } from "./contracts/envelopes";
import { buildQueryString } from "./types";

export type AssignedVocallabsAgent = {
  id: string;
  name: string;
  assignedAt: string | null;
  language: string;
  createdAt: string | null;
  updatedAt: string | null;
  status: string;
  avatarUrl: string | null;
};

export type VocallabsAgentDetails = {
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
};

export type VocallabsCampaign = {
  id: string;
  name: string;
  agentId: string;
  agentName: string;
  active: boolean;
  concurrency: number | null;
  pendingCount: number;
  contactCount: number;
  createdAt: string | null;
  /** Campaigns from before this organisation had its own calling account. */
  readOnly?: boolean;
};

export type CampaignContactCall = {
  status: string;
  summary: string;
  durationSeconds: number | null;
  recordingUrl: string;
  answers: Array<{ key: string; value: string }>;
  messages: Array<{ role: string; content: string; createdAt: string }>;
};

export type CampaignContact = {
  id: string;
  name: string;
  phone: string;
  email: string;
  data?: Record<string, string>;
  callStatus?: string;
  call?: CampaignContactCall | null;
};

export type VocallabsLiveAgent = {
  id: string;
  agentId: string;
  name: string;
  requiredFields: string[];
  enabledForLive: boolean;
  status: "Active" | "Inactive";
  sheetCount: number;
  createdAt: string | null;
};

export type VocallabsLiveSheet = {
  id: string;
  displayName: string;
  sheetUrl: string;
  spreadsheetId: string;
  sheetTabName: string;
  agentId: string;
  columnMapping: Array<{ field: string; column: string }>;
  active: boolean;
  lastSyncedAt: string | null;
  lastSyncError: string;
  createdAt: string | null;
};

export type VocallabsLiveSheetSync = {
  sheetId: string;
  inserted: number;
  skippedDuplicates: number;
  skippedInvalid: number;
  dialed: number;
  dialFailed: number;
  error?: string;
};

export type VocallabsLiveCall = {
  id: string;
  sheetId: string;
  agentId: string;
  name: string;
  phone: string;
  email: string;
  data: Record<string, string>;
  sheetRowIndex: number | null;
  callStatus: string;
  callOutcome: string;
  callId: string;
  queueId: string;
  prospectId: string;
  callSummary: string;
  callDurationSeconds: number | null;
  callRecordingUrl: string;
  callStartedAt: string | null;
  dialSkippedReason: string;
  createdAt: string | null;
};

export type VocallabsApi = {
  listAssignedAgents(): Promise<{ items: AssignedVocallabsAgent[] }>;
  listCampaigns(): Promise<{ items: VocallabsCampaign[] }>;
  createCampaign(input: { name: string; agentId: string }): Promise<{
    id: string;
    name: string;
    agentId: string;
  }>;
  listCampaignContacts(
    campaignId: string,
    params?: { page?: number; limit?: number; all?: boolean }
  ): Promise<{
    items: CampaignContact[];
    /** False when every number was imported from the calling dashboard. */
    launchable: boolean;
    answerColumns: string[];
    pagination: PaginationMeta;
  }>;
  uploadCampaignContacts(campaignId: string, file: File): Promise<{ items: CampaignContact[] }>;
  downloadCampaignContactSample(campaignId: string): Promise<{ blob: Blob; filename: string | null }>;
  createCampaignGroup(campaignId: string): Promise<{
    groupId: string;
    groupName: string;
    contactCount: number;
  }>;
  attachCampaignGroup(campaignId: string): Promise<void>;
  startCampaign(campaignId: string): Promise<void>;
  getAssignedAgent(id: string): Promise<VocallabsAgentDetails>;
  updateAssignedAgent(
    id: string,
    input: { welcomeMessage: string; agentPrompt: string }
  ): Promise<VocallabsAgentDetails>;
  testAssignedAgent(
    id: string,
    input: { phone: string; values: Record<string, string> }
  ): Promise<{ prospectId: string }>;
  listLiveAgents(): Promise<{ agents: VocallabsLiveAgent[] }>;
  getLiveAgentFields(agentId: string): Promise<{ requiredFields: string[] }>;
  createLiveAgent(input: {
    agentId: string;
    name: string;
    requiredFields?: string[];
  }): Promise<{ agent: VocallabsLiveAgent }>;
  updateLiveAgent(
    agentId: string,
    input: {
      name?: string;
      agentId?: string;
      requiredFields?: string[];
      enabledForLive?: boolean;
    }
  ): Promise<{ agent: VocallabsLiveAgent }>;
  setLiveAgentEnabled(
    agentId: string,
    enabledForLive: boolean
  ): Promise<{ agent: VocallabsLiveAgent }>;
  deleteLiveAgent(agentId: string): Promise<{ deleted: true; deactivatedSheets: number }>;
  listLiveSheets(): Promise<{ sheets: VocallabsLiveSheet[] }>;
  createLiveSheet(input: {
    displayName?: string;
    sheetUrl: string;
    sheetTabName: string;
    agentId: string;
    columnMapping: Array<{ field: string; column: string }>;
  }): Promise<{ sheet: VocallabsLiveSheet; sync: VocallabsLiveSheetSync }>;
  updateLiveSheet(
    sheetId: string,
    input: {
      displayName?: string;
      sheetUrl?: string;
      sheetTabName?: string;
      agentId?: string;
      columnMapping?: Array<{ field: string; column: string }>;
      active?: boolean;
    }
  ): Promise<{ sheet: VocallabsLiveSheet }>;
  deleteLiveSheet(sheetId: string): Promise<{ deleted: true; removedRows: number }>;
  syncLiveSheet(sheetId: string): Promise<{ sync: VocallabsLiveSheetSync }>;
  listLiveCalls(params?: {
    sheetId?: string;
    outcome?: string;
  }): Promise<{ calls: VocallabsLiveCall[] }>;
  retryLiveCall(rowId: string): Promise<{ call: VocallabsLiveCall; dialed: boolean }>;
};

const liveVocallabsApi: VocallabsApi = {
  async listAssignedAgents() {
    const result = await apiClient.get<{ items: AssignedVocallabsAgent[] }>("/ai-calls/agents");
    return result.data;
  },
  async listCampaigns() {
    const result = await apiClient.get<{ items: VocallabsCampaign[] }>("/ai-calls/campaigns");
    return result.data;
  },
  async createCampaign(input) {
    const result = await apiClient.post<{ id: string; name: string; agentId: string }>(
      "/ai-calls/campaigns",
      input
    );
    return result.data;
  },
  async listCampaignContacts(campaignId, params) {
    const query = params?.all
      ? { all: 1 }
      : { page: params?.page, limit: params?.limit };
    const result = await apiClient.get<{
      items: CampaignContact[];
      launchable?: boolean;
      answerColumns?: string[];
      pagination?: PaginationMeta;
    }>(
      `/ai-calls/campaigns/${encodeURIComponent(campaignId)}/contacts${buildQueryString(query)}`
    );
    const pagination = result.data.pagination ?? {
      page: params?.page ?? 1,
      limit: params?.limit ?? result.data.items.length,
      total: result.data.items.length,
      totalPages: 1,
    };
    return {
      items: result.data.items,
      launchable: result.data.launchable ?? true,
      answerColumns: result.data.answerColumns ?? [],
      pagination,
    };
  },
  async uploadCampaignContacts(campaignId, file) {
    const body = new FormData();
    body.append("file", file);
    const result = await apiClient.post<{ items: CampaignContact[] }>(
      `/ai-calls/campaigns/${encodeURIComponent(campaignId)}/contacts`,
      body
    );
    return result.data;
  },
  async downloadCampaignContactSample(campaignId) {
    return apiClient.download(
      `/ai-calls/campaigns/${encodeURIComponent(campaignId)}/contact-sample`
    );
  },
  async createCampaignGroup(campaignId) {
    const result = await apiClient.post<{
      groupId: string;
      groupName: string;
      contactCount: number;
    }>(`/ai-calls/campaigns/${encodeURIComponent(campaignId)}/launch/group`, undefined, {
      timeoutMs: 120_000,
    });
    return result.data;
  },
  async attachCampaignGroup(campaignId) {
    await apiClient.post(
      `/ai-calls/campaigns/${encodeURIComponent(campaignId)}/launch/attach`,
      undefined,
      { timeoutMs: 120_000 }
    );
  },
  async startCampaign(campaignId) {
    await apiClient.post(
      `/ai-calls/campaigns/${encodeURIComponent(campaignId)}/launch/start`,
      undefined,
      { timeoutMs: 60_000 }
    );
  },
  async getAssignedAgent(id) {
    const result = await apiClient.get<VocallabsAgentDetails>(
      `/ai-calls/agents/${encodeURIComponent(id)}`
    );
    return result.data;
  },
  async updateAssignedAgent(id, input) {
    const result = await apiClient.patch<VocallabsAgentDetails>(
      `/ai-calls/agents/${encodeURIComponent(id)}`,
      input
    );
    return result.data;
  },
  async testAssignedAgent(id, input) {
    const result = await apiClient.post<{ prospectId: string }>(
      `/ai-calls/agents/${encodeURIComponent(id)}/test`,
      input
    );
    return result.data;
  },
  async listLiveAgents() {
    const result = await apiClient.get<{ agents: VocallabsLiveAgent[] }>(
      "/ai-calls/live/agents"
    );
    return result.data;
  },
  async getLiveAgentFields(agentId) {
    const result = await apiClient.get<{ requiredFields: string[] }>(
      `/ai-calls/live/agents/${encodeURIComponent(agentId)}/fields`
    );
    return result.data;
  },
  async createLiveAgent(input) {
    const result = await apiClient.post<{ agent: VocallabsLiveAgent }>(
      "/ai-calls/live/agents",
      input
    );
    return result.data;
  },
  async updateLiveAgent(agentId, input) {
    const result = await apiClient.patch<{ agent: VocallabsLiveAgent }>(
      `/ai-calls/live/agents/${encodeURIComponent(agentId)}`,
      input
    );
    return result.data;
  },
  async setLiveAgentEnabled(agentId, enabledForLive) {
    const result = await apiClient.patch<{ agent: VocallabsLiveAgent }>(
      `/ai-calls/live/agents/${encodeURIComponent(agentId)}`,
      { enabledForLive }
    );
    return result.data;
  },
  async deleteLiveAgent(agentId) {
    const result = await apiClient.delete<{ deleted: true; deactivatedSheets: number }>(
      `/ai-calls/live/agents/${encodeURIComponent(agentId)}`
    );
    return result.data;
  },
  async listLiveSheets() {
    const result = await apiClient.get<{ sheets: VocallabsLiveSheet[] }>(
      "/ai-calls/live/sheets"
    );
    return result.data;
  },
  async createLiveSheet(input) {
    const result = await apiClient.post<{
      sheet: VocallabsLiveSheet;
      sync: VocallabsLiveSheetSync;
    }>("/ai-calls/live/sheets", input, { timeoutMs: 120_000 });
    return result.data;
  },
  async updateLiveSheet(sheetId, input) {
    const result = await apiClient.patch<{ sheet: VocallabsLiveSheet }>(
      `/ai-calls/live/sheets/${encodeURIComponent(sheetId)}`,
      input
    );
    return result.data;
  },
  async deleteLiveSheet(sheetId) {
    const result = await apiClient.delete<{ deleted: true; removedRows: number }>(
      `/ai-calls/live/sheets/${encodeURIComponent(sheetId)}`
    );
    return result.data;
  },
  async syncLiveSheet(sheetId) {
    const result = await apiClient.post<{ sync: VocallabsLiveSheetSync }>(
      `/ai-calls/live/sheets/${encodeURIComponent(sheetId)}/sync`,
      undefined,
      { timeoutMs: 120_000 }
    );
    return result.data;
  },
  async listLiveCalls(params) {
    const result = await apiClient.get<{ calls: VocallabsLiveCall[] }>(
      `/ai-calls/live/calls${buildQueryString({
        sheetId: params?.sheetId,
        outcome: params?.outcome,
      })}`
    );
    return result.data;
  },
  async retryLiveCall(rowId) {
    const result = await apiClient.post<{ row: VocallabsLiveCall; dialed: boolean }>(
      `/ai-calls/live/calls/${encodeURIComponent(rowId)}/retry`,
      undefined,
      { timeoutMs: 60_000 }
    );
    return { call: result.data.row, dialed: result.data.dialed };
  },
};

let mockLiveAgents: VocallabsLiveAgent[] = [];
let mockLiveSheets: VocallabsLiveSheet[] = [];

const mockVocallabsApi: VocallabsApi = {
  async listAssignedAgents() {
    await simulateMockLatency();
    return { items: [] };
  },
  async listCampaigns() {
    await simulateMockLatency();
    return { items: [] };
  },
  async createCampaign(input) {
    await simulateMockLatency();
    return { id: "campaign-test", name: input.name, agentId: input.agentId };
  },
  async listCampaignContacts(_campaignId, params) {
    await simulateMockLatency();
    return {
      items: [],
      launchable: false,
      answerColumns: [],
      pagination: {
        page: params?.page ?? 1,
        limit: params?.limit ?? 25,
        total: 0,
        totalPages: 1,
      },
    };
  },
  async uploadCampaignContacts() {
    await simulateMockLatency();
    return { items: [] };
  },
  async downloadCampaignContactSample() {
    await simulateMockLatency();
    return { blob: new Blob(["name,phone\n"]), filename: "campaign-contacts.csv" };
  },
  async createCampaignGroup() {
    await simulateMockLatency();
    return { groupId: "group-test", groupName: "sample10000", contactCount: 0 };
  },
  async attachCampaignGroup() {
    await simulateMockLatency();
  },
  async startCampaign() {
    await simulateMockLatency();
  },
  async updateAssignedAgent(id, input) {
    await simulateMockLatency();
    return {
      id,
      name: "",
      contactId: "",
      welcomeMessage: input.welcomeMessage,
      agentPrompt: input.agentPrompt,
      analyticsPrompt: "",
      language: "",
      callTokenId: "",
      voiceId: "",
      record: {},
    };
  },
  async getAssignedAgent(id) {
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
  async testAssignedAgent(id) {
    await simulateMockLatency();
    return { prospectId: "prospect-test" };
  },
  async listLiveAgents() {
    await simulateMockLatency();
    return { agents: [...mockLiveAgents] };
  },
  async getLiveAgentFields(agentId) {
    await simulateMockLatency();
    const agent = mockLiveAgents.find((item) => item.agentId === agentId);
    return { requiredFields: agent?.requiredFields ?? ["name", "phone"] };
  },
  async createLiveAgent(input) {
    await simulateMockLatency();
    if (mockLiveAgents.some((agent) => agent.agentId === input.agentId)) {
      throw new Error("This agent id is already added for live calls.");
    }
    const agent: VocallabsLiveAgent = {
      id: `mock-${input.agentId}`,
      agentId: input.agentId,
      name: input.name,
      requiredFields: input.requiredFields ?? ["name", "phone"],
      enabledForLive: true,
      status: "Active",
      sheetCount: 0,
      createdAt: new Date().toISOString(),
    };
    mockLiveAgents = [agent, ...mockLiveAgents];
    return { agent };
  },
  async updateLiveAgent(agentId, input) {
    await simulateMockLatency();
    const index = mockLiveAgents.findIndex((agent) => agent.agentId === agentId);
    if (index < 0) throw new Error("Live agent not found");
    const current = mockLiveAgents[index]!;
    const nextAgentId = input.agentId?.trim() || current.agentId;
    if (
      nextAgentId !== current.agentId &&
      mockLiveAgents.some((agent) => agent.agentId === nextAgentId)
    ) {
      throw new Error("This agent id is already added for live calls.");
    }
    const agent: VocallabsLiveAgent = {
      ...current,
      agentId: nextAgentId,
      name: input.name ?? current.name,
      requiredFields: input.requiredFields ?? current.requiredFields,
      enabledForLive:
        typeof input.enabledForLive === "boolean"
          ? input.enabledForLive
          : current.enabledForLive,
    };
    mockLiveAgents = mockLiveAgents.map((item, i) => (i === index ? agent : item));
    return { agent };
  },
  async setLiveAgentEnabled(agentId, enabledForLive) {
    return mockVocallabsApi.updateLiveAgent(agentId, { enabledForLive });
  },
  async deleteLiveAgent(agentId) {
    await simulateMockLatency();
    const before = mockLiveAgents.length;
    mockLiveAgents = mockLiveAgents.filter((agent) => agent.agentId !== agentId);
    if (mockLiveAgents.length === before) throw new Error("Live agent not found");
    const deactivatedSheets = mockLiveSheets.filter(
      (sheet) => sheet.agentId === agentId && sheet.active
    ).length;
    mockLiveSheets = mockLiveSheets.map((sheet) =>
      sheet.agentId === agentId ? { ...sheet, active: false } : sheet
    );
    return { deleted: true as const, deactivatedSheets };
  },
  async listLiveSheets() {
    await simulateMockLatency();
    return { sheets: [...mockLiveSheets] };
  },
  async createLiveSheet(input) {
    await simulateMockLatency();
    const agent = mockLiveAgents.find((item) => item.agentId === input.agentId);
    if (!agent) throw new Error("Add this agent for live calls first.");
    if (!agent.enabledForLive || agent.status !== "Active") {
      throw new Error("Turn this agent on for live calls first.");
    }
    const sheet: VocallabsLiveSheet = {
      id: `mock-sheet-${Date.now()}`,
      displayName: input.displayName?.trim() || "",
      sheetUrl: input.sheetUrl,
      spreadsheetId: "mock-spreadsheet",
      sheetTabName: input.sheetTabName,
      agentId: input.agentId,
      columnMapping: input.columnMapping,
      active: true,
      lastSyncedAt: new Date().toISOString(),
      lastSyncError: "",
      createdAt: new Date().toISOString(),
    };
    mockLiveSheets = [sheet, ...mockLiveSheets];
    mockLiveAgents = mockLiveAgents.map((item) =>
      item.agentId === input.agentId
        ? { ...item, sheetCount: item.sheetCount + 1 }
        : item
    );
    return {
      sheet,
      sync: {
        sheetId: sheet.id,
        inserted: 0,
        skippedDuplicates: 0,
        skippedInvalid: 0,
        dialed: 0,
        dialFailed: 0,
      },
    };
  },
  async updateLiveSheet(sheetId, input) {
    await simulateMockLatency();
    const index = mockLiveSheets.findIndex((sheet) => sheet.id === sheetId);
    if (index < 0) throw new Error("Live sheet not found");
    const current = mockLiveSheets[index]!;
    const sheet: VocallabsLiveSheet = {
      ...current,
      displayName: input.displayName ?? current.displayName,
      sheetUrl: input.sheetUrl ?? current.sheetUrl,
      sheetTabName: input.sheetTabName ?? current.sheetTabName,
      agentId: input.agentId ?? current.agentId,
      columnMapping: input.columnMapping ?? current.columnMapping,
      active: typeof input.active === "boolean" ? input.active : current.active,
    };
    mockLiveSheets = mockLiveSheets.map((item, i) => (i === index ? sheet : item));
    return { sheet };
  },
  async deleteLiveSheet(sheetId) {
    await simulateMockLatency();
    const sheet = mockLiveSheets.find((item) => item.id === sheetId);
    if (!sheet) throw new Error("Live sheet not found");
    mockLiveSheets = mockLiveSheets.filter((item) => item.id !== sheetId);
    if (sheet.active) {
      mockLiveAgents = mockLiveAgents.map((item) =>
        item.agentId === sheet.agentId
          ? { ...item, sheetCount: Math.max(0, item.sheetCount - 1) }
          : item
      );
    }
    return { deleted: true as const, removedRows: 0 };
  },
  async syncLiveSheet(sheetId) {
    await simulateMockLatency();
    const index = mockLiveSheets.findIndex((sheet) => sheet.id === sheetId);
    if (index < 0) throw new Error("Live sheet not found");
    const sheet = {
      ...mockLiveSheets[index]!,
      lastSyncedAt: new Date().toISOString(),
      lastSyncError: "",
    };
    mockLiveSheets = mockLiveSheets.map((item, i) => (i === index ? sheet : item));
    return {
      sync: {
        sheetId,
        inserted: 0,
        skippedDuplicates: 0,
        skippedInvalid: 0,
        dialed: 0,
        dialFailed: 0,
      },
    };
  },
  async listLiveCalls() {
    await simulateMockLatency();
    return { calls: [] };
  },
  async retryLiveCall(rowId) {
    await simulateMockLatency();
    return {
      call: {
        id: rowId,
        sheetId: "",
        agentId: "",
        name: "",
        phone: "",
        email: "",
        data: {},
        sheetRowIndex: null,
        callStatus: "call initiated",
        callOutcome: "",
        callId: "",
        queueId: "",
        prospectId: "",
        callSummary: "",
        callDurationSeconds: null,
        callRecordingUrl: "",
        callStartedAt: new Date().toISOString(),
        dialSkippedReason: "",
        callAnswers: [],
        callMessages: [],
        createdAt: new Date().toISOString(),
      },
      dialed: true,
    };
  },
};

export const vocallabsApi = createDomainService({
  live: liveVocallabsApi,
  mock: mockVocallabsApi,
});
