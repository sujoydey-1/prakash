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
      className="pn-section relative border-b border-[#2A2A2E] bg-[#0F0F10] text-[#F5F1E8]"
    >
      <div className="pn-container">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center md:gap-9 lg:gap-12">
          {/* Left Balanced Editorial Framing */}
          <div className="min-w-0 md:col-span-5 lg:col-span-5">
            <Reveal>
              <p className="pn-eyebrow inline-flex items-center gap-2.5 text-[#A78BFA]">
                <span className="h-[1px] w-6 bg-[#8B5CF6]" aria-hidden="true" />
                {CHALLENGES_CONTENT.label}
              </p>
              <h2 className="pn-section-title mt-3 text-[#F5F1E8]">
                {CHALLENGES_CONTENT.heading}
              </h2>
              <p className="pn-body mt-3.5 max-w-md text-[#BDB7AE]">
                {CHALLENGES_CONTENT.subheading}
              </p>
            </Reveal>
          </div>

          {/* Right Uniform Two-Column, Three-Row Grid (identical dimensions on mobile 360px+, tablet, and desktop) */}
          <div className="min-w-0 md:col-span-7 lg:col-span-7">
            <div
              data-testid="challenges-grid"
              className="grid grid-cols-1 divide-y divide-[#2A2A2E] border border-[#2A2A2E] bg-[#121214] min-[360px]:grid-cols-2 min-[360px]:auto-rows-fr min-[360px]:divide-y-0"
            >
              {CHALLENGES_CONTENT.items.map((item, idx) => {
                const Icon = CHALLENGE_ICONS[item.icon];

                return (
                  <Reveal
                    key={item.number}
                    delayMs={idx * 45}
                    className={`group flex h-full flex-col justify-between gap-3.5 p-3.5 transition-colors duration-200 hover:bg-[#17171A] min-[400px]:gap-4 min-[400px]:p-4 sm:gap-5 sm:p-6 ${
                      idx >= 2 ? "min-[360px]:border-t min-[360px]:border-[#2A2A2E]" : ""
                    } ${idx % 2 === 1 ? "min-[360px]:border-l min-[360px]:border-[#2A2A2E]" : ""}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-[#2A2A2E] bg-[#050505] text-[#D9D6CF] transition-colors duration-200 group-hover:border-[#8B5CF6]/70 group-hover:text-[#A78BFA] sm:h-8 sm:w-8">
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="font-editorial text-xs font-medium text-[#A78BFA]/85 sm:text-sm">
                        {item.number}
                      </span>
                    </div>

                    <h3 className="min-h-[2.65rem] font-editorial text-[15.5px] font-medium leading-[1.28] text-[#F5F1E8] transition-colors duration-200 group-hover:text-white min-[410px]:text-[17px] sm:min-h-[3.1rem] sm:text-[19px] lg:text-[20px] lg:leading-[1.3]">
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
