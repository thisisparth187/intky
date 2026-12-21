import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { useStudentWorkspace } from "./store";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/student/dashboard" },
  { label: "Recommendations", href: "/student/recommendations" },
];

export function StudentPortalHeader() {
  const { pathname } = useLocation();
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
      <header className="pointer-events-auto w-full rounded-[20px] bg-white/95 backdrop-blur-md border border-[#f2f1f3] shadow-[0_10px_30px_rgba(0,0,0,0.06)]">
        <div className="flex w-full items-center justify-between gap-4 px-5 py-3 sm:px-6">
          <div className="flex items-center gap-6">
            <Link
              to="/student/dashboard"
              className="inline-flex items-center gap-1.5 focus:outline-none"
            >
              <span className="font-display text-[20px] sm:text-[22px] font-bold tracking-tight text-[#19171c]">
                Intk
              </span>
              <span className="inline-flex items-center justify-center rounded-[6px] bg-[#7a40ed] px-1.5 py-0.5 text-[18px] sm:text-[20px] font-bold leading-none text-white">
                Y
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
                    to={item.href}
                    className={`rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-colors ${
                      active
                        ? "bg-[#7a40ed]/10 text-[#7a40ed]"
                        : "text-[#19171c]/70 hover:bg-[#f2f1f3] hover:text-[#19171c]"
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
              className="flex items-center gap-2.5 rounded-full border border-[#d7d7db] bg-[#f2f1f3]/75 py-1 pl-1.5 pr-3.5 text-left transition-colors hover:bg-[#f2f1f3] cursor-pointer"
            >
              {profile.avatarDataUrl ? (
                <img
                  src={profile.avatarDataUrl}
                  alt={profile.fullName}
                  className="h-8 w-8 rounded-full object-cover border border-[#d7d7db]"
                />
              ) : (
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#7a40ed] text-[12px] font-bold text-white">
                  {initials || "ST"}
                </span>
              )}
              <div className="hidden sm:block leading-tight">
                <p className="max-w-[150px] truncate text-[13px] font-semibold text-[#19171c]">
                  {profile.fullName || "Student Profile"}
                </p>
                <p className="max-w-[150px] truncate text-[11px] text-[#6e6e73]">
                  {profile.university || "Student Portal"}
                </p>
              </div>
              <ChevronDown
                className={`h-4 w-4 text-[#6e6e73] transition-transform duration-150 ${
                  menuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {menuOpen && (
              <div className="absolute right-0 top-12 w-72 rounded-[16px] border border-[#d7d7db] bg-white p-4 shadow-[0_20px_50px_rgba(25,23,28,0.12)]">
                <div className="flex items-center gap-3 pb-3 border-b border-[#f2f1f3]">
                  {profile.avatarDataUrl ? (
                    <img
                      src={profile.avatarDataUrl}
                      alt={profile.fullName}
                      className="h-11 w-11 rounded-full object-cover border border-[#d7d7db]"
                    />
                  ) : (
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#7a40ed] text-[14px] font-bold text-white">
                      {initials || "ST"}
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-[14px] font-semibold text-[#19171c]">
                      {profile.fullName}
                    </p>
                    <p className="truncate text-[12px] text-[#6e6e73]">
                      {profile.email}
                    </p>
                    <p className="truncate text-[11px] font-medium text-[#7a40ed]">
                      {profile.aiAnalysisStatus === "queued"
                        ? "LinkedIn & GitHub AI-ready"
                        : "Profile pending AI links"}
                    </p>
                  </div>
                </div>

                <div className="pt-3 flex flex-col gap-1.5">
                  <Link
                    to="/student/profile"
                    onClick={() => setMenuOpen(false)}
                    className="w-full rounded-full bg-[#19171c] px-4 py-2 text-center text-[13px] font-semibold text-white transition-colors hover:bg-[#2d2a32]"
                  >
                    Open Student Profile
                  </Link>
                  <Link
                    to="/"
                    onClick={() => setMenuOpen(false)}
                    className="mt-1 rounded-full border border-[#d7d7db] bg-[#f2f1f3]/70 px-4 py-2 text-center text-[12px] font-semibold text-[#19171c] transition-colors hover:bg-[#f2f1f3]"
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
          className="flex md:hidden items-center gap-1 overflow-x-auto border-t border-[#f2f1f3] px-5 py-2"
        >
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                to={item.href}
                className={`shrink-0 rounded-full px-3 py-1 text-[12px] font-semibold transition-colors ${
                  active
                    ? "bg-[#7a40ed]/10 text-[#7a40ed]"
                    : "text-[#19171c]/70 hover:bg-[#f2f1f3] hover:text-[#19171c]"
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
