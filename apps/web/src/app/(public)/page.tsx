import Link from "next/link";
import { Navbar } from "@/components/ui/Navbar";
import { EditorialHeroArt } from "@/components/ui/EditorialHeroArt";
import { JitterStyleFooter } from "@/components/ui/JitterStyleFooter";

const DOMAIN_PILLS = [
  "Artificial Intelligence",
  "Cloud Architecture",
  "Full-Stack Engineering",
  "Embedded & IoT",
  "Data Science",
  "Cybersecurity",
  "Automation & Robotics",
  "Product Design",
];

const TRACK_PILLS = [
  "Industry Problem Briefs",
  "Capstone Engineering",
  "Faculty Mentorship",
  "Skill Extraction",
  "Team Formation",
  "Verified Endorsements",
  "Prototype Reviews",
  "Shortlist Pipelines",
];

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0c0c0c] text-white">
      <Navbar />

      <main className="relative z-10 flex-1 bg-[#0c0c0c] overflow-hidden">
        {/* Ambient glossy horizon light arc (Midnight Black + White + subtle Orange) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(255,255,255,0.12),rgba(255,107,44,0.08)_45%,transparent_75%)]"
        />

        {/* 1. Hero Section (#0c0c0c Midnight Black) */}
        <section className="relative w-full px-4 sm:px-6 lg:px-10 pt-12 pb-16 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-[12px] font-medium text-white/80 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#ff6b2c] shadow-[0_0_10px_#ff6b2c]" />
                <span>Industry × Academia Collaboration Network</span>
              </div>

              <h1 className="text-[38px] sm:text-[52px] font-normal tracking-[-0.02em] leading-[1.1] text-white">
                Welcome to your professional industry &amp; academic community
              </h1>

              <p className="font-editorial mt-5 max-w-[540px] text-[18px] sm:text-[21px] font-normal leading-[1.45] text-white/70">
                Connect companies, professors, and students around real-world
                engineering challenges. Use the login menu at the top right to
                enter your portal.
              </p>

              <p className="mt-6 max-w-[460px] text-[12px] leading-[1.5] text-white/50">
                By continuing, you agree to ProjectBridge&apos;s{" "}
                <span className="font-semibold text-[#ff6b2c]">
                  User Agreement
                </span>
                ,{" "}
                <span className="font-semibold text-[#ff6b2c]">
                  Privacy Policy
                </span>
                , and{" "}
                <span className="font-semibold text-[#ff6b2c]">
                  Cookie Policy
                </span>
                .
              </p>
            </div>

            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <EditorialHeroArt />
            </div>
          </div>
        </section>

        {/* 2. Explore Domains (Glossy elevated surface) */}
        <section
          id="domains"
          className="w-full border-y border-white/10 bg-[#121212] py-14 sm:py-16"
        >
          <div className="w-full px-4 sm:px-6 lg:px-10 grid grid-cols-1 gap-8 md:grid-cols-12 items-start">
            <div className="md:col-span-5">
              <h2 className="text-[28px] sm:text-[32px] font-normal leading-[1.2] text-white">
                Explore collaborative engineering domains
              </h2>
              <p className="mt-3 text-[16px] leading-[1.5] text-white/60">
                Browse active industry problem statements organized by
                extracted technical skills and academic tracks.
              </p>
            </div>

            <div className="md:col-span-7 flex flex-wrap gap-2.5">
              {DOMAIN_PILLS.map((topic) => (
                <span
                  key={topic}
                  className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-md px-5 py-2.5 text-[14px] font-medium text-white/85 transition-colors hover:border-[#ff6b2c]/50 hover:bg-white/[0.09] hover:text-white"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Collaboration Tracks (#0c0c0c) */}
        <section id="tracks" className="w-full bg-[#0c0c0c] py-14 sm:py-16">
          <div className="w-full px-4 sm:px-6 lg:px-10 grid grid-cols-1 gap-8 md:grid-cols-12 items-start">
            <div className="md:col-span-5">
              <h2 className="text-[28px] sm:text-[32px] font-normal leading-[1.2] text-white">
                Find the right project or mentorship track for you
              </h2>
            </div>

            <div className="md:col-span-7 flex flex-wrap gap-2.5">
              {TRACK_PILLS.map((track) => (
                <span
                  key={track}
                  className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-[14px] font-medium text-white/80 transition-colors hover:border-white/35 hover:bg-white/[0.08] hover:text-white"
                >
                  {track}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Industry Callout Band (Glossy dark glass + subtle Orange accent) */}
        <section className="w-full border-y border-white/10 bg-[#121212] py-14 sm:py-16">
          <div className="w-full px-4 sm:px-6 lg:px-10 grid grid-cols-1 gap-6 md:grid-cols-12 items-center">
            <div className="md:col-span-6">
              <h2 className="text-[28px] sm:text-[34px] font-normal leading-[1.2] text-white">
                Post your engineering challenge for{" "}
                <span className="text-[#ff6b2c]">student teams</span> to solve
              </h2>
            </div>
            <div className="md:col-span-6 md:flex md:justify-end">
              <Link
                href="/login?role=company"
                className="inline-flex items-center justify-center rounded-full border border-[#ff6b2c]/60 bg-[#ff6b2c]/15 px-6 py-3 text-[15px] font-semibold text-white backdrop-blur-md transition-all hover:bg-[#ff6b2c] hover:shadow-[0_0_24px_rgba(255,107,44,0.45)]"
              >
                Post a problem statement
              </Link>
            </div>
          </div>
        </section>

        {/* 5. Closing Statement Band (#0c0c0c) */}
        <section className="w-full bg-[#0c0c0c] py-16 sm:py-20">
          <div className="w-full px-4 sm:px-6 lg:px-10">
            <h2 className="max-w-[780px] text-[32px] sm:text-[44px] font-normal leading-[1.15] text-white">
              Connect with industry partners, professors, and student builders
              on ProjectBridge.
            </h2>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/login?role=student"
                className="inline-flex items-center justify-center rounded-full bg-[#ff6b2c] px-6 py-3 text-[15px] font-semibold text-white shadow-[0_0_24px_rgba(255,107,44,0.4)] transition-colors hover:bg-[#e55619]"
              >
                Get started
              </Link>
              <Link
                href="/login?role=company"
                className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/[0.06] px-6 py-3 text-[15px] font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/[0.12]"
              >
                Company sign in
              </Link>
            </div>
          </div>
        </section>
      </main>

      <JitterStyleFooter />
    </div>
  );
}
