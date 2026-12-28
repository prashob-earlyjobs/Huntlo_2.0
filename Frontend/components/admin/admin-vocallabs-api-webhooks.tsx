"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { RefreshCw, Save } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  adminApi,
  getApiErrorMessage,
  type ClientApiKeyRow,
  type ClientWebhookDeliveryRow,
  type ClientWebhookRow,
  type VocallabsAccountRow,
} from "@/lib/api";

type TabId = "keys" | "webhooks" | "deliveries" | "transform";

const TABS: Array<{ id: TabId; label: string }> = [
  { id: "keys", label: "Keys" },
  { id: "webhooks", label: "Webhooks" },
  { id: "deliveries", label: "Deliveries" },
  { id: "transform", label: "Transform" },
];

function formatWhen(value: string | null | undefined): string {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function AdminVocallabsApiWebhooks() {
  const [tab, setTab] = useState<TabId>("keys");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const [keys, setKeys] = useState<ClientApiKeyRow[]>([]);
  const [webhooks, setWebhooks] = useState<ClientWebhookRow[]>([]);
  const [deliveries, setDeliveries] = useState<ClientWebhookDeliveryRow[]>([]);
  const [accounts, setAccounts] = useState<VocallabsAccountRow[]>([]);
  const [editUrls, setEditUrls] = useState<Record<string, string>>({});

  const [fieldMapText, setFieldMapText] = useState("{}");
  const [savedFieldMapText, setSavedFieldMapText] = useState("{}");
  const [transformUpdatedAt, setTransformUpdatedAt] = useState<string | null>(null);
  const [transformSaving, setTransformSaving] = useState(false);
  const [transformMessage, setTransformMessage] = useState<string | null>(null);
  const [transformOrgId, setTransformOrgId] = useState("");
  const [transformAgentId, setTransformAgentId] = useState("");
  const [transformResolvedFrom, setTransformResolvedFrom] = useState<string>("builtin");
  const [agents, setAgents] = useState<Array<{ id: string; name: string }>>([]);
  const [transformLoading, setTransformLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [keysResult, webhooksResult, deliveriesResult, accountsResult] = await Promise.all([
        adminApi.listClientApiKeys({ limit: 100 }),
        adminApi.listClientWebhooks({ limit: 100 }),
        adminApi.listClientWebhookDeliveries({ limit: 100 }),
        adminApi.listVocallabsAccounts(),
      ]);
      setAccounts(accountsResult.items);
      setKeys(keysResult.items);
      setWebhooks(webhooksResult.items);
      setDeliveries(deliveriesResult.items);
      setEditUrls(
        Object.fromEntries(webhooksResult.items.map((row) => [row.organizationId, row.url]))
      );
    } catch (err) {
      setError(getApiErrorMessage(err, "Unable to load client API data."));
    } finally {
      setLoading(false);
    }
  }, []);

  const loadTransform = useCallback(async (organizationId: string, agentId: string) => {
    setTransformLoading(true);
    setTransformMessage(null);
    setError(null);
    try {
      const transform = await adminApi.getClientApiTransform({
        organizationId: organizationId || undefined,
        agentId: agentId || undefined,
      });
      const text = JSON.stringify(transform.fieldMap, null, 2);
      setFieldMapText(text);
      setSavedFieldMapText(text);
      setTransformUpdatedAt(transform.updatedAt);
      setTransformResolvedFrom(transform.resolvedFrom);
    } catch (err) {
      setError(getApiErrorMessage(err, "Unable to load transform."));
    } finally {
      setTransformLoading(false);
    }
  }, []);

  const loadOrgAgents = useCallback(async (organizationId: string) => {
    if (!organizationId) {
      setAgents([]);
      setTransformAgentId("");
      return;
    }
    try {
      const result = await adminApi.listVocallabsAgentsAssignedToOrganization(organizationId);
      const nextAgents = result.items.map((row) => ({ id: row.id, name: row.name }));
      setAgents(nextAgents);
      setTransformAgentId((current) =>
        current && nextAgents.some((agent) => agent.id === current) ? current : ""
      );
    } catch (err) {
      setAgents([]);
      setTransformAgentId("");
      setError(getApiErrorMessage(err, "Unable to load agents for this organisation."));
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    if (tab !== "transform") return;
    void loadOrgAgents(transformOrgId);
  }, [tab, transformOrgId, loadOrgAgents]);

  useEffect(() => {
    if (tab !== "transform") return;
    void loadTransform(transformOrgId, transformAgentId);
  }, [tab, transformOrgId, transformAgentId, loadTransform]);

  const activeKeys = useMemo(() => keys.filter((row) => row.active), [keys]);

  const orgOptions = useMemo(() => {
    const map = new Map<string, string>();
    for (const row of accounts) {
      if (row.organizationId) {
        map.set(row.organizationId, row.organisation || row.organizationId);
      }
    }
    for (const row of keys) {
      if (row.organizationId) {
        map.set(row.organizationId, row.organisation || row.organizationId);
      }
    }
    for (const row of webhooks) {
      if (row.organizationId) {
        map.set(row.organizationId, row.organisation || row.organizationId);
      }
    }
    return [...map.entries()]
      .map(([id, name]) => ({ id, name }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [accounts, keys, webhooks]);

  async function handleRevokeKey(id: string) {
    setBusyId(id);
    setError(null);
    try {
      await adminApi.revokeClientApiKey(id);
      await load();
    } catch (err) {
      setError(getApiErrorMessage(err, "Unable to revoke API key."));
    } finally {
      setBusyId(null);
    }
  }

  async function handleSaveWebhook(organizationId: string) {
    const url = (editUrls[organizationId] || "").trim();
    if (!url) {
      setError("Webhook URL is required.");
      return;
    }
    setBusyId(organizationId);
    setError(null);
    try {
      await adminApi.updateClientWebhook(organizationId, { url });
      await load();
    } catch (err) {
      setError(getApiErrorMessage(err, "Unable to update webhook."));
    } finally {
      setBusyId(null);
    }
  }

  async function handleToggleWebhook(row: ClientWebhookRow) {
    setBusyId(row.organizationId);
    setError(null);
    try {
      await adminApi.updateClientWebhook(row.organizationId, {
        enabled: !row.enabled,
      });
      await load();
    } catch (err) {
      setError(getApiErrorMessage(err, "Unable to update webhook."));
    } finally {
      setBusyId(null);
    }
  }

  async function handleResendDelivery(id: string) {
    setBusyId(id);
    setError(null);
    try {
      const result = await adminApi.resendClientWebhookDelivery(id);
      if (result.status !== "success") {
        setError(result.error || "Resend failed.");
      }
      await load();
    } catch (err) {
      setError(getApiErrorMessage(err, "Unable to resend delivery."));
    } finally {
      setBusyId(null);
    }
  }

  async function handleDeleteTransform() {
    setTransformSaving(true);
    setTransformMessage(null);
    setError(null);
    try {
      const result = await adminApi.deleteClientApiTransform({
        organizationId: transformOrgId || "",
        agentId: transformAgentId || "",
      });
      await loadTransform(transformOrgId, transformAgentId);
      setTransformMessage(
        result.deleted
          ? "Transform override deleted. The next fallback map is now in use."
          : "No saved transform override for this scope."
      );
    } catch (err) {
      setError(getApiErrorMessage(err, "Unable to delete transform override."));
    } finally {
      setTransformSaving(false);
    }
  }

  async function handleSaveTransform() {
    if (transformAgentId && !transformOrgId) {
      setError("Select an organisation before saving an agent-specific transform.");
      return;
    }
    setTransformSaving(true);
    setTransformMessage(null);
    setError(null);
    try {
      const parsed = JSON.parse(fieldMapText) as unknown;
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new Error("Transform must be a JSON object of HuntloKey → sourceField.");
      }
      const fieldMap: Record<string, string> = {};
      for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
        if (typeof value !== "string" || !key.trim() || !value.trim()) continue;
        fieldMap[key.trim()] = value.trim();
      }
      const result = await adminApi.updateClientApiTransform({
        organizationId: transformOrgId || "",
        agentId: transformAgentId || "",
        fieldMap,
      });
      const text = JSON.stringify(result.fieldMap, null, 2);
      setFieldMapText(text);
      setSavedFieldMapText(text);
      setTransformUpdatedAt(result.updatedAt);
      setTransformResolvedFrom(result.resolvedFrom);
      const scopeLabel = result.agentId
        ? `agent ${result.agentId}`
        : result.organizationId
          ? "this organisation"
          : "global default";
      setTransformMessage(`Transform saved for ${scopeLabel}.`);
    } catch (err) {
      setError(
        err instanceof SyntaxError
          ? "Transform JSON is invalid."
          : getApiErrorMessage(err, "Unable to save transform.")
      );
    } finally {
      setTransformSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            API & Webhooks
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            Manage client API keys, webhook URLs, delivery logs, and the Huntlo JSON
            transform applied before forwarding call results.
          </p>
        </div>
        <Button type="button" variant="outline" size="sm" onClick={() => void load()}>
          <RefreshCw className="size-4" />
          Refresh
        </Button>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-border pb-2">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
              tab === item.id
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {error ? (
        <p className="rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">
          {error}
        </p>
      ) : null}

      {loading ? (
        <div className="space-y-3">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-32 w-full" />
        </div>
      ) : null}

      {!loading && tab === "keys" ? (
        <section className="space-y-3">
          <p className="text-sm text-muted-foreground">
            {activeKeys.length} active key{activeKeys.length === 1 ? "" : "s"} · {keys.length}{" "}
            total
          </p>
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="border-b border-border bg-muted/40 text-xs text-muted-foreground">
                <tr>
                  <th className="px-3 py-2 font-medium">Organisation</th>
                  <th className="px-3 py-2 font-medium">Key</th>
                  <th className="px-3 py-2 font-medium">Status</th>
                  <th className="px-3 py-2 font-medium">Last used</th>
                  <th className="px-3 py-2 font-medium">Created</th>
                  <th className="px-3 py-2 font-medium" />
                </tr>
              </thead>
              <tbody>
                {keys.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-3 py-8 text-center text-muted-foreground">
                      No client API keys yet.
                    </td>
                  </tr>
                ) : (
                  keys.map((row) => (
                    <tr key={row.id} className="border-b border-border last:border-0">
                      <td className="px-3 py-2">
                        <div className="font-medium">{row.organisation || "—"}</div>
                        <div className="font-mono text-xs text-muted-foreground">
                          {row.organizationId}
                        </div>
                      </td>
                      <td className="px-3 py-2 font-mono text-xs">{row.maskedKey}</td>
                      <td className="px-3 py-2">
                        {row.active ? (
                          <span className="text-emerald-700">Active</span>
                        ) : (
                          <span className="text-muted-foreground">Revoked</span>
                        )}
                      </td>
                      <td className="px-3 py-2 text-muted-foreground">
                        {formatWhen(row.lastUsedAt)}
                      </td>
                      <td className="px-3 py-2 text-muted-foreground">
                        {formatWhen(row.createdAt)}
                      </td>
                      <td className="px-3 py-2 text-right">
                        {row.active ? (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            disabled={busyId === row.id}
                            onClick={() => void handleRevokeKey(row.id)}
                          >
                            Revoke
                          </Button>
                        ) : null}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      {!loading && tab === "webhooks" ? (
        <section className="space-y-3">
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full min-w-[800px] text-left text-sm">
              <thead className="border-b border-border bg-muted/40 text-xs text-muted-foreground">
                <tr>
                  <th className="px-3 py-2 font-medium">Organisation</th>
                  <th className="px-3 py-2 font-medium">Webhook URL</th>
                  <th className="px-3 py-2 font-medium">Enabled</th>
                  <th className="px-3 py-2 font-medium">Last delivery</th>
                  <th className="px-3 py-2 font-medium" />
                </tr>
              </thead>
              <tbody>
                {webhooks.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-3 py-8 text-center text-muted-foreground">
                      No client webhooks configured yet.
                    </td>
                  </tr>
                ) : (
                  webhooks.map((row) => (
                    <tr key={row.id} className="border-b border-border last:border-0">
                      <td className="px-3 py-2">
                        <div className="font-medium">{row.organisation || "—"}</div>
                        <div className="font-mono text-xs text-muted-foreground">
                          {row.organizationId}
                        </div>
                      </td>
                      <td className="px-3 py-2">
                        <Input
                          value={editUrls[row.organizationId] ?? row.url}
                          onChange={(event) =>
                            setEditUrls((current) => ({
                              ...current,
                              [row.organizationId]: event.target.value,
                            }))
                          }
                          className="min-w-[280px] font-mono text-xs"
                        />
                      </td>
                      <td className="px-3 py-2">
                        {row.enabled ? (
                          <span className="text-emerald-700">On</span>
                        ) : (
                          <span className="text-muted-foreground">Off</span>
                        )}
                      </td>
                      <td className="px-3 py-2 text-muted-foreground">
                        <div>{row.lastDeliveryStatus || "—"}</div>
                        <div className="text-xs">{formatWhen(row.lastDeliveryAt)}</div>
                      </td>
                      <td className="px-3 py-2">
                        <div className="flex flex-wrap justify-end gap-2">
                          <Button
                            type="button"
                            size="sm"
                            disabled={busyId === row.organizationId}
                            onClick={() => void handleSaveWebhook(row.organizationId)}
                          >
                            Save
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            disabled={busyId === row.organizationId}
                            onClick={() => void handleToggleWebhook(row)}
                          >
                            {row.enabled ? "Disable" : "Enable"}
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      {!loading && tab === "deliveries" ? (
        <section className="space-y-3">
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="border-b border-border bg-muted/40 text-xs text-muted-foreground">
                <tr>
                  <th className="px-3 py-2 font-medium">When</th>
                  <th className="px-3 py-2 font-medium">Organisation</th>
                  <th className="px-3 py-2 font-medium">Call</th>
                  <th className="px-3 py-2 font-medium">Status</th>
                  <th className="px-3 py-2 font-medium">HTTP</th>
                  <th className="px-3 py-2 font-medium">Error</th>
                  <th className="px-3 py-2 font-medium">Payload</th>
                  <th className="px-3 py-2 font-medium" />
                </tr>
              </thead>
              <tbody>
                {deliveries.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-3 py-8 text-center text-muted-foreground">
                      No deliveries logged yet.
                    </td>
                  </tr>
                ) : (
                  deliveries.map((row) => (
                    <tr key={row.id} className="border-b border-border last:border-0 align-top">
                      <td className="px-3 py-2 whitespace-nowrap text-muted-foreground">
                        {formatWhen(row.deliveredAt)}
                      </td>
                      <td className="px-3 py-2">
                        <div className="font-medium">{row.organisation || "—"}</div>
                        <div className="max-w-[220px] truncate font-mono text-xs text-muted-foreground">
                          {row.webhookUrl || "—"}
                        </div>
                      </td>
                      <td className="px-3 py-2 font-mono text-xs">{row.callId}</td>
                      <td className="px-3 py-2">{row.status}</td>
                      <td className="px-3 py-2 text-muted-foreground">
                        {row.httpStatus ?? "—"}
                      </td>
                      <td className="px-3 py-2 max-w-xs truncate text-muted-foreground">
                        {row.error || "—"}
                      </td>
                      <td className="px-3 py-2">
                        {row.payload ? (
                          <details>
                            <summary className="cursor-pointer text-xs font-medium">
                              View payload
                            </summary>
                            <pre className="mt-2 max-h-64 max-w-md overflow-auto rounded-md bg-muted/40 p-2 font-mono text-xs">
                              {JSON.stringify(row.payload, null, 2)}
                            </pre>
                          </details>
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </td>
                      <td className="px-3 py-2 text-right">
                        {row.status === "failed" || row.status === "skipped" ? (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            disabled={busyId === row.id || (!row.organizationId && !row.callId)}
                            onClick={() => void handleResendDelivery(row.id)}
                          >
                            Resend
                          </Button>
                        ) : null}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      {!loading && tab === "transform" ? (
        <section className="space-y-4 rounded-lg border border-border p-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="transform-org">Organisation</Label>
              <select
                id="transform-org"
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm"
                value={transformOrgId}
                onChange={(event) => {
                  setTransformOrgId(event.target.value);
                  setTransformAgentId("");
                }}
              >
                <option value="">Global default</option>
                {orgOptions.map((org) => (
                  <option key={org.id} value={org.id}>
                    {org.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="transform-agent">Agent (optional)</Label>
              <select
                id="transform-agent"
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm"
                value={transformAgentId}
                disabled={!transformOrgId}
                onChange={(event) => setTransformAgentId(event.target.value)}
              >
                <option value="">Org default (all agents)</option>
                {agents.length === 0 && transformOrgId ? (
                  <option value="" disabled>
                    No agents allocated to this organisation
                  </option>
                ) : null}
                {agents.map((agent) => (
                  <option key={agent.id} value={agent.id}>
                    {agent.name} ({agent.id})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <Label htmlFor="transform-json">Client field map (JSON)</Label>
            <p className="mt-1 text-sm text-muted-foreground">
              Map output keys → source fields (
              <code className="text-xs">callId</code>, <code className="text-xs">status</code>,{" "}
              <code className="text-xs">phone</code>, <code className="text-xs">summary</code>,{" "}
              <code className="text-xs">transcript</code>,{" "}
              <code className="text-xs">recordingUrl</code>,{" "}
              <code className="text-xs">duration</code>, <code className="text-xs">endedAt</code>,{" "}
              <code className="text-xs">agentId</code>). Resolution: agent → org → global.
              {transformLoading ? " Loading…" : ` Showing ${transformResolvedFrom} map.`}
            </p>
          </div>
          <Textarea
            id="transform-json"
            value={fieldMapText}
            onChange={(event) => setFieldMapText(event.target.value)}
            className="min-h-[280px] font-mono text-xs"
            disabled={transformLoading}
          />
          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="button"
              disabled={transformSaving || transformLoading || fieldMapText === savedFieldMapText}
              onClick={() => void handleSaveTransform()}
            >
              <Save className="size-4" />
              Save transform
            </Button>
            <Button
              type="button"
              variant="outline"
              disabled={transformSaving || transformLoading}
              onClick={() => void handleDeleteTransform()}
            >
              Delete override
            </Button>
            {transformUpdatedAt ? (
              <span className="text-xs text-muted-foreground">
                Last updated {formatWhen(transformUpdatedAt)}
              </span>
            ) : null}
            {transformMessage ? (
              <span className="text-sm text-emerald-700">{transformMessage}</span>
            ) : null}
          </div>
        </section>
      ) : null}
    </div>
  );
}
