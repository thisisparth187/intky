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

const SHOWCASE_CARDS = [
  {
    tag: "Company Portal",
    tagBg: "bg-[#7a40ed] text-white",
    title: "Problem Ingestion & PDF Briefs",
    subtitle: "Upload specs, extract skills automatically, and track 5-stage delivery.",
    accentBar: "bg-[#7a40ed]",
  },
  {
    tag: "Professor Portal",
    tagBg: "bg-[#29a9ff] text-[#19171c]",
    title: "Faculty Supervision & Endorsements",
    subtitle: "Validate academic bio-data, mentor student teams, and issue verified badges.",
    accentBar: "bg-[#29a9ff]",
  },
  {
    tag: "Student Portal",
    tagBg: "bg-[#f5ff63] text-[#19171c]",
    title: "Squad Matching & Live Milestones",
    subtitle: "Form cross-functional teams across Frontend, Backend, AI/ML, and DevOps.",
    accentBar: "bg-[#ae8bf4]",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#ffffff] text-[#19171c]">
      <Navbar />

      <main className="relative z-10 flex-1 bg-[#ffffff] overflow-hidden">
        {/* 1. Split Hero Section (Pure #ffffff) */}
        <section className="relative w-full px-4 sm:px-6 lg:px-10 pt-12 pb-16 lg:pt-16 lg:pb-24">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#f2f1f3] px-3.5 py-1.5 text-[12px] font-medium text-[#19171c]">
                <span className="h-2 w-2 rounded-full bg-[#7a40ed]" />
                <span>Industry × Academia Collaboration Network</span>
              </div>

              <h1 className="font-display text-[40px] sm:text-[48px] font-extrabold tracking-[-0.04em] leading-[1.04] text-[#19171c]">
                Build real-world engineering projects across industry &amp; academia
              </h1>

              <p className="mt-5 max-w-[540px] text-[17px] sm:text-[19px] leading-[1.5] text-[#6e6e73]">
                <span className="font-semibold text-[#19171c]">
                  Connect companies, professors, and students around live engineering challenges.
                </span>{" "}
                Publish problem briefs, supervise squads, and ship verified deliverables from one clean workspace.
              </p>

              <p className="mt-6 max-w-[460px] text-[13px] font-medium text-[#19171c]">
                Use the <span className="font-semibold text-[#7a40ed]">Login</span> button in the top-right corner to sign in as a Company, Professor, or Student.
              </p>

              <p className="mt-4 max-w-[460px] text-[12px] leading-[1.5] text-[#97979b]">
                By continuing, you agree to IntkY&apos;s{" "}
                <span className="font-semibold text-[#7a40ed]">
                  User Agreement
                </span>
                ,{" "}
                <span className="font-semibold text-[#7a40ed]">
                  Privacy Policy
                </span>
                , and{" "}
                <span className="font-semibold text-[#7a40ed]">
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

        {/* 2. Explore Domains (#f5f5f5 light showcase surface) */}
        <section
          id="domains"
          className="w-full border-y border-[#d7d7db] bg-[#f5f5f5] py-16 sm:py-20"
        >
          <div className="w-full px-4 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12 items-start">
              <div className="md:col-span-5">
                <span className="inline-flex items-center rounded-full bg-[#7a40ed]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#7a40ed]">
                  Domains
                </span>
                <h2 className="mt-3 font-display text-[28px] sm:text-[34px] font-extrabold tracking-[-0.03em] leading-[1.12] text-[#19171c]">
                  Explore collaborative engineering domains
                </h2>
                <p className="mt-3 text-[16px] leading-[1.5] text-[#6e6e73]">
                  Browse active industry problem statements organized by
                  extracted technical skills and academic tracks.
                </p>
              </div>

              <div className="md:col-span-7 flex flex-wrap gap-2.5">
                {DOMAIN_PILLS.map((topic) => (
                  <span
                    key={topic}
                    className="inline-flex items-center rounded-full border border-[#d7d7db] bg-white px-5 py-2.5 text-[14px] font-medium text-[#19171c] transition-colors hover:border-[#7a40ed] hover:text-[#7a40ed]"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            {/* Jitter UI Elements-style Informational Portal Cards */}
            <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
              {SHOWCASE_CARDS.map((card) => (
                <article
                  key={card.tag}
                  className="flex flex-col justify-between rounded-[24px] border border-[#d7d7db] bg-white p-5"
                >
                  <div className="rounded-[16px] bg-[#f5f5f5] p-5">
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold ${card.tagBg}`}
                    >
                      {card.tag}
                    </span>
                    <div className="mt-5 space-y-2">
                      <div className="h-2.5 w-3/4 rounded-full bg-[#19171c]/15" />
                      <div className={`h-2.5 w-1/2 rounded-full ${card.accentBar}`} />
                    </div>
                  </div>
                  <div className="mt-5 px-1">
                    <h3 className="font-display text-[18px] font-bold tracking-[-0.02em] text-[#1d1d1d]">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-[#6e6e73]">
                      {card.subtitle}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Collaboration Tracks (#ffffff) */}
        <section id="tracks" className="w-full bg-[#ffffff] py-16 sm:py-20">
          <div className="w-full px-4 sm:px-6 lg:px-10 grid grid-cols-1 gap-8 md:grid-cols-12 items-start">
            <div className="md:col-span-5">
              <span className="inline-flex items-center rounded-full bg-[#f5ff63] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#19171c]">
                Workflows
              </span>
              <h2 className="mt-3 font-display text-[28px] sm:text-[34px] font-extrabold tracking-[-0.03em] leading-[1.12] text-[#19171c]">
                Find the right project or mentorship track for you
              </h2>
              <p className="mt-3 text-[15px] leading-[1.5] text-[#6e6e73]">
                Every stage from problem upload to prototype sign-off is structured with clear ownership.
              </p>
            </div>

            <div className="md:col-span-7 flex flex-wrap gap-2.5">
              {TRACK_PILLS.map((track) => (
                <span
                  key={track}
                  className="inline-flex items-center rounded-full bg-[#f2f1f3] px-5 py-2.5 text-[14px] font-medium text-[#19171c] transition-colors hover:bg-[#7a40ed]/10 hover:text-[#7a40ed]"
                >
                  {track}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Industry Callout Band (#f2f1f3 with #7a40ed Violet highlight) */}
        <section className="w-full border-y border-[#d7d7db] bg-[#f2f1f3] py-14 sm:py-16">
          <div className="w-full px-4 sm:px-6 lg:px-10 grid grid-cols-1 gap-6 md:grid-cols-12 items-center">
            <div className="md:col-span-7">
              <h2 className="font-display text-[28px] sm:text-[36px] font-extrabold tracking-[-0.03em] leading-[1.15] text-[#19171c]">
                Post your engineering challenge for{" "}
                <span className="text-[#7a40ed]">student teams</span> to solve
              </h2>
            </div>
            <div className="md:col-span-5 md:flex md:justify-end">
              <p className="max-w-[360px] text-[14px] leading-relaxed text-[#6e6e73]">
                Problem specifications, faculty bio-data validation, and
                sectioned student team delivery all happen inside your portal.
              </p>
            </div>
          </div>
        </section>

        {/* 5. Closing Statement Band (#ffffff) */}
        <section className="w-full bg-[#ffffff] py-16 sm:py-20">
          <div className="w-full px-4 sm:px-6 lg:px-10">
            <h2 className="max-w-[780px] font-display text-[32px] sm:text-[44px] font-extrabold tracking-[-0.04em] leading-[1.1] text-[#19171c]">
              Connect with industry partners, professors, and student builders
              on IntkY.
            </h2>
            <p className="mt-4 max-w-[540px] text-[15px] text-[#6e6e73]">
              Ready to continue? Click <span className="font-semibold text-[#19171c]">Login</span> in the top-right corner of the header to access your role workspace.
            </p>
          </div>
        </section>
      </main>

      <JitterStyleFooter />
    </div>
  );
}
