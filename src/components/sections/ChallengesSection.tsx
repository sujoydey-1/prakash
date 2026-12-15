import React from "react";
import {
  BarChart3,
  Compass,
  Repeat,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { CHALLENGES_CONTENT } from "@/data/profile";
import { Reveal } from "@/components/ui/Reveal";

const CHALLENGE_ICONS = {
  Users,
  Compass,
  Repeat,
  Target,
  TrendingUp,
  BarChart3,
} as const;

export function ChallengesSection() {
  return (
    <section
      id="challenges"
      className="pn-section relative border-t border-[#111111]/10 bg-[#F2EEE6] text-[#111111]"
    >
      <div className="pn-container">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] md:items-center md:gap-[clamp(2rem,3.5vw,4.5rem)]">
          {/* Left Balanced Editorial Framing */}
          <div className="min-w-0">
            <Reveal>
              <p className="pn-eyebrow inline-flex items-center gap-2.5 text-[#5B21B6]">
                <span className="h-[1px] w-6 bg-[#8B5CF6]" aria-hidden="true" />
                {CHALLENGES_CONTENT.label}
              </p>
              <h2 className="pn-section-title mt-3 text-[#111111]">
                {CHALLENGES_CONTENT.heading}
              </h2>
              <p className="pn-body mt-3.5 max-w-[min(100%,34rem)] text-[#27272A]">
                {CHALLENGES_CONTENT.subheading}
              </p>
            </Reveal>
          </div>

          {/* Right Uniform Two-Column, Three-Row Grid (identical dimensions on mobile 360px+, tablet, and desktop) */}
          <div className="min-w-0">
            <div
              data-testid="challenges-grid"
              className="grid grid-cols-1 divide-y divide-[#111111]/14 border border-[#111111]/14 bg-[#FAF8F4] shadow-[0_18px_45px_-28px_rgba(17,17,17,0.14)] min-[360px]:grid-cols-2 min-[360px]:auto-rows-fr min-[360px]:divide-y-0"
            >
              {CHALLENGES_CONTENT.items.map((item, idx) => {
                const Icon = CHALLENGE_ICONS[item.icon];

                return (
                  <Reveal
                    key={item.number}
                    delayMs={idx * 45}
                    className={`group flex h-full flex-col justify-between gap-3.5 p-3.5 transition-colors duration-200 hover:bg-white min-[400px]:gap-4 min-[400px]:p-4 sm:gap-5 sm:p-6 ${
                      idx >= 2 ? "min-[360px]:border-t min-[360px]:border-[#111111]/14" : ""
                    } ${idx % 2 === 1 ? "min-[360px]:border-l min-[360px]:border-[#111111]/14" : ""}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-[#111111]/15 bg-[#F2EEE6] text-[#3E3B37] transition-colors duration-200 group-hover:border-[#8B5CF6]/70 group-hover:text-[#5B21B6] sm:h-8 sm:w-8">
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="font-editorial text-xs font-medium text-[#5B21B6] sm:text-sm">
                        {item.number}
                      </span>
                    </div>

                    <h3 className="min-h-[3.2rem] font-editorial text-[21.5px] font-medium leading-[1.2] tracking-[-0.01em] text-[#111111] transition-colors duration-200 group-hover:text-black min-[410px]:text-[24px] sm:min-h-[4rem] sm:text-[28px] lg:text-[30px] lg:leading-[1.18]">
                      {item.title}
                    </h3>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
