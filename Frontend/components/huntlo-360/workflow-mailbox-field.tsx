"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { Field } from "@/components/outreach/builder-ui";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { integrationsApi, type SafeIntegration } from "@/lib/api";
import { ROUTES } from "@/lib/routes";

const PROVIDER_LABELS: Record<string, string> = {
  gmail: "Gmail",
  outlook: "Outlook",
  "zoho-mail": "Zoho",
  smtp: "SMTP",
};

/** Same statuses the backend accepts when it validates a launch. */
const USABLE_STATUSES = new Set<string>(["connected", "needs_attention"]);

type Mailbox = { value: string; label: string };

function toMailbox(row: SafeIntegration): Mailbox {
  const provider = PROVIDER_LABELS[row.provider] ?? row.provider;
  const identity = row.email || row.connectedIdentity || row.displayName;
  return {
    value: row.id,
    label: identity ? `${provider} · ${identity}` : provider,
  };
}

export function WorkflowMailboxField({
  value,
  onChange,
}: {
  value: string | null;
  onChange: (integrationId: string | null) => void;
}) {
  const [mailboxes, setMailboxes] = useState<Mailbox[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void integrationsApi
      .listRaw()
      .then((data) => {
        if (cancelled) return;
        const usable = (data.integrations || [])
          .filter(
            (row) =>
              row.provider in PROVIDER_LABELS && USABLE_STATUSES.has(row.status)
          )
          .map(toMailbox);
        setMailboxes(usable);
        if (value && !usable.some((mailbox) => mailbox.value === value)) {
          // The saved mailbox is gone, so make the user choose its replacement.
          onChange(null);
        } else if (!value && usable.length === 1) {
          onChange(usable[0]!.value);
        }
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- load once on mount
  }, []);

  return (
    <Field
      label="Send emails from"
      htmlFor="wf-email-mailbox"
      required
      error={
        failed ? "Could not load your mailboxes. Refresh to try again." : null
      }
    >
      {failed ? null : mailboxes === null ? (
        <Skeleton className="h-9 w-full" />
      ) : mailboxes.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          No mailbox is connected.{" "}
          <Link
            href={ROUTES.integrations}
            className="text-foreground underline underline-offset-2"
          >
            Connect a mailbox
          </Link>
        </p>
      ) : (
        <Select
          value={value}
          onValueChange={(next) =>
            onChange(typeof next === "string" ? next : null)
          }
          items={mailboxes}
        >
          <SelectTrigger id="wf-email-mailbox" className="w-full">
            <SelectValue placeholder="Select mailbox" />
          </SelectTrigger>
          <SelectContent>
            {mailboxes.map((mailbox) => (
              <SelectItem key={mailbox.value} value={mailbox.value}>
                {mailbox.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
    </Field>
  );
}
