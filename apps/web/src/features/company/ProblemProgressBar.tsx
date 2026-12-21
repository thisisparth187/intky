import React from "react";
import { Check } from "lucide-react";
import { PS_STAGES, type PSStageNumber } from "./types";

interface ProblemProgressBarProps {
  completedStage: PSStageNumber;
  onSelectStage?: (stage: PSStageNumber) => void;
}

export function ProblemProgressBar({
  completedStage,
  onSelectStage,
}: ProblemProgressBarProps) {
  const progressPercent = ((completedStage - 1) / (PS_STAGES.length - 1)) * 100;

  return (
    <div className="mt-5 rounded-xl border border-[#d7d7db] bg-[#f5f5f5] p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-[12px] font-semibold uppercase tracking-wider text-[#6e6e73]">
          Delivery Progress
        </span>
        <span className="text-[12px] font-semibold text-[#7a40ed]">
          {completedStage} of {PS_STAGES.length} milestones completed
        </span>
      </div>

      {/* Desktop horizontal step bar */}
      <div className="relative">
        {/* Track bar behind circles (desktop) */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute top-3.5 left-[10%] right-[10%] h-[3px] rounded-full bg-[#d7d7db]"
        >
          <div
            className="h-full rounded-full bg-[#7a40ed] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <ol className="relative grid grid-cols-1 gap-3 sm:grid-cols-5 sm:gap-2">
          {PS_STAGES.map((stage) => {
            const isDone = stage.step <= completedStage;
            const isNext = stage.step === completedStage + 1;

            return (
              <li
                key={stage.step}
                className="flex sm:flex-col items-center sm:text-center gap-3 sm:gap-2"
              >
                <button
                  type="button"
                  disabled={!onSelectStage}
                  onClick={() => onSelectStage?.(stage.step)}
                  title={
                    onSelectStage
                      ? `Mark "${stage.label}"`
                      : stage.label
                  }
                  className={`relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[12px] font-bold transition-all ${
                    onSelectStage ? "cursor-pointer" : "cursor-default"
                  } ${
                    isDone
                      ? "bg-[#7a40ed] text-white shadow-[0_4px_12px_rgba(122,64,237,0.25)]"
                      : isNext
                      ? "border-2 border-[#7a40ed] bg-white text-[#7a40ed]"
                      : "border border-[#d7d7db] bg-[#f2f1f3] text-[#97979b]"
                  }`}
                >
                  {isDone ? (
                    <Check className="h-4 w-4 stroke-[2.75]" />
                  ) : (
                    <span>{stage.step}</span>
                  )}
                </button>

                <span
                  className={`text-[12px] leading-snug ${
                    isDone
                      ? "font-semibold text-[#19171c]"
                      : isNext
                      ? "font-medium text-[#7a40ed]"
                      : "font-normal text-[#97979b]"
                  }`}
                >
                  {stage.label}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
