"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { ROLE_CONFIGS, ROLE_ORDER, type UserRole } from "@/lib/roles";

interface NavbarProps {
  activeRole?: UserRole;
}

type NavMenuKey = "portals" | "workflows" | null;

const LOGIN_DROPDOWN_LABELS: Record<UserRole, string> = {
  company: "Login as Company",
  professor: "Login as Professor",
  student: "Login as Student",
};

export function Navbar({ activeRole }: NavbarProps) {
  const [openMenu, setOpenMenu] = useState<NavMenuKey>(null);
  const [loginOpen, setLoginOpen] = useState(false);
  const loginRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        loginRef.current &&
        !loginRef.current.contains(event.target as Node)
      ) {
        setLoginOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setLoginOpen(false);
        setOpenMenu(null);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div
      className="sticky top-3 z-50 w-full px-4 sm:px-6 lg:px-10 pointer-events-none"
      onMouseLeave={() => setOpenMenu(null)}
    >
      <header className="pointer-events-auto glass-header w-full rounded-[20px] transition-all duration-200">
        {/* Main Header Bar */}
        <div className="flex w-full items-center justify-between gap-3 px-5 py-3 sm:px-6">
          {/* Left: Wordmark + Portals / Workflows Nav */}
          <div className="flex items-center gap-6 lg:gap-8">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 focus:outline-none"
              aria-label="ProjectBridge Home"
            >
              <span className="text-[20px] sm:text-[22px] font-bold tracking-tight text-white">
                Project
              </span>
              <span className="inline-flex items-center justify-center rounded-[5px] bg-[#ff6b2c] px-1.5 py-0.5 text-[18px] sm:text-[20px] font-bold leading-none text-white shadow-[0_0_18px_rgba(255,107,44,0.45)]">
                Bridge
              </span>
            </Link>

            <nav
              aria-label="Primary sections"
              className="hidden md:flex items-center gap-1"
            >
              <button
                type="button"
                onMouseEnter={() => setOpenMenu("portals")}
                onClick={() =>
                  setOpenMenu((prev) => (prev === "portals" ? null : "portals"))
                }
                className={`rounded-full px-3.5 py-1.5 text-[14px] font-medium transition-colors cursor-pointer ${
                  openMenu === "portals"
                    ? "bg-white/14 text-white"
                    : "text-white/70 hover:bg-white/8 hover:text-white"
                }`}
              >
                Portals
              </button>
              <button
                type="button"
                onMouseEnter={() => setOpenMenu("workflows")}
                onClick={() =>
                  setOpenMenu((prev) =>
                    prev === "workflows" ? null : "workflows"
                  )
                }
                className={`rounded-full px-3.5 py-1.5 text-[14px] font-medium transition-colors cursor-pointer ${
                  openMenu === "workflows"
                    ? "bg-white/14 text-white"
                    : "text-white/70 hover:bg-white/8 hover:text-white"
                }`}
              >
                Workflows
              </button>
            </nav>
          </div>

          {/* Right: Glossy Login Button + Role Dropdown */}
          <div ref={loginRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setOpenMenu(null);
                setLoginOpen((prev) => !prev);
              }}
              aria-expanded={loginOpen}
              aria-haspopup="menu"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[14px] font-semibold leading-none text-[#0c0c0c] shadow-[0_0_24px_rgba(255,255,255,0.2)] transition-all hover:bg-white/90 cursor-pointer"
            >
              <span>Login</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-150 ${
                  loginOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {loginOpen && (
              <div
                role="menu"
                aria-label="Choose login role"
                className="absolute right-0 top-12 w-60 rounded-[16px] border border-white/15 bg-[#141414]/95 backdrop-blur-2xl p-2 shadow-[0_20px_50px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.12)]"
              >
                <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-white/45">
                  Select Portal
                </p>
                <div className="mt-1 space-y-1">
                  {ROLE_ORDER.map((roleId) => {
                    const role = ROLE_CONFIGS[roleId];
                    const isActive = activeRole === roleId;
                    return (
                      <Link
                        key={role.id}
                        role="menuitem"
                        href={`/login?role=${role.id}`}
                        onClick={() => setLoginOpen(false)}
                        className={`flex items-center justify-between rounded-[10px] px-3 py-2.5 text-[14px] font-medium transition-colors ${
                          isActive
                            ? "bg-[#ff6b2c]/15 text-[#ff6b2c] font-semibold"
                            : "text-white/90 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        <span>{LOGIN_DROPDOWN_LABELS[role.id]}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#ff6b2c]" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Expanding Glass Header Card Drawer */}
        {openMenu && (
          <div className="border-t border-white/10 px-5 py-6 sm:px-6">
            {openMenu === "portals" ? (
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-9">
                  <Link
                    href="/login?role=company"
                    onClick={() => setOpenMenu(null)}
                    className="group flex flex-col justify-between rounded-[14px] border border-[#ff6b2c]/40 bg-gradient-to-br from-[#ff6b2c]/25 to-[#ff6b2c]/5 p-5 text-white transition-transform hover:-translate-y-0.5"
                  >
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#ff8f5c]">
                        Industry Partner
                      </span>
                      <p className="mt-2 font-editorial text-[20px] leading-snug">
                        Company Portal &amp; Problem Statements
                      </p>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-semibold text-white">
                      Sign in as Company
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>

                  <Link
                    href="/login?role=professor"
                    onClick={() => setOpenMenu(null)}
                    className="group glass-surface flex flex-col justify-between rounded-[14px] p-5 text-white transition-transform hover:-translate-y-0.5"
                  >
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-white/55">
                        Faculty &amp; Mentor
                      </span>
                      <p className="mt-2 font-editorial text-[20px] leading-snug">
                        Professor Supervision &amp; Endorsements
                      </p>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-semibold text-white/90">
                      Login as Professor
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>

                  <Link
                    href="/login?role=student"
                    onClick={() => setOpenMenu(null)}
                    className="group glass-surface flex flex-col justify-between rounded-[14px] p-5 text-white transition-transform hover:-translate-y-0.5"
                  >
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-white/55">
                        Student Builder
                      </span>
                      <p className="mt-2 font-editorial text-[20px] leading-snug">
                        Team Formation &amp; Live Builds
                      </p>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#ff6b2c]">
                      Login as Student
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </div>

                <div className="glass-surface flex flex-col justify-between rounded-[14px] p-5 lg:col-span-3">
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-wider text-white/50">
                      Quick Access
                    </p>
                    <ul className="mt-3 space-y-2 text-[13px] font-medium text-white/85">
                      <li>
                        <Link
                          href="/company/dashboard"
                          onClick={() => setOpenMenu(null)}
                          className="hover:text-[#ff6b2c]"
                        >
                          Company Dashboard
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/mentor/dashboard"
                          onClick={() => setOpenMenu(null)}
                          className="hover:text-[#ff6b2c]"
                        >
                          Professor Dashboard
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/student/dashboard"
                          onClick={() => setOpenMenu(null)}
                          className="hover:text-[#ff6b2c]"
                        >
                          Student Dashboard
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
                {[
                  {
                    step: "01",
                    title: "Problem Upload",
                    desc: "Companies publish headings, specs, and PDF briefs.",
                  },
                  {
                    step: "02",
                    title: "Professor Assignment",
                    desc: "Faculty mentors claim and supervise problem tracks.",
                  },
                  {
                    step: "03",
                    title: "Team Matching",
                    desc: "Student squads form and take ownership of builds.",
                  },
                  {
                    step: "04",
                    title: "Milestone Delivery",
                    desc: "5-stage ticked progress bar tracks delivery to completion.",
                  },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="glass-surface rounded-[12px] p-4"
                  >
                    <span className="text-[11px] font-bold text-[#ff6b2c]">
                      STEP {item.step}
                    </span>
                    <p className="mt-1 font-editorial text-[17px] text-white">
                      {item.title}
                    </p>
                    <p className="mt-1 text-[12px] text-white/60">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </header>
    </div>
  );
}
