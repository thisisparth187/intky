import React, { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ROLE_CONFIGS, parseRole, type UserRole } from "@/lib/roles";

const ROLE_DASHBOARD_PATHS: Record<UserRole, string> = {
  company: "/company/dashboard",
  professor: "/mentor/dashboard",
  student: "/student/dashboard",
};

export function LoginFormCard() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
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

    navigate(ROLE_DASHBOARD_PATHS[role]);
  }

  return (
    <div className="mx-auto w-full max-w-[420px]">
      {/* Crisp White Jitter-Style Login Card */}
      <div className="rounded-2xl border border-[#d7d7db] bg-white p-6 sm:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7a40ed]/25 bg-[#7a40ed]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#7a40ed]">
          {config.shortLabel} Portal
        </span>

        <h1 className="mt-3 font-display text-[28px] font-extrabold tracking-[-0.03em] leading-[1.15] text-[#19171c]">
          {config.title}
        </h1>
        <p className="mt-1.5 text-[14px] leading-[1.45] text-[#6e6e73]">
          {config.subtitle}
        </p>

        {error && (
          <div
            role="alert"
            className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-[13px] font-medium text-red-700"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          {/* Email ID */}
          <div>
            <label
              htmlFor="login-email"
              className="block text-[13px] font-medium text-[#19171c] mb-1.5"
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
              className="w-full rounded-xl border border-[#d7d7db] bg-[#f2f1f3] px-3.5 py-2.5 text-[15px] text-[#19171c] placeholder:text-[#97979b] focus:border-[#7a40ed] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7a40ed]/20"
            />
            <p className="mt-1.5 text-[12px] text-[#97979b]">
              {config.emailHelper}
            </p>
          </div>

          {/* Password with Show/Hide text toggle */}
          <div>
            <label
              htmlFor="login-password"
              className="block text-[13px] font-medium text-[#19171c] mb-1.5"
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
                className="w-full rounded-xl border border-[#d7d7db] bg-[#f2f1f3] py-2.5 pl-3.5 pr-16 text-[15px] text-[#19171c] placeholder:text-[#97979b] focus:border-[#7a40ed] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7a40ed]/20"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full px-2.5 py-0.5 text-[13px] font-semibold text-[#7a40ed] transition-colors hover:bg-[#7a40ed]/10 cursor-pointer"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {/* Primary Black Pill Button */}
          <button
            type="submit"
            className="mt-2 w-full rounded-full bg-[#19171c] py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#2d2a32] cursor-pointer"
          >
            {config.submitLabel}
          </button>
        </form>
      </div>

      <p className="mt-6 text-center text-[14px] text-[#6e6e73]">
        Wrong portal?{" "}
        <Link
          to="/"
          className="font-semibold text-[#7a40ed] hover:underline"
        >
          Back to landing page
        </Link>
      </p>
    </div>
  );
}
