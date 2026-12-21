import React from "react";

export function OnboardingFormShell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-lg border border-[#dedcd1] bg-[#fffdfb] p-6 sm:p-8">
      <h2 className="text-[24px] font-normal text-[#141413] mb-4">{title}</h2>
      {children}
    </div>
  );
}
