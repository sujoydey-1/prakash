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
      className="relative border-b border-[#2A2A2E] bg-[#0F0F10] py-20 text-[#F5F1E8] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Framing */}
          <div className="lg:col-span-5">
            <Reveal className="lg:sticky lg:top-28">
              <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A78BFA]">
                <span className="h-[1px] w-6 bg-[#8B5CF6]" aria-hidden="true" />
                {CHALLENGES_CONTENT.label}
              </p>
              <h2 className="mt-4 font-editorial text-4xl font-medium leading-[1.08] text-[#F5F1E8] sm:text-5xl">
                {CHALLENGES_CONTENT.heading}
              </h2>
              <p className="mt-5 text-base leading-[1.72] text-[#BDB7AE] sm:text-[17px]">
                {CHALLENGES_CONTENT.subheading}
              </p>
            </Reveal>
          </div>

          {/* Right Two-Column Restrained Editorial List (replaces heavy generic grid cards) */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 divide-y divide-[#2A2A2E] border-y border-[#2A2A2E] sm:grid-cols-2 sm:divide-y-0">
              {CHALLENGES_CONTENT.items.map((item, idx) => {
                const Icon = CHALLENGE_ICONS[item.icon];
                const isBottomRowMobileRemoved = idx >= 2;
                const isRightColumn = idx % 2 === 1;

                return (
                  <Reveal
                    key={item.number}
                    delayMs={idx * 55}
                    className={`group flex items-start gap-4 p-6 transition-colors duration-200 hover:bg-[#151517]/70 ${
                      isBottomRowMobileRemoved ? "sm:border-t sm:border-[#2A2A2E]" : ""
                    } ${isRightColumn ? "sm:border-l sm:border-[#2A2A2E]" : ""}`}
                  >
                    <div className="flex flex-col items-center gap-2 pt-0.5">
                      <span className="font-editorial text-sm font-medium text-[#A78BFA]/85">
                        {item.number}
                      </span>
                      <span className="inline-flex h-8 w-8 items-center justify-center border border-[#2A2A2E] bg-[#050505] text-[#D9D6CF] transition-colors duration-200 group-hover:border-[#8B5CF6]/70 group-hover:text-[#A78BFA]">
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>

                    <div className="pt-0.5">
                      <h3 className="font-editorial text-2xl font-medium leading-snug text-[#F5F1E8] transition-colors duration-200 group-hover:text-white">
                        {item.title}
                      </h3>
                    </div>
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
