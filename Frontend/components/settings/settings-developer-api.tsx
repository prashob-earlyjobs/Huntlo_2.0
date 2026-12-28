"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Copy, ExternalLink, KeyRound, Trash2 } from "lucide-react";

import { Field } from "@/components/outreach/builder-ui";
import { FormSection } from "@/components/shared/form-section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  developerApi,
  getApiErrorMessage,
  getApiV1BaseUrl,
  type DeveloperApiKey,
  type DeveloperConfig,
} from "@/lib/api";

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

export function SettingsDeveloperApi() {
  const [config, setConfig] = useState<DeveloperConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [webhookUrl, setWebhookUrl] = useState("");
  const [revealedSecret, setRevealedSecret] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await developerApi.getConfig();
      setConfig(data);
      setWebhookUrl(data.webhook?.url || "");
    } catch (err) {
      setError(getApiErrorMessage(err, "Unable to load API settings."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);
  async function handleCreateKey() {
    setBusy(true);
    setError(null);
    setMessage(null);
    try {
      const created = await developerApi.createApiKey();
      setRevealedSecret(created.secret || null);
      setMessage(
        created.secret
          ? "API key created. Copy it now — it won’t be shown again."
          : "API key created."
      );
      await load();
    } catch (err) {
      setError(getApiErrorMessage(err, "Unable to create API key."));
    } finally {
      setBusy(false);
    }
  }

  async function handleRevokeKey() {
    setBusy(true);
    setError(null);
    setMessage(null);
    setRevealedSecret(null);
    try {
      await developerApi.revokeApiKey();
      setMessage("API key revoked.");
      await load();
    } catch (err) {
      setError(getApiErrorMessage(err, "Unable to revoke API key."));
    } finally {
      setBusy(false);
    }
  }

  async function handleSaveWebhook() {
    const url = webhookUrl.trim();
    if (!url) {
      setError("Webhook URL is required.");
      return;
    }
    try {
      // eslint-disable-next-line no-new
      new URL(url);
    } catch {
      setError("Enter a valid webhook URL (https://…).");
      return;
    }

    setBusy(true);
    setError(null);
    setMessage(null);
    try {
      const webhook = await developerApi.saveWebhook({ url });
      setConfig((current) =>
        current
          ? { ...current, webhook }
          : { apiKey: null, webhook, lastDelivery: null }
      );
      setWebhookUrl(webhook.url);
      setMessage("Webhook URL saved.");
    } catch (err) {
      setError(getApiErrorMessage(err, "Unable to save webhook URL."));
    } finally {
      setBusy(false);
    }
  }

  async function copyText(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setMessage("Copied to clipboard.");
    } catch {
      setError("Could not copy to clipboard.");
    }
  }

  const apiKey: DeveloperApiKey | null = config?.apiKey?.active ? config.apiKey : null;

  return (
    <FormSection
      title="API"
      description="Create an API key and set the webhook URL Huntlo posts call results to."
    >
      {loading ? (
        <p className="text-sm text-muted-foreground">Loading API settings…</p>
      ) : (
        <div className="space-y-6">
          {error ? (
            <p className="rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">
              {error}
            </p>
          ) : null}
          {message ? (
            <p className="rounded-md border border-emerald-500/30 bg-emerald-500/5 px-3 py-2 text-sm text-emerald-800">
              {message}
            </p>
          ) : null}

          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-medium text-foreground">API key</h3>
                <p className="text-xs text-muted-foreground">
                  One active key per workspace. Use it to poll call results when no webhook is
                  available.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {apiKey ? (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={busy}
                    onClick={() => void handleRevokeKey()}
                  >
                    <Trash2 className="size-4" />
                    Revoke
                  </Button>
                ) : null}
                <Button
                  type="button"
                  size="sm"
                  disabled={busy}
                  onClick={() => void handleCreateKey()}
                >
                  <KeyRound className="size-4" />
                  {apiKey ? "Rotate key" : "Create key"}
                </Button>
              </div>
            </div>

            {revealedSecret ? (
              <div className="flex flex-wrap items-center gap-2 rounded-md border border-border bg-muted/30 px-3 py-2">
                <code className="flex-1 break-all font-mono text-xs">{revealedSecret}</code>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => void copyText(revealedSecret)}
                >
                  <Copy className="size-4" />
                  Copy
                </Button>
              </div>
            ) : null}

            {apiKey ? (
              <div className="rounded-md border border-border px-3 py-2 text-sm">
                <div className="font-mono text-xs">{apiKey.maskedKey}</div>
                <div className="mt-1 text-xs text-muted-foreground">
                  Created {formatWhen(apiKey.createdAt)}
                  {apiKey.lastUsedAt ? ` · Last used ${formatWhen(apiKey.lastUsedAt)}` : ""}
                </div>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No active API key.</p>
            )}
          </div>

          <div className="space-y-3">
            <Field label="Webhook URL" htmlFor="developer-webhook-url" required>
              <Input
                id="developer-webhook-url"
                value={webhookUrl}
                onChange={(event) => {
                  setWebhookUrl(event.target.value);
                  setError(null);
                  setMessage(null);
                }}
                placeholder="https://your-app.example/webhooks/huntlo"
                className="font-mono text-sm"
              />
            </Field>
            <Button type="button" size="sm" disabled={busy} onClick={() => void handleSaveWebhook()}>
              Save webhook
            </Button>
            {config?.webhook?.signingSecret ? (
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">
                  Signing secret. Verify <code className="text-xs">X-Huntlo-Signature</code> as{" "}
                  <code className="text-xs">sha256=</code> followed by the HMAC-SHA256 of{" "}
                  <code className="text-xs">{"<X-Huntlo-Timestamp>.<raw body>"}</code>.
                </p>
                <div className="flex flex-wrap items-center gap-2 rounded-md border border-border bg-muted/30 px-3 py-2">
                  <code className="flex-1 break-all font-mono text-xs">
                    {config.webhook.signingSecret}
                  </code>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => void copyText(config.webhook?.signingSecret || "")}
                  >
                    <Copy className="size-4" />
                    Copy
                  </Button>
                </div>
              </div>
            ) : null}
            {config?.webhook && !config.webhook.enabled ? (
              <p className="text-xs text-muted-foreground">
                This webhook is disabled. Saving the URL keeps it disabled.
              </p>
            ) : null}
          </div>

          <div className="rounded-md border border-border px-3 py-2 text-sm">
            <div className="font-medium text-foreground">Last delivery</div>
            {config?.lastDelivery ? (
              <div className="mt-1 space-y-0.5 text-xs text-muted-foreground">
                <div>
                  Status: <span className="text-foreground">{config.lastDelivery.status}</span>
                  {config.lastDelivery.httpStatus != null
                    ? ` · HTTP ${config.lastDelivery.httpStatus}`
                    : ""}
                </div>
                <div>Call: {config.lastDelivery.callId || "—"}</div>
                <div>{formatWhen(config.lastDelivery.deliveredAt)}</div>
                {config.lastDelivery.error ? (
                  <div className="text-destructive">{config.lastDelivery.error}</div>
                ) : null}
              </div>
            ) : (
              <p className="mt-1 text-xs text-muted-foreground">No deliveries yet.</p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 text-sm">
            <a
              href={`${getApiV1BaseUrl()}/docs`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-medium text-foreground underline-offset-4 hover:underline"
            >
              API documentation
              <ExternalLink className="size-3.5" />
            </a>
            <Link
              href="/docs"
              className="text-muted-foreground underline-offset-4 hover:underline"
            >
              Product docs
            </Link>
            <span className="text-muted-foreground">
              Poll fallback:{" "}
              <code className="text-xs">GET /api/v1/public/calls/:callId</code> with{" "}
              <code className="text-xs">x-api-key</code>
            </span>
          </div>
        </div>
      )}
    </FormSection>
  );
}
