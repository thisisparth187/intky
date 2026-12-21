import type { BadgeTone } from '../../utils/badgeTones';

const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral: 'bg-[#FAF8FA] text-[#5B5561] border-[#EEE9EF]',
  pink: 'bg-[#FDF2F8] text-[#B83B7B] border-[#F7D6E6]',
  lavender: 'bg-[#F5F2FC] text-[#5A45A2] border-[#E4DCF9]',
  success: 'bg-[#F0FDF8] text-[#047857] border-[#CCF0E1]',
  warning: 'bg-[#FFFDF2] text-[#A16207] border-[#FDE8A8]',
  danger: 'bg-[#FEF5F5] text-[#B91C1C] border-[#FCD2D2]',
  info: 'bg-[#F3F7FE] text-[#1D4ED8] border-[#D6E4FD]',
};

export function Badge({
  children,
  tone = 'neutral',
  className = '',
}: {
  children: React.ReactNode;
  tone?: BadgeTone;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-medium leading-4 whitespace-nowrap ${TONE_CLASSES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
