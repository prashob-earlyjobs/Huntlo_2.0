"use client";

import { useEffect, useState } from "react";

import { Input } from "@/components/ui/input";
import { adminApi, getApiErrorMessage, type AdminUser } from "@/lib/api";

const MIN_QUERY = 2;
const MAX_RESULTS = 8;

type SearchResult = { query: string; users: AdminUser[]; error: string | null };

type HuntloAccountPickerProps = {
  id: string;
  /** Text in the box: a search, or the email of the picked account. */
  value: string;
  selected: AdminUser | null;
  /** Organisations that already have a calling account and cannot take another. */
  takenOrganizationIds: ReadonlySet<string>;
  onChange: (value: string, selected: AdminUser | null) => void;
};

/** Finds a huntlo.ai account by email, name or organisation. */
export function HuntloAccountPicker({
  id,
  value,
  selected,
  takenOrganizationIds,
  onChange,
}: HuntloAccountPickerProps) {
  const [result, setResult] = useState<SearchResult | null>(null);
  const query = selected ? "" : value.trim();
  const searching = query.length >= MIN_QUERY;

  useEffect(() => {
    if (!searching) return;
    let cancelled = false;
    const timer = window.setTimeout(() => {
      adminApi
        .listUsers({ q: query, limit: MAX_RESULTS })
        .then((page) => {
          if (!cancelled) setResult({ query, users: page.items, error: null });
        })
        .catch((err) => {
          if (cancelled) return;
          const error = getApiErrorMessage(err, "Could not search Huntlo accounts.");
          setResult({ query, users: [], error });
        });
    }, 300);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [query, searching]);

  const current = searching && result?.query === query ? result : null;

  return (
    <div className="space-y-1.5">
      <Input
        id={id}
        type="email"
        autoComplete="off"
        placeholder="Search email, name or organisation"
        value={value}
        onChange={(event) => onChange(event.target.value, null)}
      />
      {selected ? (
        <p className="text-xs text-muted-foreground">
          Links to <span className="font-medium text-foreground">{selected.organisation}</span>.
          Everyone there will use this account&apos;s agents and calling credits.
        </p>
      ) : null}
      {searching ? (
        <div className="max-h-56 overflow-y-auto rounded-md border border-border">
          {!current ? (
            <p className="px-3 py-2 text-xs text-muted-foreground">Searching…</p>
          ) : current.error ? (
            <p role="alert" className="px-3 py-2 text-xs text-destructive">
              {current.error}
            </p>
          ) : current.users.length === 0 ? (
            <p className="px-3 py-2 text-xs text-muted-foreground">No Huntlo account found.</p>
          ) : (
            <ul>
              {current.users.map((user) => {
                const taken = takenOrganizationIds.has(user.organizationId ?? "");
                return (
                  <li key={user.id} className="border-b border-border last:border-0">
                    <button
                      type="button"
                      disabled={taken || !user.organizationId}
                      onClick={() => onChange(user.email, user)}
                      className="w-full px-3 py-2 text-left text-sm hover:bg-muted focus-visible:bg-muted focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <span className="block truncate font-medium">{user.email}</span>
                      <span className="block truncate text-xs text-muted-foreground">
                        {user.name} · {user.organisation} · {user.role}
                        {user.status !== "Active" ? ` · ${user.status}` : ""}
                        {taken ? " · Already has a calling account" : ""}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      ) : null}
    </div>
  );
}
