import React, { useState } from "react";
import { Link } from "react-router-dom";

const FOOTER_COLUMNS = [
  {
    heading: "Product",
    links: [
      { label: "Problem Ingestion", href: "/#domains" },
      { label: "Progress Tracking", href: "/#tracks" },
      { label: "Faculty Supervision", href: "/#domains" },
      { label: "Team Matching", href: "/#tracks" },
    ],
  },
  {
    heading: "Portals",
    links: [
      { label: "Company Portal", href: "/#domains" },
      { label: "Professor Portal", href: "/#domains" },
      { label: "Student Portal", href: "/#domains" },
      { label: "Workflow Overview", href: "/#tracks" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Engineering Domains", href: "/#domains" },
      { label: "Collaboration Tracks", href: "/#tracks" },
      { label: "Mentor Endorsements", href: "/#tracks" },
      { label: "Skill Extraction", href: "/#domains" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About IntkY", href: "/" },
      { label: "Security & Privacy", href: "/" },
      { label: "Privacy Policy", href: "/" },
      { label: "User Agreement", href: "/" },
    ],
  },
  {
    heading: "Connect",
    links: [
      { label: "Industry Partners", href: "/#domains" },
      { label: "Faculty Network", href: "/#domains" },
      { label: "Student Community", href: "/#domains" },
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
    <div className="relative w-full bg-[#000000]">
      {/* 1. Upper Soft-Grey Rounded Footer Sheet */}
      <footer className="relative z-10 w-full rounded-b-[40px] sm:rounded-b-[64px] border-t border-[#d7d7db] bg-[#f2f1f3] pt-14 pb-12">
        <div className="w-full px-4 sm:px-6 lg:px-10">
          {/* Informational Banner Row */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 pb-12 border-b border-[#d7d7db]">
            <div>
              <h2 className="font-display text-[32px] sm:text-[42px] font-extrabold tracking-[-0.04em] leading-[1.06] text-[#19171c]">
                Built for industry &amp; academia
              </h2>
              <p className="mt-2 text-[15px] text-[#6e6e73]">
                Use the Login button at the top right to sign in as a Company, Professor, or Student.
              </p>
            </div>
          </div>

          {/* 5-Column Directory */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-5 py-12">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h3 className="text-[14px] font-semibold text-[#19171c] mb-4">
                  {col.heading}
                </h3>
                <ul className="space-y-2.5">
                  {col.links.map((item) => (
                    <li key={item.label}>
                      <Link
                        to={item.href}
                        className="inline-flex items-center gap-1 text-[13px] text-[#6e6e73] transition-colors hover:text-[#7a40ed]"
                      >
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Hairline + Legal Copy */}
          <div className="border-t border-[#d7d7db] pt-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-[12px] text-[#97979b]">
                © IntkY {new Date().getFullYear()}. All rights reserved.
              </p>
              <div className="flex items-center gap-4 text-[12px] font-medium text-[#6e6e73]">
                <span>Company</span>
                <span>•</span>
                <span>Professor</span>
                <span>•</span>
                <span>Student</span>
              </div>
            </div>
            <p className="mt-3 max-w-4xl text-[11px] leading-relaxed text-[#97979b]">
              All engineering problem statements, faculty endorsements, and
              student team deliverables showcased on IntkY connect
              industry organizations with academic institutions under verified
              collaboration agreements.
            </p>
          </div>
        </div>
      </footer>

      {/* 2. Lower Sticky Black Reveal Band + Acid-Yellow Subscribe Pill */}
      <div className="sticky bottom-0 z-0 w-full bg-[#000000] text-white py-16 sm:py-24">
        <div className="w-full px-4 sm:px-6 lg:px-10 grid grid-cols-1 items-center gap-10 md:grid-cols-12">
          {/* Left: Brand Emblem with Acid-Yellow & Violet Accents */}
          <div className="md:col-span-5 flex items-center justify-start">
            <div className="inline-flex flex-col rounded-[24px] border border-white/10 bg-[#19171c] px-7 py-6">
              <span className="inline-flex w-fit items-center rounded-full bg-[#f5ff63] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#19171c]">
                Industry × Academia
              </span>
              <div className="mt-3 flex items-center gap-2">
                <span className="font-display text-[32px] sm:text-[40px] font-extrabold tracking-[-0.04em] leading-none text-white">
                  Intk
                </span>
                <span className="rounded-[10px] bg-[#7a40ed] px-2.5 py-1 font-display text-[30px] sm:text-[36px] font-extrabold tracking-[-0.04em] leading-none text-white">
                  Y
                </span>
              </div>
              <span className="mt-2.5 text-[13px] text-[#97979b]">
                Verified problem statements, mentorship &amp; delivery
              </span>
            </div>
          </div>

          {/* Right: Newsletter Prompt + #2d2933 Input + #f5ff63 Subscribe */}
          <div className="md:col-span-7 max-w-xl">
            <h2 className="font-display text-[28px] sm:text-[38px] font-bold tracking-[-0.03em] leading-[1.12] text-white">
              Get project updates and engineering briefs in your inbox every
              month
            </h2>

            <form
              onSubmit={handleSubscribe}
              className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 max-w-md rounded-2xl sm:rounded-full bg-[#2d2933] p-1.5 border border-white/10"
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
                className="flex-1 bg-transparent px-4 py-2 text-[14px] text-white placeholder:text-[#97979b] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-[#f5ff63] px-6 py-2.5 text-[14px] font-semibold text-[#19171c] transition-colors hover:bg-[#e8f254] cursor-pointer"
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
