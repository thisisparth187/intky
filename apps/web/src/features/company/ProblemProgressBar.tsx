"use client";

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
    <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-[12px] font-semibold uppercase tracking-wider text-white/50">
          Delivery Progress
        </span>
        <span className="text-[12px] font-semibold text-[#ff6b2c]">
          {completedStage} of {PS_STAGES.length} milestones completed
        </span>
      </div>

      {/* Desktop horizontal step bar */}
      <div className="relative">
        {/* Track bar behind circles (desktop) */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute top-3.5 left-[10%] right-[10%] h-[3px] rounded-full bg-white/10"
        >
          <div
            className="h-full rounded-full bg-[#ff6b2c] transition-all duration-300"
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
                      ? "bg-[#ff6b2c] text-white shadow-[0_0_12px_rgba(255,107,44,0.45)]"
                      : isNext
                      ? "border-2 border-[#ff6b2c] bg-[#141414] text-[#ff6b2c]"
                      : "border border-white/15 bg-white/[0.04] text-white/40"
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
                      ? "font-semibold text-white"
                      : isNext
                      ? "font-medium text-[#ff6b2c]"
                      : "font-normal text-white/50"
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
