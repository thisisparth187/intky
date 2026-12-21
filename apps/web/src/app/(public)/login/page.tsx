import React, { Suspense } from "react";
import { Navbar } from "@/components/ui/Navbar";
import { LoginFormCard } from "@/components/auth/LoginFormCard";
import { parseRole } from "@/lib/roles";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ role?: string | string[] }>;
}) {
  const resolved = await searchParams;
  const activeRole = parseRole(resolved.role);

  return (
    <div className="min-h-screen flex flex-col bg-[#0c0c0c] bg-[radial-gradient(ellipse_75%_45%_at_50%_0%,rgba(255,107,44,0.12),transparent)]">
      <Navbar activeRole={activeRole} />

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <Suspense
          fallback={
            <div className="glass-surface w-full max-w-[400px] rounded-2xl p-8">
              <div className="h-7 w-48 animate-pulse rounded bg-white/10 mb-3" />
              <div className="h-10 w-full animate-pulse rounded bg-white/5 mb-3" />
              <div className="h-10 w-full animate-pulse rounded bg-white/5" />
            </div>
          }
        >
          <LoginFormCard />
        </Suspense>
      </main>
    </div>
  );
}
