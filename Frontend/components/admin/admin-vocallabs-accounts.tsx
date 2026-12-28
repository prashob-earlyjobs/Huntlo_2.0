"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { RefreshCw } from "lucide-react";

import { HuntloAccountPicker } from "@/components/admin/huntlo-account-picker";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  adminApi,
  getApiErrorMessage,
  vocallabsWaitingLabel,
  type AdminUser,
  type VocallabsAccountRow,
} from "@/lib/api";

const EMPTY_FORM = { email: "", voiceEmail: "", clientId: "", clientSecret: "" };
const EMPTY_MATCH: { query: string; user: AdminUser | null } = { query: "", user: null };

function formatWhen(value: string | null): string {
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

export function AdminVocallabsAccounts() {
  const [rows, setRows] = useState<VocallabsAccountRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [balances, setBalances] = useState<Record<string, string>>({});
  const [form, setForm] = useState(EMPTY_FORM);
  /** The account whose keys are being replaced; null means a new account. */
  const [editing, setEditing] = useState<VocallabsAccountRow | null>(null);
  const [saving, setSaving] = useState(false);
  /** Huntlo account picked for a new calling account. */
  const [formUser, setFormUser] = useState<AdminUser | null>(null);
  /** The waiting account being matched to a Huntlo account. */
  const [matching, setMatching] = useState<VocallabsAccountRow | null>(null);
  const [match, setMatch] = useState(EMPTY_MATCH);
  const [matchError, setMatchError] = useState<string | null>(null);
  const [matchSaving, setMatchSaving] = useState(false);

  const takenOrganizationIds = useMemo(
    () => new Set(rows.map((row) => row.organizationId).filter(Boolean)),
    [rows]
  );

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await adminApi.listVocallabsAccounts();
      setRows(result.items);
    } catch (err) {
      setError(getApiErrorMessage(err, "Unable to load calling accounts."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  function resetForm() {
    setForm(EMPTY_FORM);
    setFormUser(null);
    setEditing(null);
  }

  function openMatch(row: VocallabsAccountRow) {
    setMatch(EMPTY_MATCH);
    setMatchError(null);
    setMatching(row);
  }

  async function handleMatch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const user = match.user;
    if (!matching || !user?.organizationId) return;
    setMatchSaving(true);
    setMatchError(null);
    try {
      await adminApi.linkVocallabsAccount(matching.id, {
        organizationId: user.organizationId,
        email: user.email,
      });
      setError(null);
      setMessage(`Client ID ${matching.clientIdHint} is linked to ${user.organisation} (${user.email}).`);
      setMatching(null);
      await load();
    } catch (err) {
      setMatchError(getApiErrorMessage(err, "Unable to match the account."));
    } finally {
      setMatchSaving(false);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError(null);
    setMessage(null);
    try {
      const voiceEmail = form.voiceEmail.trim().toLowerCase();
      const keys = {
        voiceEmail: voiceEmail || undefined,
        clientId: form.clientId.trim(),
        clientSecret: form.clientSecret.trim(),
      };
      if (editing) {
        await adminApi.updateVocallabsAccountKeys(editing.id, keys);
        setMessage(`Keys updated for ${editing.email}.`);
      } else {
        const account = await adminApi.createVocallabsAccount({
          // Without a Huntlo account the row waits under its voice email until matched.
          email: form.email.trim() || voiceEmail,
          organizationId: formUser?.organizationId,
          ...keys,
        });
        setMessage(
          account.status === "linked"
            ? `Account added and linked to ${account.organisation || account.email}.`
            : account.linkTarget
              ? `Account added. ${account.email} is not the owner of ${account.linkTarget.organisation || "their organisation"}, so link it below.`
              : account.waitingReason === "no_user" && account.email === account.voiceEmail
                ? "Account added. Click Match Huntlo account on its row to choose the client."
                : account.waitingReason === "no_user"
                  ? `Account added. It links when ${account.email} signs up as an organisation owner and verifies the email.`
                  : `Account added but not linked: ${vocallabsWaitingLabel(account).toLowerCase()}.`
        );
      }
      resetForm();
      await load();
    } catch (err) {
      setError(getApiErrorMessage(err, "Unable to save the account."));
    } finally {
      setSaving(false);
    }
  }

  async function runFor(id: string, fallback: string, action: () => Promise<void>) {
    setBusyId(id);
    setError(null);
    setMessage(null);
    try {
      await action();
    } catch (err) {
      setError(getApiErrorMessage(err, fallback));
    } finally {
      setBusyId(null);
    }
  }

  function handleBalance(row: VocallabsAccountRow) {
    void runFor(row.id, "Unable to read the balance.", async () => {
      const { balance } = await adminApi.getVocallabsAccountBalance(row.id);
      setBalances((current) => ({
        ...current,
        [row.id]: balance === null ? "Unavailable" : balance.toLocaleString("en-IN"),
      }));
    });
  }

  function handleCallbacks(row: VocallabsAccountRow) {
    void runFor(row.id, "Unable to set up callbacks.", async () => {
      const result = await adminApi.setUpVocallabsAccountCallbacks(row.id);
      const parts = [
        `${result.updated} agent${result.updated === 1 ? "" : "s"} updated`,
        `${result.alreadySet} already set`,
      ];
      if (result.keptOwnUrl.length) {
        parts.push(`left unchanged (own URL): ${result.keptOwnUrl.join(", ")}`);
      }
      if (result.failed.length) parts.push(`failed: ${result.failed.join(", ")}`);
      setMessage(`Callbacks for ${row.email}: ${parts.join(" · ")}.`);
      await load();
    });
  }

  function handleAttach(row: VocallabsAccountRow) {
    if (
      !window.confirm(
        `Attach ${row.organisation || row.email}'s old campaigns to this calling account? Only campaigns that exist in this calling account are attached.`
      )
    ) {
      return;
    }
    void runFor(row.id, "Unable to attach old campaigns.", async () => {
      const result = await adminApi.attachVocallabsAccountCampaigns(row.id);
      const attached = result.attached
        ? `Attached ${result.attached} old campaign${result.attached === 1 ? "" : "s"} for ${row.email}.`
        : `No old campaigns to attach for ${row.email}.`;
      const skipped = result.skipped
        ? ` ${result.skipped} left out because ${result.skipped === 1 ? "it is" : "they are"} not in this calling account.`
        : "";
      setMessage(attached + skipped);
    });
  }

  function handleLink(row: VocallabsAccountRow) {
    const target = row.linkTarget;
    if (!target) return;
    const name = target.organisation || target.organizationId;
    if (
      !window.confirm(
        `Link this account to ${name}? ${row.email} is a member, not the owner. Everyone in ${name} will use this account's agents and calling credits.`
      )
    ) {
      return;
    }
    void runFor(row.id, "Unable to link the account.", async () => {
      await adminApi.linkVocallabsAccount(row.id, { organizationId: target.organizationId });
      setMessage(`${row.email} is linked to ${name}.`);
      await load();
    });
  }

  function handleRemove(row: VocallabsAccountRow) {
    if (
      !window.confirm(
        `Remove the calling account for ${row.email}? ${row.organisation || "The client"} can no longer place calls. Existing campaigns and results stay in Huntlo as view-only. Campaigns already running are not stopped, and their new results will not reach Huntlo.`
      )
    ) {
      return;
    }
    void runFor(row.id, "Unable to remove the account.", async () => {
      const { campaignsDetached } = await adminApi.removeVocallabsAccount(row.id);
      setMessage(
        campaignsDetached
          ? `Account removed for ${row.email}. ${campaignsDetached} campaign${campaignsDetached === 1 ? " is" : "s are"} now view-only.`
          : `Account removed for ${row.email}.`
      );
      if (editing?.id === row.id) resetForm();
      await load();
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Client accounts
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            Link each client to their own calling account. Calls use that account&apos;s credits.
            An organisation without an account cannot place calls.
          </p>
        </div>
        <Button type="button" variant="outline" size="sm" onClick={() => void load()}>
          <RefreshCw className="size-4" />
          Refresh
        </Button>
      </div>

      {error ? (
        <p className="rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">
          {error}
        </p>
      ) : null}
      {message ? (
        <p className="rounded-md border border-border bg-muted/40 px-3 py-2 text-sm text-foreground">
          {message}
        </p>
      ) : null}

      <form onSubmit={handleSubmit} className="space-y-3 rounded-lg border border-border p-4">
        <h2 className="text-sm font-semibold text-foreground">
          {editing ? `Replace keys for ${editing.email}` : "Add account"}
        </h2>
        <p className="text-sm text-muted-foreground">
          {editing
            ? "Paste the new keys from the same voice.huntlo.ai account."
            : "Enter the client's voice.huntlo.ai details, then choose the huntlo.ai account they belong to. The two emails can be different."}
        </p>
        <h3 className="text-sm font-medium text-foreground">
          {editing ? "voice.huntlo.ai account" : "1. voice.huntlo.ai account"}
        </h3>
        <div className="grid gap-3 md:grid-cols-3">
          <div className="space-y-1.5">
            <Label htmlFor="vocallabs-account-voice-email">voice.huntlo.ai email</Label>
            <Input
              id="vocallabs-account-voice-email"
              type="email"
              required={!editing}
              autoComplete="off"
              value={form.voiceEmail}
              onChange={(event) =>
                setForm((current) => ({ ...current, voiceEmail: event.target.value }))
              }
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="vocallabs-account-client-id">Client ID</Label>
            <Input
              id="vocallabs-account-client-id"
              required
              autoComplete="off"
              value={form.clientId}
              onChange={(event) =>
                setForm((current) => ({ ...current, clientId: event.target.value }))
              }
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="vocallabs-account-client-secret">Client Secret</Label>
            <Input
              id="vocallabs-account-client-secret"
              type="password"
              required
              autoComplete="new-password"
              value={form.clientSecret}
              onChange={(event) =>
                setForm((current) => ({ ...current, clientSecret: event.target.value }))
              }
            />
          </div>
        </div>
        {editing ? null : (
          <>
            <h3 className="pt-2 text-sm font-medium text-foreground">
              2. Match to huntlo.ai account
            </h3>
            <div className="max-w-xl space-y-1.5">
              <Label htmlFor="vocallabs-account-email">huntlo.ai account</Label>
              <HuntloAccountPicker
                id="vocallabs-account-email"
                value={form.email}
                selected={formUser}
                takenOrganizationIds={takenOrganizationIds}
                onChange={(email, user) => {
                  setForm((current) => ({ ...current, email }));
                  setFormUser(user);
                }}
              />
              {form.email ? null : (
                <p className="text-xs text-muted-foreground">
                  Leave this empty to add the account now and match it later.
                </p>
              )}
            </div>
          </>
        )}
        <div className="flex gap-2">
          <Button type="submit" size="sm" disabled={saving}>
            {saving ? "Checking keys…" : editing ? "Update keys" : "Add account"}
          </Button>
          {editing ? (
            <Button type="button" variant="outline" size="sm" onClick={resetForm}>
              Cancel
            </Button>
          ) : null}
        </div>
      </form>

      {loading ? (
        <div className="space-y-3">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-32 w-full" />
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full min-w-[880px] text-left text-sm">
            <thead className="border-b border-border bg-muted/40 text-xs text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">Client</th>
                <th className="px-3 py-2 font-medium">Status</th>
                <th className="px-3 py-2 font-medium">Balance</th>
                <th className="px-3 py-2 font-medium">Callbacks</th>
                <th className="px-3 py-2 font-medium">Last sync</th>
                <th className="px-3 py-2 font-medium" />
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-3 py-8 text-center text-muted-foreground">
                    No calling accounts yet. Add one before an organisation can place calls.
                  </td>
                </tr>
              ) : (
                rows.map((row) => (
                  <tr key={row.id} className="border-b border-border align-top last:border-0">
                    <td className="px-3 py-2">
                      <div className="font-medium">{row.email}</div>
                      {row.voiceEmail ? (
                        <div className="text-xs text-muted-foreground">
                          {row.voiceEmail === row.email && row.status === "waiting"
                            ? "voice.huntlo.ai email"
                            : `voice.huntlo.ai: ${row.voiceEmail}`}
                        </div>
                      ) : null}
                      <div className="font-mono text-xs text-muted-foreground">
                        Client ID {row.clientIdHint}
                      </div>
                    </td>
                    <td className="px-3 py-2">
                      {row.status === "linked" ? (
                        <>
                          <span className="text-emerald-700">Linked</span>
                          <div className="text-xs text-muted-foreground">
                            {row.organisation || row.organizationId}
                          </div>
                        </>
                      ) : (
                        <>
                          <span className="text-muted-foreground">{vocallabsWaitingLabel(row)}</span>
                          {row.linkTarget ? (
                            <div className="max-w-xs text-xs text-muted-foreground">
                              Not the owner of{" "}
                              {row.linkTarget.organisation || row.linkTarget.organizationId}
                            </div>
                          ) : null}
                        </>
                      )}
                    </td>
                    <td className="px-3 py-2">
                      {balances[row.id] ?? (
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          disabled={busyId === row.id}
                          onClick={() => handleBalance(row)}
                        >
                          Check
                        </Button>
                      )}
                    </td>
                    <td className="px-3 py-2">
                      {row.callbackApplied ? (
                        <span className="text-emerald-700">Set up</span>
                      ) : (
                        <span className="text-muted-foreground">Not set up</span>
                      )}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      <div>{formatWhen(row.lastSyncedAt)}</div>
                      {row.lastSyncError ? (
                        <div className="max-w-xs text-xs text-destructive">{row.lastSyncError}</div>
                      ) : null}
                    </td>
                    <td className="px-3 py-2">
                      <div className="flex flex-wrap justify-end gap-2">
                        {row.linkTarget ? (
                          <Button
                            type="button"
                            size="sm"
                            disabled={busyId === row.id}
                            onClick={() => handleLink(row)}
                          >
                            Link to {row.linkTarget.organisation || "organisation"}
                          </Button>
                        ) : null}
                        {row.status === "waiting" ? (
                          <Button
                            type="button"
                            variant={row.linkTarget ? "outline" : "default"}
                            size="sm"
                            disabled={busyId === row.id}
                            onClick={() => openMatch(row)}
                          >
                            Match Huntlo account
                          </Button>
                        ) : null}
                        <Button
                          type="button"
                          size="sm"
                          disabled={busyId === row.id}
                          onClick={() => handleCallbacks(row)}
                        >
                          Set up callbacks
                        </Button>
                        {row.status === "linked" ? (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            disabled={busyId === row.id}
                            onClick={() => handleAttach(row)}
                          >
                            Attach old campaigns
                          </Button>
                        ) : null}
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          disabled={busyId === row.id}
                          onClick={() => {
                            setEditing(row);
                            setFormUser(null);
                            setForm({ ...EMPTY_FORM, voiceEmail: row.voiceEmail });
                          }}
                        >
                          Replace keys
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          disabled={busyId === row.id}
                          onClick={() => handleRemove(row)}
                        >
                          Remove
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      <Dialog
        open={Boolean(matching)}
        onOpenChange={(open) => {
          if (!open && !matchSaving) setMatching(null);
        }}
      >
        <DialogContent className="sm:max-w-md">
          <form onSubmit={handleMatch} className="grid gap-4">
            <DialogHeader>
              <DialogTitle>Match Huntlo account</DialogTitle>
              <DialogDescription>
                Choose the Huntlo account that uses Client ID {matching?.clientIdHint}, added as{" "}
                {matching?.email}.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-1.5">
              <Label htmlFor="vocallabs-match-account">Huntlo account</Label>
              <HuntloAccountPicker
                id="vocallabs-match-account"
                value={match.query}
                selected={match.user}
                takenOrganizationIds={takenOrganizationIds}
                onChange={(query, user) => setMatch({ query, user })}
              />
            </div>
            {matchError ? (
              <p role="alert" className="text-sm text-destructive">
                {matchError}
              </p>
            ) : null}
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                disabled={matchSaving}
                onClick={() => setMatching(null)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={matchSaving || !match.user}>
                {matchSaving ? "Matching…" : "Match account"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
