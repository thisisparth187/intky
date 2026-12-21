import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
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
      <header className="pointer-events-auto w-full rounded-[20px] border border-[#f2f1f3] bg-white/95 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.06)] transition-all duration-200">
        {/* Main Header Bar */}
        <div className="flex w-full items-center justify-between gap-3 px-5 py-3 sm:px-6">
          {/* Left: Wordmark + Portals / Workflows Nav */}
          <div className="flex items-center gap-6 lg:gap-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 focus:outline-none"
              aria-label="IntkY Home"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[#7a40ed]" />
              <span className="font-display text-[20px] sm:text-[21px] font-extrabold tracking-[-0.04em] text-[#19171c]">
                Intk<span className="text-[#7a40ed]">Y</span>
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
                    ? "bg-[#f2f1f3] text-[#19171c]"
                    : "text-[#6e6e73] hover:bg-[#f2f1f3]/70 hover:text-[#19171c]"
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
                    ? "bg-[#f2f1f3] text-[#19171c]"
                    : "text-[#6e6e73] hover:bg-[#f2f1f3]/70 hover:text-[#19171c]"
                }`}
              >
                Workflows
              </button>
            </nav>
          </div>

          {/* Right: Crisp Black Pill Login Button + Role Dropdown */}
          <div ref={loginRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setOpenMenu(null);
                setLoginOpen((prev) => !prev);
              }}
              aria-expanded={loginOpen}
              aria-haspopup="menu"
              className="inline-flex items-center gap-2 rounded-full bg-[#19171c] px-5 py-2.5 text-[14px] font-semibold leading-none text-white transition-all hover:bg-[#2d2a32] cursor-pointer"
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
                className="absolute right-0 top-12 w-60 rounded-[16px] border border-[#d7d7db] bg-white p-2 shadow-xl"
              >
                <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#97979b]">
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
                        to={`/login?role=${role.id}`}
                        onClick={() => setLoginOpen(false)}
                        className={`flex items-center justify-between rounded-[10px] px-3 py-2.5 text-[14px] font-medium transition-colors ${
                          isActive
                            ? "bg-[#7a40ed]/10 text-[#7a40ed] font-semibold"
                            : "text-[#19171c] hover:bg-[#7a40ed]/10 hover:text-[#7a40ed]"
                        }`}
                      >
                        <span>{LOGIN_DROPDOWN_LABELS[role.id]}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#7a40ed]" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Expanding White Rounded Informational Drawer */}
        {openMenu && (
          <div className="border-t border-[#f2f1f3] bg-white rounded-b-[20px] px-5 py-6 sm:px-6">
            {openMenu === "portals" ? (
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-9">
                  <div className="flex flex-col justify-between rounded-[16px] bg-[#7a40ed] p-5 text-white">
                    <div>
                      <span className="inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white">
                        Industry Partner
                      </span>
                      <p className="mt-3 font-display text-[20px] font-bold tracking-[-0.03em] leading-snug text-white">
                        Company Portal &amp; Problem Statements
                      </p>
                    </div>
                    <p className="mt-5 text-[12px] text-white/85">
                      Publish problem statements, PDFs, and validate faculty bio-data.
                    </p>
                  </div>

                  <div className="flex flex-col justify-between rounded-[16px] bg-[#29a9ff] p-5 text-[#19171c]">
                    <div>
                      <span className="inline-block rounded-full bg-[#19171c]/12 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#19171c]">
                        Faculty &amp; Mentor
                      </span>
                      <p className="mt-3 font-display text-[20px] font-bold tracking-[-0.03em] leading-snug text-[#19171c]">
                        Professor Supervision &amp; Endorsements
                      </p>
                    </div>
                    <p className="mt-5 text-[12px] text-[#19171c]/80">
                      Get matched by expertise and assemble sectioned student squads.
                    </p>
                  </div>

                  <div className="flex flex-col justify-between rounded-[16px] bg-[#f5ff63] p-5 text-[#19171c]">
                    <div>
                      <span className="inline-block rounded-full bg-[#19171c]/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#19171c]">
                        Student Builder
                      </span>
                      <p className="mt-3 font-display text-[20px] font-bold tracking-[-0.03em] leading-snug text-[#19171c]">
                        Team Formation &amp; Live Builds
                      </p>
                    </div>
                    <p className="mt-5 text-[12px] text-[#19171c]/80">
                      Inspect required project skills and apply to open challenges.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-[16px] border border-[#d7d7db] bg-[#f5f5f5] p-5 lg:col-span-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#97979b]">
                      How to Access
                    </p>
                    <p className="mt-3 text-[13px] leading-relaxed text-[#6e6e73]">
                      Click the <strong className="text-[#19171c]">Login</strong> button in the top-right corner to sign in to your role portal.
                    </p>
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
                    className="rounded-[14px] border border-[#d7d7db] bg-[#f5f5f5] p-4 transition-colors hover:border-[#7a40ed]/50"
                  >
                    <span className="inline-block rounded-full bg-[#7a40ed]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#7a40ed]">
                      STEP {item.step}
                    </span>
                    <p className="mt-2 font-display text-[17px] font-bold tracking-[-0.02em] text-[#1d1d1d]">
                      {item.title}
                    </p>
                    <p className="mt-1 text-[12px] leading-relaxed text-[#6e6e73]">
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
