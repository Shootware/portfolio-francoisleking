"use client";

import { AdminProviders } from "@/components/admin/AdminProviders";
import { useTheme } from "next-themes";
import { useEffect, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter, usePathname } from "next/navigation";
import type { Session } from "@supabase/supabase-js";

// Use system font stack for admin (avoids Google Fonts network issues)
const adminFont = {
  variable: "--font-admin",
  className: "font-sans",
};

export function AdminClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mounted, setMounted] = useState(false);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const { setTheme } = useTheme();
  const router = useRouter();
  const pathname = usePathname();

  // Keep one browser client for the lifetime of the layout.
  // Recreating it on every render retriggers the auth effect indefinitely.
  const supabase = useMemo(() => createClient(), []);

  // Check session on mount and on auth state changes
  useEffect(() => {
    if (pathname === "/admin/login") {
      setLoading(false);
      return;
    }

    const checkSession = async () => {
      const result = await Promise.race([
        supabase.auth.getSession(),
        new Promise<{ data: { session: null } }>((resolve) => {
          window.setTimeout(() => resolve({ data: { session: null } }), 4000);
        }),
      ]);

      setSession(result.data.session);
      setLoading(false);
    };

    checkSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
        if (!session && pathname !== "/admin/login") {
          router.push("/admin/login");
        }
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, [pathname, router, supabase]);

  // Admin uses a dedicated light workspace theme.
  useEffect(() => {
    setMounted(true);
    setTheme("light");
    document.documentElement.classList.remove("dark");
    document.documentElement.classList.add("light");
  }, [setTheme]);

  if (!mounted || loading) {
    return (
      <div className={`${adminFont.variable} min-h-screen bg-[var(--admin-bg)] text-[var(--admin-text)] antialiased flex items-center justify-center`}>
        <div className="flex w-full max-w-sm flex-col items-center gap-5 px-6 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--admin-accent-light)]">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-[var(--admin-border)] border-t-[var(--admin-accent)]" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[var(--admin-text)]">Chargement de l'administration</p>
            <p className="mt-1 text-xs text-[var(--admin-text-muted)]">Vérification de la session sécurisée…</p>
          </div>
        </div>
      </div>
    );
  }

  // Session is checked by middleware, but we also guard here for defense in depth
  if (!session && pathname !== "/admin/login") {
    return null; // Middleware will redirect
  }

  return (
    <div className={`${adminFont.variable} min-h-screen bg-[var(--admin-bg)] text-[var(--admin-text)] antialiased`}>
      <AdminProviders>{children}</AdminProviders>
    </div>
  );
}
