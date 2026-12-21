"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import type { CompanyProfile } from "./types";

interface CompanyHeaderProps {
  profile: CompanyProfile;
  onOpenProfileModal?: () => void;
}

const NAV_ITEMS = [
  { label: "Dashboard", href: "/company/dashboard" },
  { label: "Problems", href: "/company/problems" },
  { label: "Shortlist", href: "/company/shortlist" },
];

export function CompanyHeader({
  profile,
  onOpenProfileModal,
}: CompanyHeaderProps) {
  const pathname = usePathname();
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

  const initials = (profile.companyName || "Company")
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <div className="sticky top-3 z-50 w-full px-4 sm:px-6 lg:px-10 pointer-events-none">
      <header className="pointer-events-auto glass-header w-full rounded-[20px]">
        <div className="flex w-full items-center justify-between gap-4 px-5 py-3 sm:px-6">
          {/* Left: Brand + Company Portal Nav */}
          <div className="flex items-center gap-6 lg:gap-8">
            <Link
              href="/company/dashboard"
              className="inline-flex items-center gap-1.5 focus:outline-none"
            >
              <span className="text-[20px] sm:text-[22px] font-bold tracking-tight text-white">
                Project
              </span>
              <span className="inline-flex items-center justify-center rounded-[4px] bg-[#ff6b2c] px-1.5 py-0.5 text-[18px] sm:text-[20px] font-bold leading-none text-white shadow-[0_0_20px_rgba(255,107,44,0.28)]">
                Bridge
              </span>
            </Link>

            <nav
              aria-label="Company navigation"
              className="hidden md:flex items-center gap-1"
            >
              {NAV_ITEMS.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`rounded-full px-3.5 py-1.5 text-[14px] font-medium transition-colors ${
                      active
                        ? "bg-white/12 text-white"
                        : "text-white/70 hover:bg-white/8 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Top-Right Corner: Company Profile Dropdown Pill */}
          <div ref={menuRef} className="relative flex items-center">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] py-1 pl-1.5 pr-3.5 text-left transition-colors hover:bg-white/[0.12] cursor-pointer"
              aria-expanded={menuOpen}
              aria-label="Company profile menu"
            >
              {profile.logoDataUrl ? (
                <img
                  src={profile.logoDataUrl}
                  alt={profile.companyName}
                  className="h-8 w-8 rounded-full object-cover border border-white/15"
                />
              ) : (
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ff6b2c] text-[12px] font-bold text-white shadow-[0_0_20px_rgba(255,107,44,0.28)]">
                  {initials || "CO"}
                </span>
              )}
              <div className="hidden sm:block leading-tight">
                <p className="max-w-[160px] truncate text-[13px] font-semibold text-white">
                  {profile.companyName || "Company Profile"}
                </p>
                <p className="max-w-[160px] truncate text-[11px] text-white/50">
                  {profile.address || "Add company location"}
                </p>
              </div>
              <ChevronDown
                className={`h-4 w-4 text-white/60 transition-transform duration-150 ${
                  menuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {menuOpen && (
              <div className="absolute right-0 top-12 w-72 rounded-2xl border border-white/15 bg-[#141414]/95 p-4 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.75)]">
                <div className="flex items-center gap-3 pb-3 border-b border-white/10">
                  {profile.logoDataUrl ? (
                    <img
                      src={profile.logoDataUrl}
                      alt={profile.companyName}
                      className="h-11 w-11 rounded-full object-cover border border-white/15"
                    />
                  ) : (
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#ff6b2c] text-[14px] font-bold text-white shadow-[0_0_20px_rgba(255,107,44,0.28)]">
                      {initials || "CO"}
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-[14px] font-semibold text-white">
                      {profile.companyName}
                    </p>
                    <p className="truncate text-[12px] text-white/75">
                      {profile.contactEmail}
                    </p>
                    <p className="truncate text-[11px] text-white/50">
                      {profile.address}
                    </p>
                  </div>
                </div>

                <div className="pt-3 flex flex-col gap-1.5">
                  {onOpenProfileModal && (
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onOpenProfileModal();
                      }}
                      className="w-full rounded-full bg-[#ff6b2c] px-4 py-2 text-[13px] font-semibold text-white shadow-[0_0_20px_rgba(255,107,44,0.28)] transition-colors hover:bg-[#e55619] cursor-pointer"
                    >
                      Edit Company Profile &amp; Logo
                    </button>
                  )}
                  <Link
                    href="/company/profile"
                    onClick={() => setMenuOpen(false)}
                    className="w-full rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-center text-[13px] font-semibold text-white transition-colors hover:bg-white/[0.12]"
                  >
                    Open Full Profile Page
                  </Link>
                  <Link
                    href="/"
                    onClick={() => setMenuOpen(false)}
                    className="mt-1 px-2 py-1 text-center text-[12px] font-medium text-white/50 transition-colors hover:text-[#ff6b2c]"
                  >
                    Switch Portal / Sign Out
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>
    </div>
  );
}
