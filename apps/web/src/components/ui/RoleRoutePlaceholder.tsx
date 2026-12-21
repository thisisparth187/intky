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
    <div className="min-h-screen flex flex-col bg-[#0c0c0c] bg-[radial-gradient(ellipse_75%_40%_at_50%_0%,rgba(255,107,44,0.10),transparent)]">
      <Navbar activeRole={role} />
      <main className="flex-1 w-full px-4 sm:px-6 lg:px-10 py-10">
        <div className="glass-surface mx-auto max-w-[960px] rounded-2xl p-6 sm:p-8">
          <p className="text-[12px] font-semibold uppercase tracking-wider text-[#ff6b2c]">
            {portal}
          </p>
          <h1 className="mt-1 text-[28px] font-normal text-white">
            {section}
          </h1>
          <p className="mt-2 max-w-[600px] text-[15px] text-white/65">
            {description}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to={role ? `/login?role=${role}` : "/"}
              className="rounded-full bg-[#ff6b2c] px-5 py-2 text-[14px] font-semibold text-white hover:bg-[#e55619]"
            >
              {role ? "Go to Login" : "Back to Landing"}
            </Link>
            <Link
              to="/"
              className="rounded-full border border-white/20 bg-white/[0.06] px-5 py-2 text-[14px] font-semibold text-white hover:bg-white/[0.12]"
            >
              Landing Page
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
