"use client";

import { ChevronDown, FileSpreadsheet, MoreVertical, Pencil, PhoneCall, Plus, Radio, RotateCw, Search, Trash2, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  getApiErrorMessage,
  vocallabsApi,
  type AssignedVocallabsAgent,
  type VocallabsLiveAgent,
  type VocallabsLiveCall,
  type VocallabsLiveSheet,
} from "@/lib/api";
import { useRealtimeRefresh } from "@/hooks/use-realtime-refresh";
import { cn } from "@/lib/utils";

const LIVE_CALL_COLUMNS = [
  "Name",
  "Phone",
  "Sheet",
  "Agent",
  "Status",
  "Outcome",
  "Duration",
  "Started",
  "",
] as const;

function canRetryLiveCall(status: string): boolean {
  return status.trim().toLowerCase() === "failed";
}

function LiveCallsTableSkeleton({ rows = 8 }: { rows?: number }) {
  return (
    <section
      aria-busy
      aria-label="Loading live calls"
      className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-border bg-card"
    >
      <div className="scrollbar-hairline min-h-0 flex-1 overflow-auto overscroll-contain">
        <table className="w-full min-w-max border-collapse text-sm">
          <thead className="sticky top-0 z-10">
            <tr className="border-b border-border bg-muted text-left">
              {LIVE_CALL_COLUMNS.map((label) => (
                <th
                  key={label}
                  className="bg-muted px-4 py-2.5 font-medium text-muted-foreground"
                >
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: rows }).map((_, index) => (
              <tr
                key={index}
                className="border-b border-border last:border-b-0"
              >
                <td className="px-4 py-3">
                  <Skeleton className="h-4 w-28" />
                </td>
                <td className="px-4 py-3">
                  <Skeleton className="h-4 w-32" />
                </td>
                <td className="px-4 py-3">
                  <Skeleton className="h-4 w-24" />
                </td>
                <td className="px-4 py-3">
                  <Skeleton className="h-4 w-24" />
                </td>
                <td className="px-4 py-3">
                  <Skeleton className="h-5 w-16 rounded-full" />
                </td>
                <td className="px-4 py-3">
                  <Skeleton className="h-5 w-20 rounded-full" />
                </td>
                <td className="px-4 py-3">
                  <Skeleton className="h-4 w-12" />
                </td>
                <td className="px-4 py-3">
                  <Skeleton className="h-4 w-28" />
                </td>
                <td className="px-4 py-3">
                  <Skeleton className="h-7 w-16" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

type LiveCallOutcome =
  | "Interested"
  | "Not interested"
  | "Callback requested"
  | "Qualified"
  | "Disqualified"
  | "No response"
  | "—";

type LiveCallRow = {
  id: string;
  name: string;
  phone: string;
  sheetId: string;
  sheet: string;
  agentId: string;
  agent: string;
  status: string;
  outcome: string;
  duration: string;
  startedAt: string;
};

type LiveAgent = {
  /** Calling provider / live agent id used by the API. */
  id: string;
  name: string;
  status: "Active" | "Inactive";
  enabledForLive: boolean;
  sheetCount: number;
  /** Built-in MapFieldId values and/or custom field labels. */
  requiredFields: string[];
};

function toUiAgent(agent: VocallabsLiveAgent): LiveAgent {
  return {
    id: agent.agentId,
    name: agent.name,
    status: agent.status,
    enabledForLive: agent.enabledForLive,
    sheetCount: agent.sheetCount,
    requiredFields: agent.requiredFields,
  };
}

type PageTab = "calls" | "sheets" | "agents";

function sheetTitle(sheet: VocallabsLiveSheet): string {
  return sheet.displayName.trim() || sheet.sheetTabName || "Untitled sheet";
}

function formatSyncTime(value: string | null): string {
  if (!value) return "Never synced";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Never synced";
  return date.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });
}

type MapFieldId = "name" | "phone" | "email" | "city" | "jobTitle" | "notes";

type MapField = {
  id: MapFieldId;
  label: string;
  required?: boolean;
};

/** Mock worksheet tabs — replace with fetched G-Sheet tabs later. */
const MOCK_SHEET_TABS = [
  "Sheet1",
  "Leads",
  "Outbound",
  "Callbacks",
  "Freshers",
] as const;

const MAP_FIELDS: MapField[] = [
  { id: "name", label: "Name", required: true },
  { id: "phone", label: "Phone", required: true },
  { id: "email", label: "Email" },
  { id: "city", label: "City" },
  { id: "jobTitle", label: "Job title" },
  { id: "notes", label: "Notes" },
];

const DEFAULT_COLUMN_SUGGESTIONS: Record<string, string> = {
  name: "Full Name",
  phone: "Phone Number",
  email: "Email",
  city: "City",
  jobTitle: "Job Title",
  notes: "Notes",
};

const DEFAULT_REQUIRED_FIELDS = ["name", "phone"] as const;
const LOCKED_REQUIRED_FIELDS = new Set(["name", "phone"]);

function fieldLabel(fieldId: string): string {
  const builtIn = MAP_FIELDS.find((field) => field.id === fieldId)?.label;
  if (builtIn) return builtIn;
  return fieldId
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function suggestedColumn(fieldId: string): string {
  return DEFAULT_COLUMN_SUGGESTIONS[fieldId] ?? fieldLabel(fieldId);
}

function emptyMappingForFields(fieldIds: string[]): Record<string, string> {
  const mapping: Record<string, string> = {};
  for (const fieldId of fieldIds) {
    mapping[fieldId] = "";
  }
  return mapping;
}

function orderRequiredFieldIds(fieldIds: string[]): string[] {
  const unique = [...new Set(fieldIds.filter(Boolean))];
  const locked = [...DEFAULT_REQUIRED_FIELDS].filter((id) => unique.includes(id));
  const rest = unique.filter((id) => !LOCKED_REQUIRED_FIELDS.has(id));
  const withLocked = [
    ...locked,
    ...[...DEFAULT_REQUIRED_FIELDS].filter((id) => !unique.includes(id)),
    ...rest,
  ];
  return [...new Set(withLocked)];
}

function toFieldKey(label: string): string {
  return label
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

function formatDuration(seconds: number | null): string {
  if (seconds == null || !Number.isFinite(seconds) || seconds < 0) return "—";
  const total = Math.round(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function formatStartedAt(value: string | null): string {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });
}

function displayCallStatus(status: string, dialSkippedReason: string): string {
  const normalized = status.trim().toLowerCase();
  if (!normalized) {
    return dialSkippedReason ? "Skipped" : "Queued";
  }
  if (normalized === "call initiated") return "In progress";
  if (normalized === "completed" || normalized === "done") return "Completed";
  if (normalized === "failed") return "Failed";
  if (normalized === "duplicate") return "Duplicate";
  if (normalized === "skipped") return "Skipped";
  if (normalized === "no answer" || normalized === "no-answer") return "No answer";
  if (normalized === "busy") return "Busy";
  if (normalized === "ringing") return "Ringing";
  return status;
}

function displayCallOutcome(outcome: string): string {
  const value = outcome.trim();
  return value || "—";
}

function statusTone(status: string): string {
  const normalized = status.toLowerCase();
  if (normalized === "completed") return "bg-success/10 text-success";
  if (
    normalized === "failed" ||
    normalized === "busy" ||
    normalized === "no answer" ||
    normalized === "skipped"
  ) {
    return "bg-destructive/10 text-destructive";
  }
  if (normalized === "duplicate") {
    return "bg-muted text-muted-foreground";
  }
  if (
    normalized === "ringing" ||
    normalized === "in progress" ||
    normalized === "queued" ||
    normalized === "call initiated"
  ) {
    return "bg-primary/10 text-primary";
  }
  return "bg-muted text-muted-foreground";
}

function outcomeTone(outcome: string): string {
  const normalized = outcome.toLowerCase();
  if (normalized === "interested" || normalized === "qualified") {
    return "bg-success/10 text-success";
  }
  if (normalized === "not interested" || normalized === "disqualified") {
    return "bg-destructive/10 text-destructive";
  }
  if (normalized === "callback requested") return "bg-primary/10 text-primary";
  if (normalized === "no response" || normalized === "—" || !normalized) {
    return "bg-muted text-muted-foreground";
  }
  return "bg-muted/60 text-muted-foreground";
}

function toUiCallRow(
  call: VocallabsLiveCall,
  sheetsById: Map<string, VocallabsLiveSheet>,
  agentsById: Map<string, LiveAgent>
): LiveCallRow {
  const sheet = sheetsById.get(call.sheetId);
  const agent = agentsById.get(call.agentId);
  return {
    id: call.id,
    name: call.name || "—",
    phone: call.phone,
    sheetId: call.sheetId,
    sheet: sheet ? sheetTitle(sheet) : "Deleted sheet",
    agentId: call.agentId,
    agent: agent?.name ?? call.agentId,
    status: displayCallStatus(call.callStatus, call.dialSkippedReason),
    outcome: displayCallOutcome(call.callOutcome),
    duration: formatDuration(call.callDurationSeconds),
    startedAt: formatStartedAt(call.callStartedAt ?? call.createdAt),
  };
}

function isGoogleSheetUrl(value: string): boolean {
  try {
    const url = new URL(value.trim());
    if (!["http:", "https:"].includes(url.protocol)) return false;
    return (
      url.hostname === "docs.google.com" &&
      url.pathname.includes("/spreadsheets/")
    );
  } catch {
    return false;
  }
}

export function LiveAiCallPage() {
  const [tab, setTab] = useState<PageTab>("calls");
  const [rows, setRows] = useState<LiveCallRow[]>([]);
  const [callsLoading, setCallsLoading] = useState(true);
  const [callsError, setCallsError] = useState<string | null>(null);
  const [agents, setAgents] = useState<LiveAgent[]>([]);
  const [agentsLoading, setAgentsLoading] = useState(true);
  const [agentsError, setAgentsError] = useState<string | null>(null);
  const [accountAgents, setAccountAgents] = useState<AssignedVocallabsAgent[]>([]);
  const [accountAgentsLoading, setAccountAgentsLoading] = useState(true);
  const [accountAgentsError, setAccountAgentsError] = useState<string | null>(null);
  const accountAgentsRequest = useRef(0);
  const [sheets, setSheets] = useState<VocallabsLiveSheet[]>([]);
  const [sheetsLoading, setSheetsLoading] = useState(true);
  const [sheetsError, setSheetsError] = useState<string | null>(null);
  const [syncingSheetId, setSyncingSheetId] = useState<string | null>(null);
  const [sheetSyncNote, setSheetSyncNote] = useState<string | null>(null);
  const [retryingRowId, setRetryingRowId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [agentQuery, setAgentQuery] = useState("");
  const [sheetQuery, setSheetQuery] = useState("");
  const [outcomeFilter, setOutcomeFilter] = useState<"all" | LiveCallOutcome>("all");
  const [agentFilter, setAgentFilter] = useState<"all" | string>("all");

  const [open, setOpen] = useState(false);
  /** When set, the G-Sheet dialog is editing this existing sheet id. */
  const [editingSheetId, setEditingSheetId] = useState<string | null>(null);
  const [sheetUrl, setSheetUrl] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [sheetTabName, setSheetTabName] = useState("");
  const [createAgentId, setCreateAgentId] = useState("");
  const [createAgentQuery, setCreateAgentQuery] = useState("");
  const [agentMenuOpen, setAgentMenuOpen] = useState(false);
  const [agentFields, setAgentFields] = useState<{
    agentId: string;
    fields: string[];
    error: string | null;
  } | null>(null);
  const [agentFieldsAttempt, setAgentFieldsAttempt] = useState(0);
  const isEditingSheet = Boolean(editingSheetId);
  const [agentPendingDelete, setAgentPendingDelete] = useState<LiveAgent | null>(null);
  const [deletingAgent, setDeletingAgent] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [sheetPendingDelete, setSheetPendingDelete] = useState<VocallabsLiveSheet | null>(null);
  const [deletingSheet, setDeletingSheet] = useState(false);
  const [deleteSheetError, setDeleteSheetError] = useState<string | null>(null);
  const [columnMapping, setColumnMapping] = useState<Record<string, string>>(() =>
    emptyMappingForFields([...DEFAULT_REQUIRED_FIELDS])
  );
  const [touched, setTouched] = useState(false);
  const [saving, setSaving] = useState(false);
  const [sheetSaveError, setSheetSaveError] = useState<string | null>(null);

  const [addAgentOpen, setAddAgentOpen] = useState(false);
  /** When set, the agent dialog is editing this existing agent id. */
  const [editingAgentOriginalId, setEditingAgentOriginalId] = useState<string | null>(null);
  const [newAgentName, setNewAgentName] = useState("");
  const [newAgentId, setNewAgentId] = useState("");
  const [newAgentRequiredFields, setNewAgentRequiredFields] =
    useState<string[]>([...DEFAULT_REQUIRED_FIELDS]);
  const [customRequiredFields, setCustomRequiredFields] = useState<
    Array<{ id: string; label: string }>
  >([]);
  const [newCustomFieldLabel, setNewCustomFieldLabel] = useState("");
  const [customFieldError, setCustomFieldError] = useState<string | null>(null);
  const [addAgentTouched, setAddAgentTouched] = useState(false);
  const [addAgentSaving, setAddAgentSaving] = useState(false);
  const isEditingAgent = Boolean(editingAgentOriginalId);

  useEffect(() => {
    let cancelled = false;
    setAgentsLoading(true);
    setAgentsError(null);
    setSheetsLoading(true);
    setSheetsError(null);
    setCallsLoading(true);
    setCallsError(null);

    Promise.all([
      vocallabsApi.listLiveAgents(),
      vocallabsApi.listLiveSheets(),
      vocallabsApi.listLiveCalls(),
    ])
      .then(([agentsResult, sheetsResult, callsResult]) => {
        if (cancelled) return;
        const nextAgents = agentsResult.agents.map(toUiAgent);
        const nextSheets = sheetsResult.sheets;
        const sheetsById = new Map(nextSheets.map((sheet) => [sheet.id, sheet]));
        const agentsById = new Map(nextAgents.map((agent) => [agent.id, agent]));
        setAgents(nextAgents);
        setSheets(nextSheets);
        setRows(
          callsResult.calls.map((call) => toUiCallRow(call, sheetsById, agentsById))
        );
      })
      .catch((err) => {
        if (cancelled) return;
        setAgents([]);
        setSheets([]);
        setRows([]);
        const message = getApiErrorMessage(err, "Could not load live calling data.");
        setAgentsError(message);
        setSheetsError(message);
        setCallsError(message);
      })
      .finally(() => {
        if (cancelled) return;
        setAgentsLoading(false);
        setSheetsLoading(false);
        setCallsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  function loadAccountAgents() {
    const request = ++accountAgentsRequest.current;
    vocallabsApi
      .listAssignedAgents()
      .then((page) => {
        if (request !== accountAgentsRequest.current) return;
        setAccountAgents(page.items);
        setAccountAgentsError(null);
      })
      .catch((err) => {
        if (request !== accountAgentsRequest.current) return;
        setAccountAgentsError(getApiErrorMessage(err, "Could not load agents."));
      })
      .finally(() => {
        if (request === accountAgentsRequest.current) setAccountAgentsLoading(false);
      });
  }

  useEffect(() => {
    loadAccountAgents();
  }, []);

  async function refreshLiveCalls(
    nextSheets: VocallabsLiveSheet[] = sheets,
    nextAgents: LiveAgent[] = agents
  ) {
    const sheetsById = new Map(nextSheets.map((sheet) => [sheet.id, sheet]));
    const agentsById = new Map(nextAgents.map((agent) => [agent.id, agent]));
    const callsResult = await vocallabsApi.listLiveCalls();
    setRows(callsResult.calls.map((call) => toUiCallRow(call, sheetsById, agentsById)));
  }

  useRealtimeRefresh(
    "ai-call.updated",
    () => {
      void refreshLiveCalls().catch(() => undefined);
    },
    { debounceMs: 400 }
  );

  async function retryLiveCall(row: LiveCallRow) {
    if (!canRetryLiveCall(row.status) || retryingRowId) return;
    setRetryingRowId(row.id);
    setCallsError(null);
    try {
      const result = await vocallabsApi.retryLiveCall(row.id);
      const sheetsById = new Map(sheets.map((sheet) => [sheet.id, sheet]));
      const agentsById = new Map(agents.map((agent) => [agent.id, agent]));
      const next = toUiCallRow(result.call, sheetsById, agentsById);
      setRows((current) => current.map((item) => (item.id === row.id ? next : item)));
    } catch (err) {
      setCallsError(getApiErrorMessage(err, "Could not retry this call."));
      try {
        await refreshLiveCalls();
      } catch {
        // Keep the retry error visible even if refresh fails.
      }
    } finally {
      setRetryingRowId(null);
    }
  }

  const availableAgents = useMemo<LiveAgent[]>(() => {
    const liveById = new Map(agents.map((agent) => [agent.id, agent]));
    return accountAgents.map((item) => {
      const name = item.name.trim() || item.id;
      const live = liveById.get(item.id);
      if (live) return { ...live, name };
      return {
        id: item.id,
        name,
        status: "Active",
        enabledForLive: true,
        sheetCount: 0,
        requiredFields: [...DEFAULT_REQUIRED_FIELDS],
      };
    });
  }, [accountAgents, agents]);

  const liveAgents = useMemo(
    () =>
      (availableAgents.length === 0 && accountAgentsError ? agents : availableAgents).filter(
        (agent) => agent.enabledForLive && agent.status === "Active"
      ),
    [availableAgents, accountAgentsError, agents]
  );

  const filterAgents = useMemo(() => {
    const known = new Set(availableAgents.map((agent) => agent.id));
    return [...availableAgents, ...agents.filter((agent) => !known.has(agent.id))];
  }, [availableAgents, agents]);

  const urlError =
    touched && !sheetUrl.trim()
      ? "Paste a Google Sheet link."
      : touched && sheetUrl.trim() && !isGoogleSheetUrl(sheetUrl)
        ? "Enter a valid Google Sheets URL."
        : null;
  const sheetTabError = touched && !sheetTabName.trim() ? "Choose a sheet tab name." : null;
  const agentError = touched && !createAgentId ? "Choose an agent." : null;
  const selectedCreateAgent = filterAgents.find((agent) => agent.id === createAgentId);

  useEffect(() => {
    if (!open || !createAgentId) return;
    let cancelled = false;
    vocallabsApi
      .getLiveAgentFields(createAgentId)
      .then((result) => {
        if (cancelled) return;
        setAgentFields({ agentId: createAgentId, fields: result.requiredFields, error: null });
      })
      .catch((err) => {
        if (cancelled) return;
        setAgentFields({
          agentId: createAgentId,
          fields: [],
          error: getApiErrorMessage(err, "Could not load this agent's required fields."),
        });
      });
    return () => {
      cancelled = true;
    };
  }, [open, createAgentId, agentFieldsAttempt]);

  const currentAgentFields = agentFields?.agentId === createAgentId ? agentFields : null;
  const agentFieldsLoading = Boolean(createAgentId) && !currentAgentFields;
  const agentFieldsError = currentAgentFields?.error ?? null;
  const agentFieldsReady = Boolean(currentAgentFields) && !agentFieldsError;

  const sheetMapFields = useMemo(() => {
    const fieldIds = orderRequiredFieldIds(
      currentAgentFields?.fields.length ? currentAgentFields.fields : [...DEFAULT_REQUIRED_FIELDS]
    );
    return fieldIds.map((id) => ({
      id,
      label: fieldLabel(id),
      required: true as const,
    }));
  }, [currentAgentFields]);
  const mappingError = useMemo(() => {
    if (!touched || !createAgentId || !agentFieldsReady) return null;
    const missing = sheetMapFields.filter((field) => !columnMapping[field.id]?.trim());
    if (missing.length === 0) return null;
    if (missing.length === 1) {
      return `Map ${missing[0]!.label} to a sheet column.`;
    }
    return "Map every required field to a sheet column.";
  }, [touched, createAgentId, agentFieldsReady, sheetMapFields, columnMapping]);

  const outcomeCounts = useMemo(() => {
    const counts: Record<string, number> = {
      all: rows.length,
      Interested: 0,
      Qualified: 0,
      "Callback requested": 0,
      "Not interested": 0,
      Disqualified: 0,
      "No response": 0,
      "—": 0,
    };
    for (const row of rows) {
      const key = row.outcome || "—";
      counts[key] = (counts[key] ?? 0) + 1;
    }
    return counts;
  }, [rows]);

  const filteredCalls = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((row) => {
      if (outcomeFilter !== "all" && row.outcome !== outcomeFilter) return false;
      if (agentFilter !== "all" && row.agentId !== agentFilter) return false;
      if (!q) return true;
      return (
        row.name.toLowerCase().includes(q) ||
        row.phone.toLowerCase().includes(q) ||
        row.sheet.toLowerCase().includes(q) ||
        row.agent.toLowerCase().includes(q) ||
        row.status.toLowerCase().includes(q) ||
        row.outcome.toLowerCase().includes(q)
      );
    });
  }, [rows, query, outcomeFilter, agentFilter]);

  const filteredAgents = useMemo(() => {
    const q = agentQuery.trim().toLowerCase();
    if (!q) return agents;
    return agents.filter(
      (agent) =>
        agent.name.toLowerCase().includes(q) ||
        agent.id.toLowerCase().includes(q) ||
        agent.status.toLowerCase().includes(q)
    );
  }, [agents, agentQuery]);

  const filteredSheets = useMemo(() => {
    const q = sheetQuery.trim().toLowerCase();
    if (!q) return sheets;
    return sheets.filter((sheet) => {
      const agentName = agents.find((agent) => agent.id === sheet.agentId)?.name ?? "";
      return (
        sheetTitle(sheet).toLowerCase().includes(q) ||
        sheet.sheetTabName.toLowerCase().includes(q) ||
        sheet.agentId.toLowerCase().includes(q) ||
        agentName.toLowerCase().includes(q)
      );
    });
  }, [sheets, sheetQuery, agents]);

  const createAgentSearch = createAgentQuery.trim().toLowerCase();
  const visibleCreateAgents = createAgentSearch
    ? liveAgents.filter((agent) => agent.name.toLowerCase().includes(createAgentSearch))
    : liveAgents;

  function resetForm() {
    setEditingSheetId(null);
    setSheetUrl("");
    setDisplayName("");
    setSheetTabName("");
    setCreateAgentId("");
    setAgentFields(null);
    setCreateAgentQuery("");
    setAgentMenuOpen(false);
    setColumnMapping(emptyMappingForFields([...DEFAULT_REQUIRED_FIELDS]));
    setTouched(false);
    setSaving(false);
    setSheetSaveError(null);
  }

  function handleOpenChange(next: boolean) {
    if (saving) return;
    setOpen(next);
    if (!next) resetForm();
  }

  function openAddSheet() {
    resetForm();
    setOpen(true);
  }

  function openEditSheet(sheet: VocallabsLiveSheet) {
    const agent = agents.find((item) => item.id === sheet.agentId);
    const fieldIds = orderRequiredFieldIds(
      agent?.requiredFields?.length ? agent.requiredFields : [...DEFAULT_REQUIRED_FIELDS]
    );
    const mapping = emptyMappingForFields(fieldIds);
    for (const row of sheet.columnMapping) {
      if (row.field) mapping[row.field] = row.column;
    }
    setEditingSheetId(sheet.id);
    setDisplayName(sheet.displayName);
    setSheetUrl(sheet.sheetUrl);
    setSheetTabName(sheet.sheetTabName);
    setCreateAgentId(sheet.agentId);
    setAgentFields(null);
    setCreateAgentQuery("");
    setAgentMenuOpen(false);
    setColumnMapping(mapping);
    setTouched(false);
    setSaving(false);
    setSheetSaveError(null);
    setOpen(true);
  }

  function selectCreateAgent(agent: LiveAgent) {
    setCreateAgentId(agent.id);
    setAgentMenuOpen(false);
  }

  function setMappedColumn(fieldId: string, column: string) {
    setColumnMapping((previous) => ({ ...previous, [fieldId]: column }));
  }

  async function submit() {
    setTouched(true);
    setSheetSaveError(null);
    const mappingIncomplete = sheetMapFields.some(
      (field) => !columnMapping[field.id]?.trim()
    );
    if (
      !sheetUrl.trim() ||
      !isGoogleSheetUrl(sheetUrl) ||
      !sheetTabName.trim() ||
      !createAgentId ||
      !agentFieldsReady ||
      mappingIncomplete
    ) {
      return;
    }

    setSaving(true);
    const payload = {
      displayName: displayName.trim() || undefined,
      sheetUrl: sheetUrl.trim(),
      sheetTabName: sheetTabName.trim(),
      agentId: createAgentId,
      columnMapping: sheetMapFields.map((field) => ({
        field: field.id,
        column: columnMapping[field.id]!.trim(),
      })),
    };
    const mappedAgent = selectedCreateAgent
      ? { ...selectedCreateAgent, requiredFields: sheetMapFields.map((field) => field.id) }
      : null;
    const baseAgents = !mappedAgent
      ? agents
      : agents.some((agent) => agent.id === mappedAgent.id)
        ? agents.map((agent) =>
            agent.id === mappedAgent.id
              ? { ...agent, requiredFields: mappedAgent.requiredFields }
              : agent
          )
        : [mappedAgent, ...agents];
    try {
      if (editingSheetId) {
        const result = await vocallabsApi.updateLiveSheet(editingSheetId, payload);
        const nextSheets = sheets.map((sheet) =>
          sheet.id === editingSheetId ? result.sheet : sheet
        );
        const nextAgents = baseAgents.map((agent) => ({
          ...agent,
          sheetCount: nextSheets.filter((sheet) => sheet.active && sheet.agentId === agent.id)
            .length,
        }));
        setSheets(nextSheets);
        setAgents(nextAgents);
        try {
          await refreshLiveCalls(nextSheets, nextAgents);
        } catch {
          // Keep the edit even if call refresh fails.
        }
      } else {
        const result = await vocallabsApi.createLiveSheet(payload);
        const nextSheets = [
          result.sheet,
          ...sheets.filter((sheet) => sheet.id !== result.sheet.id),
        ];
        const nextAgents = baseAgents.map((agent) =>
          agent.id === result.sheet.agentId
            ? { ...agent, sheetCount: agent.sheetCount + 1 }
            : agent
        );
        setSheets(nextSheets);
        setAgents(nextAgents);
        try {
          await refreshLiveCalls(nextSheets, nextAgents);
        } catch {
          // Sheet was added; call refresh can retry from Live calls.
        }
      }
      setOpen(false);
      resetForm();
      setTab("sheets");
    } catch (err) {
      setSheetSaveError(
        getApiErrorMessage(
          err,
          isEditingSheet ? "Could not update this Google Sheet." : "Could not add this Google Sheet."
        )
      );
    } finally {
      setSaving(false);
    }
  }

  async function syncSheet(sheetId: string) {
    setSyncingSheetId(sheetId);
    setSheetsError(null);
    setSheetSyncNote(null);
    try {
      const result = await vocallabsApi.syncLiveSheet(sheetId);
      const listed = await vocallabsApi.listLiveSheets();
      setSheets(listed.sheets);
      try {
        await refreshLiveCalls(listed.sheets, agents);
      } catch {
        // Keep sheet sync result even if call list refresh fails.
      }
      if (result.sync.error) {
        setSheetsError(result.sync.error);
      } else {
        const { inserted, skippedDuplicates, skippedInvalid, dialed } = result.sync;
        setSheetSyncNote(
          `Sync complete: ${inserted} new row${inserted === 1 ? "" : "s"}, ${skippedDuplicates} duplicate${skippedDuplicates === 1 ? "" : "s"}, ${skippedInvalid} invalid, ${dialed} dialed.`
        );
      }
    } catch (err) {
      setSheetsError(getApiErrorMessage(err, "Could not sync this Google Sheet."));
    } finally {
      setSyncingSheetId(null);
    }
  }

  function requestDeleteSheet(sheet: VocallabsLiveSheet) {
    setDeleteSheetError(null);
    // Defer so the dropdown can close before the confirm dialog opens.
    window.setTimeout(() => setSheetPendingDelete(sheet), 0);
  }

  function closeDeleteSheet() {
    if (deletingSheet) return;
    setSheetPendingDelete(null);
    setDeleteSheetError(null);
  }

  async function confirmDeleteSheet(sheet: VocallabsLiveSheet) {
    setDeletingSheet(true);
    setDeleteSheetError(null);
    try {
      await vocallabsApi.deleteLiveSheet(sheet.id);
      const nextSheets = sheets.filter((item) => item.id !== sheet.id);
      const nextAgents = agents.map((agent) =>
        sheet.active && agent.id === sheet.agentId
          ? { ...agent, sheetCount: Math.max(0, agent.sheetCount - 1) }
          : agent
      );
      setSheets(nextSheets);
      setAgents(nextAgents);
      setRows((current) =>
        current.map((row) => (row.sheetId === sheet.id ? { ...row, sheet: "Deleted sheet" } : row))
      );
      setSheetsError(null);
      setSheetSyncNote(`${sheetTitle(sheet)} was deleted.`);
      setSheetPendingDelete(null);
      void refreshLiveCalls(nextSheets, nextAgents).catch(() => undefined);
    } catch (err) {
      setDeleteSheetError(getApiErrorMessage(err, "Could not delete this Google Sheet."));
    } finally {
      setDeletingSheet(false);
    }
  }

  async function toggleAgentLive(agentId: string) {
    const current = agents.find((agent) => agent.id === agentId);
    if (!current) return;
    const nextEnabled = !current.enabledForLive;
    setAgents((list) =>
      list.map((agent) =>
        agent.id === agentId ? { ...agent, enabledForLive: nextEnabled } : agent
      )
    );
    try {
      const result = await vocallabsApi.setLiveAgentEnabled(agentId, nextEnabled);
      setAgents((list) =>
        list.map((agent) => (agent.id === agentId ? toUiAgent(result.agent) : agent))
      );
    } catch {
      setAgents((list) =>
        list.map((agent) =>
          agent.id === agentId
            ? { ...agent, enabledForLive: current.enabledForLive }
            : agent
        )
      );
    }
  }

  function requestDeleteAgent(agent: LiveAgent) {
    setDeleteError(null);
    // Defer so the dropdown can close before the confirm dialog opens.
    window.setTimeout(() => setAgentPendingDelete(agent), 0);
  }

  async function confirmDeleteAgent(agent: LiveAgent) {
    const agentId = agent.id;
    setDeletingAgent(true);
    setDeleteError(null);
    try {
      await vocallabsApi.deleteLiveAgent(agentId);
      setAgents((current) => current.filter((item) => item.id !== agentId));
      setAgentFilter((current) => (current === agentId ? "all" : current));
      if (createAgentId === agentId) {
        setCreateAgentId("");
        setCreateAgentQuery("");
      }
      setAgentPendingDelete(null);
    } catch (err) {
      setDeleteError(getApiErrorMessage(err, "Could not delete this agent."));
    } finally {
      setDeletingAgent(false);
    }
  }

  const newAgentNameError =
    addAgentTouched && !newAgentName.trim() ? "Enter an agent name." : null;
  const newAgentIdError =
    addAgentTouched && !newAgentId.trim() ? "Enter an agent ID." : null;
  const newAgentRequiredError =
    addAgentTouched &&
    (!newAgentRequiredFields.includes("name") || !newAgentRequiredFields.includes("phone"))
      ? "Name and Phone must stay required."
      : addAgentTouched && newAgentRequiredFields.length === 0
        ? "Select at least one required field."
        : null;

  const requiredFieldOptions = useMemo(
    () => [
      ...MAP_FIELDS.filter((field) => LOCKED_REQUIRED_FIELDS.has(field.id)).map((field) => ({
        id: field.id,
        label: field.label,
      })),
      ...customRequiredFields,
    ],
    [customRequiredFields]
  );

  function resetAddAgentForm() {
    setEditingAgentOriginalId(null);
    setNewAgentName("");
    setNewAgentId("");
    setNewAgentRequiredFields([...DEFAULT_REQUIRED_FIELDS]);
    setCustomRequiredFields([]);
    setNewCustomFieldLabel("");
    setCustomFieldError(null);
    setAddAgentTouched(false);
    setAddAgentSaving(false);
  }

  function handleAddAgentOpenChange(next: boolean) {
    if (addAgentSaving) return;
    setAddAgentOpen(next);
    if (!next) resetAddAgentForm();
  }

  function openAddAgent() {
    resetAddAgentForm();
    setAddAgentOpen(true);
  }

  function openEditAgent(agent: LiveAgent) {
    const builtInIds = new Set(MAP_FIELDS.map((field) => field.id));
    const custom = agent.requiredFields
      .filter((fieldId) => !builtInIds.has(fieldId as MapFieldId))
      .map((fieldId) => ({
        id: fieldId,
        label: fieldLabel(fieldId)
          .replace(/_/g, " ")
          .replace(/\b\w/g, (char) => char.toUpperCase()),
      }));
    setEditingAgentOriginalId(agent.id);
    setNewAgentName(agent.name);
    setNewAgentId(agent.id);
    setNewAgentRequiredFields(
      agent.requiredFields.includes("name") && agent.requiredFields.includes("phone")
        ? [...agent.requiredFields]
        : [...new Set(["name", "phone", ...agent.requiredFields])]
    );
    setCustomRequiredFields(custom);
    setNewCustomFieldLabel("");
    setCustomFieldError(null);
    setAddAgentTouched(false);
    setAddAgentSaving(false);
    setAddAgentOpen(true);
  }

  function addCustomRequiredField() {
    const label = newCustomFieldLabel.trim();
    if (!label) {
      setCustomFieldError("Enter a field name.");
      return;
    }
    const id = toFieldKey(label);
    if (!id) {
      setCustomFieldError("Enter a valid field name.");
      return;
    }
    const exists = requiredFieldOptions.some(
      (field) => field.id === id || field.label.toLowerCase() === label.toLowerCase()
    );
    if (exists) {
      setCustomFieldError("That field already exists.");
      return;
    }

    setCustomRequiredFields((current) => [...current, { id, label }]);
    setNewAgentRequiredFields((current) =>
      current.includes(id) ? current : [...current, id]
    );
    setNewCustomFieldLabel("");
    setCustomFieldError(null);
  }

  function removeCustomRequiredField(fieldId: string) {
    if (LOCKED_REQUIRED_FIELDS.has(fieldId)) return;
    setCustomRequiredFields((current) => current.filter((field) => field.id !== fieldId));
    setNewAgentRequiredFields((current) => current.filter((id) => id !== fieldId));
  }

  async function submitAddAgent() {
    setAddAgentTouched(true);
    const name = newAgentName.trim();
    const id = newAgentId.trim();
    if (!name || !id) return;
    if (!newAgentRequiredFields.includes("name") || !newAgentRequiredFields.includes("phone")) {
      return;
    }

    if (
      agents.some(
        (agent) =>
          agent.id === id &&
          (!editingAgentOriginalId || agent.id !== editingAgentOriginalId)
      )
    ) {
      setCustomFieldError(null);
      setAddAgentTouched(true);
      return;
    }

    const originalId = editingAgentOriginalId;
    setAddAgentSaving(true);
    setCustomFieldError(null);
    try {
      if (originalId) {
        const result = await vocallabsApi.updateLiveAgent(originalId, {
          name,
          agentId: id,
          requiredFields: newAgentRequiredFields,
        });
        const updated = toUiAgent(result.agent);
        setAgents((current) =>
          current.map((agent) => (agent.id === originalId ? updated : agent))
        );
        if (createAgentId === originalId && originalId !== updated.id) {
          setCreateAgentId(updated.id);
        }
        if (agentFilter === originalId && originalId !== updated.id) {
          setAgentFilter(updated.id);
        }
      } else {
        const result = await vocallabsApi.createLiveAgent({
          agentId: id,
          name,
          requiredFields: newAgentRequiredFields,
        });
        setAgents((current) => [toUiAgent(result.agent), ...current]);
      }
      setAddAgentOpen(false);
      resetAddAgentForm();
      setTab("agents");
    } catch (err) {
      setCustomFieldError(getApiErrorMessage(err, "Could not save this agent."));
    } finally {
      setAddAgentSaving(false);
    }
  }

  const duplicateAgentIdError =
    addAgentTouched &&
    newAgentId.trim() &&
    agents.some(
      (agent) =>
        agent.id === newAgentId.trim() &&
        (!editingAgentOriginalId || agent.id !== editingAgentOriginalId)
    )
      ? "That agent ID is already in use."
      : null;

  const filterChips: { key: "all" | LiveCallOutcome; label: string }[] = [
    { key: "all", label: "All" },
    { key: "Interested", label: "Interested" },
  ];

  return (
    <>
      <PageHeader
        title="Live AI Call"
        description="Monitor live AI voice calls, outcomes, and the agents driving them."
        actions={
          <Button type="button" onClick={openAddSheet}>
            <Plus aria-hidden />
            Add live G-Sheet
          </Button>
        }
      />

      <div className="flex flex-wrap items-center gap-2">
        <div className="inline-flex rounded-lg border border-border bg-muted/40 p-0.5">
          <button
            type="button"
            onClick={() => setTab("calls")}
            className={cn(
              "inline-flex h-8 items-center gap-1.5 rounded-md px-3 text-xs font-medium transition-colors",
              tab === "calls"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Radio
              aria-hidden
              className={cn(
                "size-3.5",
                tab === "calls" ? "text-destructive" : "text-muted-foreground"
              )}
            />
            Live calls
          </button>
          <button
            type="button"
            onClick={() => setTab("sheets")}
            className={cn(
              "inline-flex h-8 items-center rounded-md px-3 text-xs font-medium transition-colors",
              tab === "sheets"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Sheets
            <span className="ml-1.5 tabular-nums text-muted-foreground">{sheets.length}</span>
          </button>
          <button
            type="button"
            onClick={() => setTab("agents")}
            className={cn(
              "inline-flex h-8 items-center rounded-md px-3 text-xs font-medium transition-colors",
              tab === "agents"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Agents
            <span className="ml-1.5 tabular-nums text-muted-foreground">
              {agents.filter((agent) => agent.enabledForLive).length}/{agents.length}
            </span>
          </button>
        </div>
      </div>

      {tab === "calls" ? (
        <>
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {filterChips.map((chip) => {
                const count = outcomeCounts[chip.key] ?? 0;
                const active = outcomeFilter === chip.key;
                return (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={() => setOutcomeFilter(chip.key)}
                    className={cn(
                      "inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium transition-colors",
                      active
                        ? "border-foreground/20 bg-foreground text-background"
                        : "border-border bg-background text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {chip.label}
                    <span
                      className={cn(
                        "tabular-nums",
                        active ? "text-background/70" : "text-muted-foreground"
                      )}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <label className="flex items-center gap-2 text-xs text-muted-foreground">
                Agent
                <select
                  value={agentFilter}
                  onChange={(event) => setAgentFilter(event.target.value)}
                  className="h-8 min-w-40 rounded-md border border-border bg-background px-2 text-xs text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                >
                  <option value="all">All agents</option>
                  {filterAgents.map((agent) => (
                    <option key={agent.id} value={agent.id}>
                      {agent.name}
                    </option>
                  ))}
                </select>
              </label>
              <div className="relative w-full sm:w-64">
                <Search
                  aria-hidden
                  className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
                />
                <Input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search name, phone, sheet…"
                  aria-label="Search live calls"
                  className="pl-8"
                />
              </div>
            </div>
          </div>

          {callsError ? (
            <p className="text-sm text-destructive" role="alert">
              {callsError}
            </p>
          ) : null}

          {callsLoading ? (
            <LiveCallsTableSkeleton />
          ) : filteredCalls.length === 0 ? (
            <EmptyState
              icon={FileSpreadsheet}
              title={rows.length === 0 ? "No live calls yet" : "No calls match this filter"}
              description={
                rows.length === 0
                  ? sheets.length > 0
                    ? "A sheet is connected, but Live calls only updates after sync. If you just added rows in Google Sheets, open Sheets and click Sync now."
                    : "Add a live G-Sheet, sync it, and rows from the sheet will show up here."
                  : "Try a different filter or clear the search."
              }
              actionLabel={
                rows.length === 0
                  ? sheets.length > 0
                    ? "Go to Sheets"
                    : "Add live G-Sheet"
                  : undefined
              }
              onAction={
                rows.length === 0
                  ? sheets.length > 0
                    ? () => setTab("sheets")
                    : openAddSheet
                  : undefined
              }
            />
          ) : (
            <section className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-border bg-card">
              <div className="scrollbar-hairline min-h-0 flex-1 overflow-auto overscroll-contain">
                <table className="w-full min-w-max border-collapse text-sm">
                  <thead className="sticky top-0 z-10">
                    <tr className="border-b border-border bg-muted text-left">
                      {LIVE_CALL_COLUMNS.map((label) => (
                        <th
                          key={label}
                          className="bg-muted px-4 py-2.5 font-medium text-muted-foreground"
                        >
                          {label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCalls.map((row) => (
                      <tr
                        key={row.id}
                        className="border-b border-border last:border-b-0 transition-colors duration-150 ease-out hover:bg-muted/30"
                      >
                        <td className="whitespace-nowrap px-4 py-3 font-medium text-foreground">
                          {row.name}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 font-mono text-foreground">
                          {row.phone}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-foreground">{row.sheet}</td>
                        <td className="whitespace-nowrap px-4 py-3 text-foreground">{row.agent}</td>
                        <td className="whitespace-nowrap px-4 py-3">
                          <span
                            className={cn(
                              "inline-flex rounded-full px-2 py-0.5 text-xs font-medium",
                              statusTone(row.status)
                            )}
                          >
                            {row.status}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3">
                          <span
                            className={cn(
                              "inline-flex rounded-full px-2 py-0.5 text-xs font-medium",
                              outcomeTone(row.outcome)
                            )}
                          >
                            {row.outcome}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 tabular-nums text-muted-foreground">
                          {row.duration}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">
                          {row.startedAt}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3">
                          {canRetryLiveCall(row.status) &&
                          sheets.some((sheet) => sheet.id === row.sheetId) ? (
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              className="h-7 gap-1.5 px-2 text-xs"
                              disabled={retryingRowId === row.id}
                              aria-label={`Retry call for ${row.name}`}
                              onClick={() => void retryLiveCall(row)}
                            >
                              <RotateCw
                                className={cn(
                                  "size-3.5",
                                  retryingRowId === row.id && "animate-spin"
                                )}
                                aria-hidden
                              />
                              {retryingRowId === row.id ? "Retrying…" : "Retry"}
                            </Button>
                          ) : null}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex shrink-0 items-center justify-between gap-3 border-t border-border px-4 py-3">
                <p className="text-xs text-muted-foreground">
                  Showing {filteredCalls.length.toLocaleString("en-IN")} of{" "}
                  {rows.length.toLocaleString("en-IN")}
                </p>
              </div>
            </section>
          )}
        </>
      ) : tab === "sheets" ? (
        <>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">
              Connected Google Sheets used for live calling. Add one to sync rows and dial.
            </p>
            <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center">
              <div className="relative w-full sm:w-64">
                <Search
                  aria-hidden
                  className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
                />
                <Input
                  value={sheetQuery}
                  onChange={(event) => setSheetQuery(event.target.value)}
                  placeholder="Search sheets…"
                  aria-label="Search sheets"
                  className="pl-8"
                />
              </div>
              <Button type="button" className="shrink-0" onClick={openAddSheet}>
                <Plus aria-hidden />
                Add live G-Sheet
              </Button>
            </div>
          </div>

          {sheetsError ? (
            <p className="text-sm text-destructive" role="alert">
              {sheetsError}
            </p>
          ) : null}
          {sheetSyncNote ? (
            <p className="text-sm text-muted-foreground" role="status">
              {sheetSyncNote}
            </p>
          ) : null}

          {sheetsLoading ? (
            <p className="text-sm text-muted-foreground">Loading sheets…</p>
          ) : filteredSheets.length === 0 ? (
            <EmptyState
              icon={FileSpreadsheet}
              title={sheets.length === 0 ? "No sheets yet" : "No sheets found"}
              description={
                sheets.length === 0
                  ? "Add a live G-Sheet to start syncing contacts for calling."
                  : "Try a different search, or clear it to see every sheet."
              }
              actionLabel="Add live G-Sheet"
              onAction={openAddSheet}
            />
          ) : (
            <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {filteredSheets.map((sheet) => {
                const agentName =
                  agents.find((agent) => agent.id === sheet.agentId)?.name ?? sheet.agentId;
                return (
                  <li
                    key={sheet.id}
                    className="flex flex-col rounded-xl border border-border bg-card p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-foreground">
                          {sheetTitle(sheet)}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-muted-foreground">
                          Tab · {sheet.sheetTabName}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-1.5">
                        <span
                          className={cn(
                            "inline-flex rounded-full px-2 py-0.5 text-xs font-medium",
                            sheet.active
                              ? "bg-success/10 text-success"
                              : "bg-muted text-muted-foreground"
                          )}
                        >
                          {sheet.active ? "Active" : "Inactive"}
                        </span>
                        <DropdownMenu>
                          <DropdownMenuTrigger
                            render={
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon-sm"
                                aria-label={`Actions for ${sheetTitle(sheet)}`}
                              />
                            }
                          >
                            <MoreVertical
                              aria-hidden
                              className="size-3.5 text-muted-foreground"
                            />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-40">
                            <DropdownMenuItem onClick={() => openEditSheet(sheet)}>
                              <Pencil aria-hidden />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              variant="destructive"
                              disabled={syncingSheetId === sheet.id}
                              onClick={() => requestDeleteSheet(sheet)}
                            >
                              <Trash2 aria-hidden />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>

                    <dl className="mt-4 grid gap-2 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <dt className="text-muted-foreground">Agent</dt>
                        <dd className="truncate font-medium text-foreground">{agentName}</dd>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <dt className="text-muted-foreground">Last sync</dt>
                        <dd
                          className={cn(
                            "truncate",
                            sheet.lastSyncError ? "text-destructive" : "text-foreground"
                          )}
                        >
                          {sheet.lastSyncError
                            ? "Sync failed"
                            : formatSyncTime(sheet.lastSyncedAt)}
                        </dd>
                      </div>
                    </dl>

                    {sheet.lastSyncError ? (
                      <p className="mt-3 text-xs text-destructive" role="alert">
                        {sheet.lastSyncError}
                      </p>
                    ) : null}

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={syncingSheetId === sheet.id}
                        onClick={() => {
                          void syncSheet(sheet.id);
                        }}
                      >
                        {syncingSheetId === sheet.id ? "Syncing…" : "Sync now"}
                      </Button>
                      <a
                        href={sheet.sheetUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-medium text-primary hover:underline"
                      >
                        Open Google Sheet
                      </a>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </>
      ) : (
        <>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">
              Agents on your calling account can be used for live G-Sheet calling. Turn one off
              here to hide it when adding a sheet.
            </p>
            <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center">
              <div className="relative w-full sm:w-64">
                <Search
                  aria-hidden
                  className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
                />
                <Input
                  value={agentQuery}
                  onChange={(event) => setAgentQuery(event.target.value)}
                  placeholder="Search agents…"
                  aria-label="Search agents"
                  className="pl-8"
                />
              </div>
              <Button type="button" className="shrink-0" onClick={openAddAgent}>
                <Plus aria-hidden />
                Add agent
              </Button>
            </div>
          </div>

          {agentsError ? (
            <p className="text-sm text-destructive" role="alert">
              {agentsError}
            </p>
          ) : null}

          {agentsLoading ? (
            <p className="text-sm text-muted-foreground">Loading agents…</p>
          ) : filteredAgents.length === 0 ? (
            <EmptyState
              icon={PhoneCall}
              title={agents.length === 0 ? "No agents yet" : "No agents found"}
              description={
                agents.length === 0
                  ? "Add an agent to use for live G-Sheet calling."
                  : "Try a different search, or clear it to see every agent."
              }
              actionLabel="Add agent"
              onAction={openAddAgent}
            />
          ) : (
            <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {filteredAgents.map((agent) => (
                <li
                  key={agent.id}
                  className="flex flex-col rounded-xl border border-border bg-card p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-foreground">{agent.name}</p>
                      <p className="mt-0.5 truncate text-xs text-muted-foreground">
                        {agent.id} · {agent.status}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <span
                        className={cn(
                          "inline-flex rounded-full px-2 py-0.5 text-xs font-medium",
                          agent.enabledForLive
                            ? "bg-success/10 text-success"
                            : "bg-muted text-muted-foreground"
                        )}
                      >
                        {agent.enabledForLive ? "Live on" : "Live off"}
                      </span>
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          render={
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon-sm"
                              aria-label={`Actions for ${agent.name}`}
                            />
                          }
                        >
                          <MoreVertical aria-hidden className="size-3.5 text-muted-foreground" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-40">
                          <DropdownMenuItem onClick={() => openEditAgent(agent)}>
                            <Pencil aria-hidden />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            variant="destructive"
                            onClick={() => requestDeleteAgent(agent)}
                          >
                            <Trash2 aria-hidden />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>

                  <div className="mt-4 text-xs text-muted-foreground">
                    <div className="rounded-md border border-border px-2.5 py-2">
                      <p className="text-[11px] uppercase tracking-wide">Sheets</p>
                      <p className="mt-0.5 text-sm font-medium tabular-nums text-foreground">
                        {agent.sheetCount}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3">
                    <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
                      Required fields
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {agent.requiredFields.map((fieldId) => (
                        <span
                          key={fieldId}
                          className="inline-flex rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-foreground"
                        >
                          {fieldLabel(fieldId)}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-border pt-3">
                    <span className="text-xs text-muted-foreground">Use for live calls</span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={agent.enabledForLive}
                      aria-label={`${agent.enabledForLive ? "Disable" : "Enable"} ${agent.name} for live calls`}
                      onClick={() => toggleAgentLive(agent.id)}
                      className={cn(
                        "relative h-6 w-11 rounded-full transition-colors",
                        agent.enabledForLive ? "bg-foreground" : "bg-muted"
                      )}
                    >
                      <span
                        className={cn(
                          "absolute top-0.5 left-0.5 size-5 rounded-full bg-background transition-transform",
                          agent.enabledForLive && "translate-x-5"
                        )}
                      />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="max-h-[min(90vh,720px)] gap-4 overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileSpreadsheet aria-hidden className="size-4 text-muted-foreground" />
              {isEditingSheet ? "Edit live G-Sheet" : "Add live G-Sheet"}
            </DialogTitle>
            <DialogDescription>
              {isEditingSheet
                ? "Update the display name, sheet URL, tab, agent, or column mapping."
                : "Connect a Google Sheet, pick the sheet tab name, choose an agent, and map columns."}
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-1.5">
            <Label htmlFor="live-gsheet-display-name">Display name (optional)</Label>
            <Input
              id="live-gsheet-display-name"
              value={displayName}
              placeholder="e.g. Today's outbound leads"
              disabled={saving}
              onChange={(event) => setDisplayName(event.target.value)}
            />
          </div>

          <div className="grid gap-1.5">
            <Label htmlFor="live-gsheet-url">Google Sheet URL</Label>
            <Input
              id="live-gsheet-url"
              type="url"
              value={sheetUrl}
              placeholder="https://docs.google.com/spreadsheets/d/…"
              required
              disabled={saving}
              aria-invalid={Boolean(urlError)}
              aria-describedby={urlError ? "live-gsheet-url-error" : undefined}
              onChange={(event) => setSheetUrl(event.target.value)}
              onBlur={() => setTouched(true)}
            />
            {urlError ? (
              <p id="live-gsheet-url-error" className="text-xs text-destructive" role="alert">
                {urlError}
              </p>
            ) : null}
          </div>

          <div className="grid gap-1.5">
            <Label htmlFor="live-gsheet-tab-name">
              Sheet name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="live-gsheet-tab-name"
              list="live-gsheet-tab-options"
              value={sheetTabName}
              placeholder="e.g. Sheet1 or Leads"
              required
              disabled={saving}
              aria-invalid={Boolean(sheetTabError)}
              aria-describedby={
                sheetTabError ? "live-gsheet-tab-error" : "live-gsheet-tab-hint"
              }
              onChange={(event) => setSheetTabName(event.target.value)}
              onBlur={() => setTouched(true)}
            />
            <datalist id="live-gsheet-tab-options">
              {MOCK_SHEET_TABS.map((tabName) => (
                <option key={tabName} value={tabName} />
              ))}
            </datalist>
            <p id="live-gsheet-tab-hint" className="text-xs text-muted-foreground">
              Enter the exact tab name inside the Google spreadsheet.
            </p>
            {sheetTabError ? (
              <p id="live-gsheet-tab-error" className="text-xs text-destructive" role="alert">
                {sheetTabError}
              </p>
            ) : null}
          </div>

          <div className="grid gap-1.5">
            <Label id="live-gsheet-agent-label">Agent</Label>
            <Button
              type="button"
              variant="outline"
              className="w-full justify-between font-normal"
              aria-labelledby="live-gsheet-agent-label"
              aria-expanded={agentMenuOpen}
              aria-haspopup="listbox"
              disabled={saving}
              onClick={() => {
                if (!agentMenuOpen && !accountAgentsLoading) {
                  if (accountAgents.length === 0) setAccountAgentsLoading(true);
                  loadAccountAgents();
                }
                setAgentMenuOpen((value) => !value);
              }}
            >
              <span className={cn("truncate", !selectedCreateAgent && "text-muted-foreground")}>
                {selectedCreateAgent?.name || "Select an agent"}
              </span>
              <ChevronDown aria-hidden />
            </Button>
            {agentMenuOpen ? (
              <div className="grid gap-1.5">
                <div className="relative">
                  <Search
                    aria-hidden
                    className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
                  />
                  <Input
                    value={createAgentQuery}
                    placeholder="Search agents"
                    aria-label="Search agents"
                    disabled={saving}
                    className="pl-8"
                    onChange={(event) => setCreateAgentQuery(event.target.value)}
                  />
                </div>
                <ul
                  role="listbox"
                  aria-label="Live agents"
                  className="max-h-40 overflow-y-auto rounded-md border border-border"
                >
                  {visibleCreateAgents.length === 0 ? (
                    <li className="px-3 py-2 text-sm text-muted-foreground">
                      {accountAgentsLoading
                        ? "Loading agents…"
                        : createAgentSearch && liveAgents.length > 0
                          ? "No agents match this search."
                          : accountAgentsError
                            ? accountAgentsError
                            : availableAgents.length > 0
                              ? "No enabled live agents. Turn one on in the Agents tab."
                              : "No agents are available on your calling account."}
                    </li>
                  ) : (
                    visibleCreateAgents.map((agent) => {
                      const selected = agent.id === createAgentId;
                      return (
                        <li key={agent.id}>
                          <button
                            type="button"
                            role="option"
                            aria-selected={selected}
                            disabled={saving}
                            className={cn(
                              "flex w-full items-center px-3 py-2 text-left text-sm outline-none hover:bg-muted focus-visible:bg-muted disabled:opacity-50",
                              selected && "bg-muted font-medium text-foreground"
                            )}
                            onClick={() => selectCreateAgent(agent)}
                          >
                            {agent.name}
                          </button>
                        </li>
                      );
                    })
                  )}
                </ul>
              </div>
            ) : null}
            {agentError ? (
              <p className="text-xs text-destructive" role="alert">
                {agentError}
              </p>
            ) : null}
          </div>

          <div className="grid gap-2">
            <div>
              <Label>Map sheet columns</Label>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {selectedCreateAgent
                  ? `Map each required field for ${selectedCreateAgent.name} to a Google Sheet column header.`
                  : "Choose an agent first. Mapping fields come from that agent’s required fields."}
              </p>
            </div>
            {!createAgentId ? (
              <p className="rounded-lg border border-dashed border-border px-3 py-4 text-sm text-muted-foreground">
                Select an agent to see the fields you need to map.
              </p>
            ) : agentFieldsLoading ? (
              <p
                className="rounded-lg border border-dashed border-border px-3 py-4 text-sm text-muted-foreground"
                role="status"
              >
                Loading this agent’s required fields…
              </p>
            ) : agentFieldsError ? (
              <div className="flex items-center justify-between gap-3 rounded-lg border border-border px-3 py-3">
                <p className="text-xs text-destructive" role="alert">
                  {agentFieldsError}
                </p>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setAgentFields(null);
                    setAgentFieldsAttempt((value) => value + 1);
                  }}
                >
                  Retry
                </Button>
              </div>
            ) : (
              <div className="overflow-hidden rounded-lg border border-border">
                <div className="grid grid-cols-[1fr_1fr] gap-2 border-b border-border bg-muted/50 px-3 py-2 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                  <span>Huntlo field</span>
                  <span>Sheet column</span>
                </div>
                <div className="divide-y divide-border">
                  {sheetMapFields.map((field) => (
                    <div
                      key={field.id}
                      className="grid grid-cols-[1fr_1fr] items-center gap-2 px-3 py-2.5"
                    >
                      <Label htmlFor={`live-map-${field.id}`} className="text-xs font-medium">
                        {field.label}
                        <span className="text-destructive"> *</span>
                      </Label>
                      <Input
                        id={`live-map-${field.id}`}
                        value={columnMapping[field.id] ?? ""}
                        placeholder={`e.g. ${suggestedColumn(field.id)}`}
                        disabled={saving}
                        required
                        aria-required
                        className="h-8 text-xs"
                        onChange={(event) => setMappedColumn(field.id, event.target.value)}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
            {mappingError ? (
              <p className="text-xs text-destructive" role="alert">
                {mappingError}
              </p>
            ) : null}
            {sheetSaveError ? (
              <p className="text-xs text-destructive" role="alert">
                {sheetSaveError}
              </p>
            ) : null}
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={saving}
              onClick={() => handleOpenChange(false)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              disabled={saving || agentFieldsLoading || Boolean(agentFieldsError)}
              onClick={() => {
                void submit();
              }}
            >
              {saving
                ? isEditingSheet
                  ? "Saving…"
                  : "Adding…"
                : isEditingSheet
                  ? "Save changes"
                  : "Add G-Sheet"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={addAgentOpen} onOpenChange={handleAddAgentOpenChange}>
        <DialogContent className="max-h-[min(90vh,640px)] gap-4 overflow-y-auto sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <PhoneCall aria-hidden className="size-4 text-muted-foreground" />
              {isEditingAgent ? "Edit agent" : "Add agent"}
            </DialogTitle>
            <DialogDescription>
              {isEditingAgent
                ? "Update the agent name, ID, or required call fields."
                : "Enter the agent name and ID, then choose required call fields."}
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-1.5">
            <Label htmlFor="live-add-agent-name">
              Agent name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="live-add-agent-name"
              value={newAgentName}
              placeholder="e.g. Screening Agent"
              required
              disabled={addAgentSaving}
              aria-invalid={Boolean(newAgentNameError)}
              aria-describedby={newAgentNameError ? "live-add-agent-name-error" : undefined}
              onChange={(event) => setNewAgentName(event.target.value)}
              onBlur={() => setAddAgentTouched(true)}
            />
            {newAgentNameError ? (
              <p id="live-add-agent-name-error" className="text-xs text-destructive" role="alert">
                {newAgentNameError}
              </p>
            ) : null}
          </div>

          <div className="grid gap-1.5">
            <Label htmlFor="live-add-agent-id">
              Agent ID <span className="text-destructive">*</span>
            </Label>
            <Input
              id="live-add-agent-id"
              value={newAgentId}
              placeholder="e.g. agent_abc123"
              required
              disabled={addAgentSaving}
              aria-invalid={Boolean(newAgentIdError || duplicateAgentIdError)}
              aria-describedby={
                newAgentIdError || duplicateAgentIdError
                  ? "live-add-agent-id-error"
                  : undefined
              }
              onChange={(event) => setNewAgentId(event.target.value)}
              onBlur={() => setAddAgentTouched(true)}
            />
            {newAgentIdError || duplicateAgentIdError ? (
              <p id="live-add-agent-id-error" className="text-xs text-destructive" role="alert">
                {newAgentIdError || duplicateAgentIdError}
              </p>
            ) : null}
          </div>

          <div className="grid gap-2">
            <div>
              <Label>
                Required fields <span className="text-destructive">*</span>
              </Label>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Name and Phone are required. Add any other fields with +.
              </p>
            </div>
            <div className="overflow-hidden rounded-lg border border-border">
              <ul className="divide-y divide-border">
                {requiredFieldOptions.map((field) => {
                  const locked = LOCKED_REQUIRED_FIELDS.has(field.id);
                  const isCustom = customRequiredFields.some((item) => item.id === field.id);
                  return (
                    <li key={field.id}>
                      <div className="flex items-center justify-between gap-3 px-3 py-2.5">
                        <span className="truncate text-sm text-foreground">
                          {field.label}
                          {locked ? <span className="text-destructive"> *</span> : null}
                          {isCustom ? (
                            <span className="ml-1.5 text-[11px] text-muted-foreground">
                              custom
                            </span>
                          ) : null}
                        </span>
                        {isCustom ? (
                          <button
                            type="button"
                            disabled={addAgentSaving}
                            aria-label={`Remove ${field.label}`}
                            className="inline-flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-50"
                            onClick={() => removeCustomRequiredField(field.id)}
                          >
                            <X aria-hidden className="size-3.5" />
                          </button>
                        ) : null}
                      </div>
                    </li>
                  );
                })}
              </ul>
              <div className="border-t border-border bg-muted/30 px-3 py-2.5">
                <div className="flex items-center gap-2">
                  <Input
                    value={newCustomFieldLabel}
                    placeholder="Add custom field…"
                    disabled={addAgentSaving}
                    aria-label="Custom required field name"
                    aria-invalid={Boolean(customFieldError)}
                    aria-describedby={
                      customFieldError ? "live-add-agent-custom-field-error" : undefined
                    }
                    className="h-8 text-xs"
                    onChange={(event) => {
                      setNewCustomFieldLabel(event.target.value);
                      if (customFieldError) setCustomFieldError(null);
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        event.preventDefault();
                        addCustomRequiredField();
                      }
                    }}
                  />
                  <Button
                    type="button"
                    size="icon-sm"
                    variant="outline"
                    disabled={addAgentSaving}
                    aria-label="Add custom required field"
                    onClick={addCustomRequiredField}
                  >
                    <Plus aria-hidden />
                  </Button>
                </div>
                {customFieldError ? (
                  <p
                    id="live-add-agent-custom-field-error"
                    className="mt-1.5 text-xs text-destructive"
                    role="alert"
                  >
                    {customFieldError}
                  </p>
                ) : null}
              </div>
            </div>
            {newAgentRequiredError ? (
              <p className="text-xs text-destructive" role="alert">
                {newAgentRequiredError}
              </p>
            ) : null}
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={addAgentSaving}
              onClick={() => handleAddAgentOpenChange(false)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              disabled={addAgentSaving || Boolean(duplicateAgentIdError)}
              onClick={submitAddAgent}
            >
              {addAgentSaving
                ? isEditingAgent
                  ? "Saving…"
                  : "Adding…"
                : isEditingAgent
                  ? "Save changes"
                  : "Add agent"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={Boolean(sheetPendingDelete)}
        onOpenChange={(next) => {
          if (!next) closeDeleteSheet();
        }}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Delete live G-Sheet?</DialogTitle>
            <DialogDescription>
              {sheetPendingDelete ? sheetTitle(sheetPendingDelete) : "This sheet"} will stop
              syncing and its queued calls will be removed. Calls already placed stay in Live
              calls. Your Google Sheet itself is not deleted.
            </DialogDescription>
          </DialogHeader>
          {deleteSheetError ? (
            <p className="text-sm text-destructive" role="alert">
              {deleteSheetError}
            </p>
          ) : null}
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={deletingSheet}
              onClick={closeDeleteSheet}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              disabled={!sheetPendingDelete || deletingSheet}
              onClick={() => {
                if (sheetPendingDelete) void confirmDeleteSheet(sheetPendingDelete);
              }}
            >
              {deletingSheet ? "Deleting…" : "Delete sheet"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={Boolean(agentPendingDelete)}
        onOpenChange={(next) => {
          if (deletingAgent) return;
          if (!next) {
            setAgentPendingDelete(null);
            setDeleteError(null);
          }
        }}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Delete live agent?</DialogTitle>
            <DialogDescription>
              {agentPendingDelete
                ? `${agentPendingDelete.name} will be removed from live calling. Connected sheets for this agent will stop syncing.`
                : "This agent will be removed from live calling."}
            </DialogDescription>
          </DialogHeader>
          {deleteError ? (
            <p className="text-sm text-destructive" role="alert">
              {deleteError}
            </p>
          ) : null}
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={deletingAgent}
              onClick={() => {
                setAgentPendingDelete(null);
                setDeleteError(null);
              }}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              disabled={!agentPendingDelete || deletingAgent}
              onClick={() => {
                if (!agentPendingDelete) return;
                void confirmDeleteAgent(agentPendingDelete);
              }}
            >
              {deletingAgent ? "Deleting…" : "Delete agent"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
