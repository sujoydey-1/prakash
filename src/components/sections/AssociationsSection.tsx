import React from "react";
import {
  ASSOCIATIONS,
  ASSOCIATIONS_HEADER,
  type AssociationCategory,
} from "@/data/associations";
import { OrganisationBadge } from "@/components/brand/OrganisationBadge";
import { Reveal } from "@/components/ui/Reveal";
import { PerspectiveTiltCard } from "@/components/ui/PerspectiveTiltCard";

const CATEGORY_DISPLAY: {
  category: AssociationCategory;
  heading: string;
}[] = [
  {
    category: "Corporate Leadership",
    heading: "Previous Corporate Employers",
  },
  {
    category: "Academic & Institutional",
    heading: "Innovation & Incubation Leadership",
  },
  {
    category: "Startup & Ecosystem Mentorship",
    heading: "Ecosystem Mentoring Programmes",
  },
];

export function AssociationsSection() {
  return (
    <section
      id="associations"
      className="relative bg-[#050505] py-20 text-[#F5F1E8] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <Reveal className="max-w-3xl">
          <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A78BFA]">
            <span className="h-[1px] w-6 bg-[#8B5CF6]" aria-hidden="true" />
            {ASSOCIATIONS_HEADER.label}
          </p>
          <h2 className="mt-4 font-editorial text-4xl font-medium leading-[1.08] text-[#F5F1E8] sm:text-5xl">
            {ASSOCIATIONS_HEADER.heading}
          </h2>
        </Reveal>

        {/* Categorized Institutional Logo Wall Clearly Distinguishing Employers & Mentoring Roles */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {CATEGORY_DISPLAY.map(({ category, heading }, idx) => {
            const items = ASSOCIATIONS.filter((a) => a.category === category);
            return (
              <Reveal key={category} delayMs={idx * 65}>
                <div className="flex h-full flex-col border border-[#2A2A2E] bg-[#151517] p-7 transition-colors hover:border-[#8B5CF6]/45">
                  <h3 className="border-b border-[#2A2A2E] pb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#A78BFA]">
                    {heading}
                  </h3>
                  <ul className="mt-5 flex flex-col gap-3">
                    {items.map((item) => (
                      <li key={item.name} className="min-w-0">
                        <PerspectiveTiltCard maxTiltDeg={2}>
                          <OrganisationBadge
                            name={item.name}
                            subtitle={item.relationship}
                            size="md"
                            theme="dark"
                            fullWidth
                          />
                        </PerspectiveTiltCard>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-8 text-xs leading-relaxed text-[#BDB7AE]/80">
          {ASSOCIATIONS_HEADER.disclaimer}
        </p>
      </div>
    </section>
  );
}
