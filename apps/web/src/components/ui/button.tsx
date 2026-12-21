import React from "react";

type ButtonVariant = "primary" | "outline" | "glass";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[#19171c] text-white hover:bg-[#2d2a32]",
  outline:
    "bg-white text-[#19171c] border border-[#d7d7db] hover:border-[#7a40ed] hover:text-[#7a40ed]",
  glass:
    "bg-[#f2f1f3] text-[#19171c] border border-[#d7d7db] hover:bg-[#e5e4e7]",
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
