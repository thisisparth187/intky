"use client";

import React, { useState } from "react";
import Link from "next/link";

const FOOTER_COLUMNS = [
  {
    heading: "Product",
    links: [
      { label: "Problem Ingestion", href: "/company/dashboard" },
      { label: "Progress Tracking", href: "/company/problems" },
      { label: "Faculty Supervision", href: "/mentor/dashboard" },
      { label: "Team Matching", href: "/student/dashboard" },
    ],
  },
  {
    heading: "Portals",
    links: [
      { label: "Sign in as Company", href: "/login?role=company", external: true },
      { label: "Login as Professor", href: "/login?role=professor", external: true },
      { label: "Login as Student", href: "/login?role=student", external: true },
      { label: "Onboarding", href: "/onboarding" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Engineering Domains", href: "/#domains" },
      { label: "Collaboration Tracks", href: "/#tracks" },
      { label: "Mentor Endorsements", href: "/mentor/endorsements" },
      { label: "Student Recommendations", href: "/student/recommendations" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "Company Profile", href: "/company/profile" },
      { label: "Shortlist Pipeline", href: "/company/shortlist" },
      { label: "Privacy Policy", href: "/" },
      { label: "User Agreement", href: "/" },
    ],
  },
  {
    heading: "Connect",
    links: [
      { label: "Partner with Us", href: "/login?role=company", external: true },
      { label: "Faculty Network", href: "/login?role=professor", external: true },
      { label: "Student Community", href: "/login?role=student", external: true },
      { label: "Support", href: "/" },
    ],
  },
];

export function JitterStyleFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  }

  return (
    <div className="relative w-full bg-[#060606]">
      {/* Upper Glossy Dark-Glass Rounded Footer Sheet */}
      <footer className="relative z-10 w-full rounded-b-[32px] sm:rounded-b-[44px] border-t border-white/10 bg-[#121212]/95 backdrop-blur-xl pt-14 pb-10 shadow-[0_24px_60px_rgba(0,0,0,0.8)]">
        <div className="w-full px-4 sm:px-6 lg:px-10">
          {/* 5-Column Directory */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-5 pb-12">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h3 className="text-[14px] font-semibold text-white mb-4">
                  {col.heading}
                </h3>
                <ul className="space-y-2.5">
                  {col.links.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="inline-flex items-center gap-1 text-[13px] text-white/60 transition-colors hover:text-[#ff6b2c]"
                      >
                        <span>{item.label}</span>
                        {"external" in item && item.external && (
                          <span aria-hidden="true" className="text-[11px]">
                            ↗
                          </span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Hairline + Legal Copy */}
          <div className="border-t border-white/10 pt-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-[12px] text-white/60">
                © ProjectBridge {new Date().getFullYear()}. All rights reserved.
              </p>
              <div className="flex items-center gap-4 text-[12px] font-medium text-white/75">
                <Link href="/login?role=company" className="hover:text-[#ff6b2c]">
                  Company
                </Link>
                <Link href="/login?role=professor" className="hover:text-[#ff6b2c]">
                  Professor
                </Link>
                <Link href="/login?role=student" className="hover:text-[#ff6b2c]">
                  Student
                </Link>
              </div>
            </div>
            <p className="mt-3 max-w-4xl text-[11px] leading-relaxed text-white/40">
              All engineering problem statements, faculty endorsements, and
              student team deliverables showcased on ProjectBridge connect
              industry organizations with academic institutions under verified
              collaboration agreements.
            </p>
          </div>
        </div>
      </footer>

      {/* Bottom Deep Midnight Reveal Band + Orange Subscribe Pill */}
      <div className="sticky bottom-0 z-0 w-full bg-[#060606] text-white py-16 sm:py-24">
        <div className="w-full px-4 sm:px-6 lg:px-10 grid grid-cols-1 items-center gap-10 md:grid-cols-12">
          {/* Left: Glossy Brand Emblem */}
          <div className="md:col-span-5 flex items-center justify-start">
            <div className="glass-surface inline-flex flex-col rounded-[20px] px-7 py-6">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ff6b2c]">
                Industry × Academia
              </span>
              <div className="mt-2 flex items-center gap-2">
                <span className="font-editorial text-[34px] sm:text-[42px] leading-none text-white">
                  Project
                </span>
                <span className="rounded-[8px] bg-[#ff6b2c] px-2.5 py-1 font-editorial text-[32px] sm:text-[38px] leading-none text-white shadow-[0_0_24px_rgba(255,107,44,0.45)]">
                  Bridge
                </span>
              </div>
              <span className="mt-2 text-[12px] text-white/60">
                Verified problem statements, mentorship &amp; delivery
              </span>
            </div>
          </div>

          {/* Right: Newsletter Prompt + Pill Input + Orange Subscribe */}
          <div className="md:col-span-7 max-w-xl">
            <h2 className="font-editorial text-[28px] sm:text-[38px] font-normal leading-[1.15] text-white">
              Get project updates and engineering briefs in your inbox every
              month
            </h2>

            <form
              onSubmit={handleSubscribe}
              className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 max-w-md rounded-2xl sm:rounded-full bg-white/[0.06] backdrop-blur-md p-1.5 border border-white/15"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="Your email"
                className="flex-1 bg-transparent px-4 py-2 text-[14px] text-white placeholder:text-white/45 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-[#ff6b2c] px-6 py-2.5 text-[14px] font-semibold text-white shadow-[0_0_20px_rgba(255,107,44,0.4)] transition-colors hover:bg-[#e55619] cursor-pointer"
              >
                {subscribed ? "Subscribed ✓" : "Subscribe"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
