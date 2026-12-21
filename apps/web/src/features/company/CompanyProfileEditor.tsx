"use client";

import React, { useEffect, useState } from "react";
import type { CompanyProfile } from "./types";

interface CompanyProfileEditorProps {
  profile: CompanyProfile;
  onSave: (next: CompanyProfile) => void;
  onClose?: () => void;
}

export function CompanyProfileEditor({
  profile,
  onSave,
  onClose,
}: CompanyProfileEditorProps) {
  const [form, setForm] = useState<CompanyProfile>(profile);
  const [savedNotice, setSavedNotice] = useState(false);
  const [logoError, setLogoError] = useState<string | null>(null);

  useEffect(() => {
    setForm(profile);
  }, [profile]);

  function handleLogoChange(e: React.ChangeEvent<HTMLInputElement>) {
    setLogoError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setLogoError("Please select a valid PNG, JPG, SVG, or WebP logo image.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setLogoError("Logo image should be smaller than 2 MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setForm((prev) => ({ ...prev, logoDataUrl: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSave(form);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  }

  const initials = (form.companyName || "CO")
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Logo Upload Row */}
      <div className="flex flex-wrap items-center gap-4 rounded-xl border border-white/12 bg-white/[0.03] p-4">
        {form.logoDataUrl ? (
          <img
            src={form.logoDataUrl}
            alt="Company logo preview"
            className="h-16 w-16 rounded-full object-cover border border-white/15"
          />
        ) : (
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#ff6b2c] text-[18px] font-bold text-white shadow-[0_0_20px_rgba(255,107,44,0.28)]">
            {initials || "CO"}
          </div>
        )}

        <div className="flex-1 min-w-[200px]">
          <p className="text-[14px] font-semibold text-white">
            Company Logo
          </p>
          <p className="text-[12px] text-white/50 mb-2">
            Upload your organization logo (PNG, JPG, WebP, SVG up to 2 MB).
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex cursor-pointer items-center rounded-full border border-[#ff6b2c]/50 bg-[#ff6b2c]/12 px-4 py-1.5 text-[12px] font-semibold text-[#ff6b2c] transition-colors hover:bg-[#ff6b2c]/20">
              Upload Logo Image
              <input
                type="file"
                accept="image/*"
                onChange={handleLogoChange}
                className="sr-only"
              />
            </label>
            {form.logoDataUrl && (
              <button
                type="button"
                onClick={() =>
                  setForm((prev) => ({ ...prev, logoDataUrl: null }))
                }
                className="rounded-full px-3 py-1.5 text-[12px] font-medium text-white/50 transition-colors hover:text-red-400 cursor-pointer"
              >
                Remove
              </button>
            )}
          </div>
          {logoError && (
            <p className="mt-1.5 text-[12px] font-medium text-red-400">
              {logoError}
            </p>
          )}
        </div>
      </div>

      {/* Core Details Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-[13px] font-semibold text-white/75 mb-1">
            Company Name
          </label>
          <input
            type="text"
            required
            value={form.companyName}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, companyName: e.target.value }))
            }
            placeholder="e.g., Aether Robotics Pvt. Ltd."
            className="w-full rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-[14px] text-white placeholder:text-white/35 focus:border-[#ff6b2c] focus:bg-white/[0.07] focus:outline-none focus:ring-1 focus:ring-[#ff6b2c]"
          />
        </div>

        <div>
          <label className="block text-[13px] font-semibold text-white/75 mb-1">
            Contact Email ID
          </label>
          <input
            type="email"
            required
            value={form.contactEmail}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, contactEmail: e.target.value }))
            }
            placeholder="contact@company.com"
            className="w-full rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-[14px] text-white placeholder:text-white/35 focus:border-[#ff6b2c] focus:bg-white/[0.07] focus:outline-none focus:ring-1 focus:ring-[#ff6b2c]"
          />
        </div>

        <div>
          <label className="block text-[13px] font-semibold text-white/75 mb-1">
            Address / Location
          </label>
          <input
            type="text"
            required
            value={form.address}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, address: e.target.value }))
            }
            placeholder="City, State, Country or Office Address"
            className="w-full rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-[14px] text-white placeholder:text-white/35 focus:border-[#ff6b2c] focus:bg-white/[0.07] focus:outline-none focus:ring-1 focus:ring-[#ff6b2c]"
          />
        </div>

        <div>
          <label className="block text-[13px] font-semibold text-white/75 mb-1">
            Industry / Domain
          </label>
          <input
            type="text"
            value={form.industry}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, industry: e.target.value }))
            }
            placeholder="e.g., Industrial Automation, FinTech"
            className="w-full rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-[14px] text-white placeholder:text-white/35 focus:border-[#ff6b2c] focus:bg-white/[0.07] focus:outline-none focus:ring-1 focus:ring-[#ff6b2c]"
          />
        </div>

        <div>
          <label className="block text-[13px] font-semibold text-white/75 mb-1">
            Primary Contact Person
          </label>
          <input
            type="text"
            value={form.contactPerson}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, contactPerson: e.target.value }))
            }
            placeholder="Full name"
            className="w-full rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-[14px] text-white placeholder:text-white/35 focus:border-[#ff6b2c] focus:bg-white/[0.07] focus:outline-none focus:ring-1 focus:ring-[#ff6b2c]"
          />
        </div>

        <div>
          <label className="block text-[13px] font-semibold text-white/75 mb-1">
            Phone Number
          </label>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, phone: e.target.value }))
            }
            placeholder="+91 98000 00000"
            className="w-full rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-[14px] text-white placeholder:text-white/35 focus:border-[#ff6b2c] focus:bg-white/[0.07] focus:outline-none focus:ring-1 focus:ring-[#ff6b2c]"
          />
        </div>
      </div>

      <div>
        <label className="block text-[13px] font-semibold text-white/75 mb-1">
          Company Website
        </label>
        <input
          type="url"
          value={form.website}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, website: e.target.value }))
          }
          placeholder="https://company.com"
          className="w-full rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-[14px] text-white placeholder:text-white/35 focus:border-[#ff6b2c] focus:bg-white/[0.07] focus:outline-none focus:ring-1 focus:ring-[#ff6b2c]"
        />
      </div>

      <div>
        <label className="block text-[13px] font-semibold text-white/75 mb-1">
          About Organization
        </label>
        <textarea
          rows={3}
          value={form.about}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, about: e.target.value }))
          }
          placeholder="Brief overview of your engineering team and focus areas..."
          className="w-full rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-[14px] text-white placeholder:text-white/35 focus:border-[#ff6b2c] focus:bg-white/[0.07] focus:outline-none focus:ring-1 focus:ring-[#ff6b2c]"
        />
      </div>

      {savedNotice && (
        <div className="rounded-lg border border-[#ff6b2c]/35 bg-[#ff6b2c]/10 px-4 py-2.5 text-[13px] font-medium text-white">
          Company profile saved and updated in header.
        </div>
      )}

      <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-white/15 bg-white/[0.06] px-5 py-2 text-[14px] font-semibold text-white transition-colors hover:bg-white/[0.12] cursor-pointer"
          >
            Close
          </button>
        )}
        <button
          type="submit"
          className="rounded-full bg-[#ff6b2c] px-6 py-2 text-[14px] font-semibold text-white shadow-[0_0_20px_rgba(255,107,44,0.28)] transition-colors hover:bg-[#e55619] cursor-pointer"
        >
          Save Company Profile
        </button>
      </div>
    </form>
  );
}
