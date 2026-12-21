import React from "react";
import { useSearchParams } from "react-router-dom";
import { Navbar } from "@/components/ui/Navbar";
import { LoginFormCard } from "@/components/auth/LoginFormCard";
import { parseRole } from "@/lib/roles";

export default function LoginPage() {
  const [searchParams] = useSearchParams();
  const roleParam = searchParams.get("role") ?? undefined;
  const activeRole = parseRole(roleParam);

  return (
    <div className="min-h-screen flex flex-col bg-[#0c0c0c] bg-[radial-gradient(ellipse_75%_45%_at_50%_0%,rgba(255,107,44,0.12),transparent)]">
      <Navbar activeRole={activeRole} />

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <LoginFormCard />
      </main>
    </div>
  );
}
