"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ROLE_CONFIGS, parseRole, type UserRole } from "@/lib/roles";

const ROLE_DASHBOARD_PATHS: Record<UserRole, string> = {
  company: "/company/dashboard",
  professor: "/mentor/dashboard",
  student: "/student/dashboard",
};

export function LoginFormCard() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const activeRole = parseRole(searchParams.get("role") ?? undefined);

  const [role, setRole] = useState<UserRole>(activeRole);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setRole(activeRole);
    setError(null);
  }, [activeRole]);

  const config = ROLE_CONFIGS[role];

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError(`Please enter a valid ${config.emailLabel.toLowerCase()}.`);
      return;
    }

    if (password.length < 6) {
      setError("Password must be 6 characters or more.");
      return;
    }

    if (typeof window !== "undefined") {
      window.localStorage.setItem(
        "intky_active_session",
        JSON.stringify({ role, email: trimmedEmail })
      );
      // Role cookie for the middleware guard (professor portal = mentor role).
      const cookieRole = role === "professor" ? "mentor" : role;
      document.cookie = `intky_role=${cookieRole}; path=/; max-age=${60 * 60 * 24 * 7}`;
    }

    router.push(ROLE_DASHBOARD_PATHS[role]);
  }

  return (
    <div className="mx-auto w-full max-w-[400px]">
      {/* Glossy dark-glass login card */}
      <div className="glass-surface rounded-2xl p-6 sm:p-8">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ff6b2c]/40 bg-[#ff6b2c]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#ff6b2c]">
          {config.shortLabel} Portal
        </span>

        <h1 className="mt-3 text-[28px] font-normal leading-[1.2] text-white">
          {config.title}
        </h1>
        <p className="mt-1.5 text-[14px] leading-[1.45] text-white/65">
          {config.subtitle}
        </p>

        {error && (
          <div
            role="alert"
            className="mt-4 rounded-lg border border-red-400/35 bg-red-500/10 px-3.5 py-2.5 text-[13px] font-medium text-red-200"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          {/* Email ID */}
          <div>
            <label
              htmlFor="login-email"
              className="block text-[13px] font-medium text-white/80 mb-1.5"
            >
              {config.emailLabel}
            </label>
            <input
              id="login-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError(null);
              }}
              placeholder={config.emailPlaceholder}
              className="w-full rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-[15px] text-white placeholder:text-white/35 focus:border-[#ff6b2c] focus:bg-white/[0.07] focus:outline-none focus:ring-1 focus:ring-[#ff6b2c]"
            />
            <p className="mt-1.5 text-[12px] text-white/45">
              {config.emailHelper}
            </p>
          </div>

          {/* Password with Show/Hide text toggle */}
          <div>
            <label
              htmlFor="login-password"
              className="block text-[13px] font-medium text-white/80 mb-1.5"
            >
              {config.passwordLabel}
            </label>
            <div className="relative">
              <input
                id="login-password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError(null);
                }}
                placeholder={config.passwordPlaceholder}
                className="w-full rounded-lg border border-white/15 bg-white/[0.04] py-2.5 pl-3.5 pr-16 text-[15px] text-white placeholder:text-white/35 focus:border-[#ff6b2c] focus:bg-white/[0.07] focus:outline-none focus:ring-1 focus:ring-[#ff6b2c]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[13px] font-semibold text-[#ff6b2c] hover:bg-[#ff6b2c]/15 rounded-full px-2 py-0.5 cursor-pointer"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {/* Primary Orange Pill Button */}
          <button
            type="submit"
            className="mt-2 w-full rounded-full bg-[#ff6b2c] py-3 text-[15px] font-semibold text-white shadow-[0_0_24px_rgba(255,107,44,0.35)] transition-colors hover:bg-[#e55619] cursor-pointer"
          >
            {config.submitLabel}
          </button>
        </form>
      </div>

      <p className="mt-6 text-center text-[14px] text-white/70">
        Wrong portal?{" "}
        <Link
          href="/"
          className="font-semibold text-[#ff6b2c] hover:underline"
        >
          Back to landing page
        </Link>
      </p>
    </div>
  );
}
