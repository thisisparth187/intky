"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { useStudentWorkspace } from "./store";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/student/dashboard" },
  { label: "Recommendations", href: "/student/recommendations" },
];

export function StudentPortalHeader() {
  const pathname = usePathname();
  const { profile } = useStudentWorkspace();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const initials = (profile.fullName || "Student")
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <div className="sticky top-3 z-50 w-full px-4 sm:px-6 lg:px-10 pointer-events-none">
      <header className="pointer-events-auto glass-header w-full rounded-[20px]">
        <div className="flex w-full items-center justify-between gap-4 px-5 py-3 sm:px-6">
          <div className="flex items-center gap-6">
            <Link
              href="/student/dashboard"
              className="inline-flex items-center gap-1.5 focus:outline-none"
            >
              <span className="font-editorial text-[20px] sm:text-[22px] font-bold tracking-tight text-white">
                Project
              </span>
              <span className="inline-flex items-center justify-center rounded-[4px] bg-[#ff6b2c] px-1.5 py-0.5 text-[18px] sm:text-[20px] font-bold leading-none text-white shadow-[0_0_18px_rgba(255,107,44,0.45)]">
                Bridge
              </span>
            </Link>

            <nav
              aria-label="Student portal navigation"
              className="hidden md:flex items-center gap-1"
            >
              {NAV_ITEMS.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-colors ${
                      active
                        ? "bg-white/12 text-white"
                        : "text-white/70 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Top-Right Student Profile Dropdown */}
          <div ref={menuRef} className="relative flex items-center">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label="Student profile menu"
              className="flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] py-1 pl-1.5 pr-3.5 text-left transition-colors hover:border-white/25 hover:bg-white/[0.12] cursor-pointer"
            >
              {profile.avatarDataUrl ? (
                <img
                  src={profile.avatarDataUrl}
                  alt={profile.fullName}
                  className="h-8 w-8 rounded-full object-cover border border-white/20"
                />
              ) : (
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ff6b2c] text-[12px] font-bold text-white">
                  {initials || "ST"}
                </span>
              )}
              <div className="hidden sm:block leading-tight">
                <p className="max-w-[150px] truncate text-[13px] font-semibold text-white">
                  {profile.fullName || "Student Profile"}
                </p>
                <p className="max-w-[150px] truncate text-[11px] text-white/55">
                  {profile.university || "Student Portal"}
                </p>
              </div>
              <ChevronDown
                className={`h-4 w-4 text-white/60 transition-transform duration-150 ${
                  menuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {menuOpen && (
              <div className="absolute right-0 top-12 w-72 rounded-[16px] border border-white/15 bg-[#141414]/95 backdrop-blur-2xl p-4 shadow-[0_20px_50px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.12)]">
                <div className="flex items-center gap-3 pb-3 border-b border-white/10">
                  {profile.avatarDataUrl ? (
                    <img
                      src={profile.avatarDataUrl}
                      alt={profile.fullName}
                      className="h-11 w-11 rounded-full object-cover border border-white/20"
                    />
                  ) : (
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#ff6b2c] text-[14px] font-bold text-white">
                      {initials || "ST"}
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-[14px] font-semibold text-white">
                      {profile.fullName}
                    </p>
                    <p className="truncate text-[12px] text-white/60">
                      {profile.email}
                    </p>
                    <p className="truncate text-[11px] text-[#ff6b2c]">
                      {profile.aiAnalysisStatus === "queued"
                        ? "LinkedIn & GitHub AI-ready"
                        : "Profile pending AI links"}
                    </p>
                  </div>
                </div>

                <div className="pt-3 flex flex-col gap-1.5">
                  <Link
                    href="/student/profile"
                    onClick={() => setMenuOpen(false)}
                    className="w-full rounded-full bg-[#ff6b2c] px-4 py-2 text-center text-[13px] font-semibold text-white transition-colors hover:bg-[#e55619]"
                  >
                    Open Student Profile
                  </Link>
                  <Link
                    href="/"
                    onClick={() => setMenuOpen(false)}
                    className="mt-1 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-center text-[12px] font-semibold text-white/80 transition-colors hover:border-[#ff6b2c]/50 hover:text-white"
                  >
                    Sign Out
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Mobile navigation strip */}
        <nav
          aria-label="Student portal mobile navigation"
          className="flex md:hidden items-center gap-1 overflow-x-auto border-t border-white/10 px-5 py-2"
        >
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`shrink-0 rounded-full px-3 py-1 text-[12px] font-semibold transition-colors ${
                  active
                    ? "bg-white/12 text-white"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </header>
    </div>
  );
}
