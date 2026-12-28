"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";

import { BrandLogo } from "@/components/brand/brand-logo";
import { postAuthPath } from "@/lib/auth-redirect";
import { useAuth } from "@/providers/auth-provider";

/**
 * Blocks non–platform-admin users from the admin console (including calling accounts).
 * Session cookie alone is not enough — API already enforces requireAdmin;
 * this keeps the UI from rendering admin surfaces for client logins.
 */
export function AdminAuthGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { sessionState, user, isMockMode } = useAuth();

  const isPlatformAdmin = Boolean(user?.platformAdmin);

  useEffect(() => {
    if (sessionState === "loading") return;

    if (sessionState === "unauthenticated" || sessionState === "expired") {
      const next = encodeURIComponent(pathname);
      router.replace(`/login?next=${next}`);
      return;
    }

    if (sessionState === "authenticated" && !isMockMode && user && !user.platformAdmin) {
      router.replace(postAuthPath(user));
    }
  }, [sessionState, user, pathname, router, isMockMode]);

  if (sessionState === "loading") {
    return (
      <div className="flex min-h-svh items-center justify-center bg-background">
        <div className="space-y-3 text-center">
          <BrandLogo variant="compact" className="mx-auto" />
          <p className="text-sm text-muted-foreground">Checking admin access…</p>
        </div>
      </div>
    );
  }

  if (sessionState === "unauthenticated" || sessionState === "expired") {
    return null;
  }

  if (!isMockMode && user && !isPlatformAdmin) {
    return (
      <div className="flex min-h-svh items-center justify-center bg-background">
        <div className="space-y-3 text-center">
          <BrandLogo variant="compact" className="mx-auto" />
          <p className="text-sm text-muted-foreground">Redirecting…</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
