import { Link } from "react-router-dom";
import { Navbar } from "@/components/ui/Navbar";
import type { UserRole } from "@/lib/roles";

interface RoleRoutePlaceholderProps {
  portal: string;
  section: string;
  role?: UserRole;
  description: string;
}

export function RoleRoutePlaceholder({
  portal,
  section,
  role,
  description,
}: RoleRoutePlaceholderProps) {
  return (
    <div className="min-h-screen flex flex-col bg-[#ffffff] text-[#19171c]">
      <Navbar activeRole={role} />
      <main className="flex-1 w-full px-4 sm:px-6 lg:px-10 py-8">
        <div className="w-full rounded-2xl border border-[#d7d7db] bg-white p-6 sm:p-8 shadow-[0_2px_12px_rgba(25,23,28,0.04)]">
          <span className="inline-flex items-center rounded-full bg-[#7a40ed]/10 px-3 py-1 text-[12px] font-semibold uppercase tracking-wider text-[#7a40ed]">
            {portal}
          </span>
          <h1 className="mt-3 font-display text-[28px] font-extrabold tracking-[-0.03em] text-[#19171c]">
            {section}
          </h1>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[#6e6e73]">
            {description}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to={role ? `/login?role=${role}` : "/"}
              className="rounded-full bg-[#19171c] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#2d2a32]"
            >
              {role ? "Go to Login" : "Back to Landing"}
            </Link>
            <Link
              to="/"
              className="rounded-full border border-[#d7d7db] bg-[#f2f1f3] px-5 py-2.5 text-[14px] font-semibold text-[#19171c] transition-colors hover:bg-[#e5e4e7]"
            >
              Landing Page
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
