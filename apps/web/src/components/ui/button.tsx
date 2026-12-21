import React from "react";

type ButtonVariant = "primary" | "outline" | "glass";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[#ff6b2c] text-white shadow-[0_0_20px_rgba(255,107,44,0.35)] hover:bg-[#e55619]",
  outline:
    "bg-transparent text-white border border-white/20 hover:border-[#ff6b2c] hover:text-[#ff6b2c]",
  glass:
    "bg-white/[0.08] text-white border border-white/15 backdrop-blur-md hover:bg-white/[0.14]",
};

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center rounded-full px-5 py-2 text-[14px] font-semibold transition-all cursor-pointer disabled:opacity-50 ${VARIANT_CLASSES[variant]} ${className}`}
      {...props}
    />
  );
}
