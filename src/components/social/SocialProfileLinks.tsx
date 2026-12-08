import React, { useId } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  SOCIAL_PROFILES,
  type SocialProfileItem,
} from "@/data/site-config";

/**
 * Official brand logo icons for LinkedIn, YouTube, and Instagram.
 * Brand colours remain strictly scoped inside each logo mark.
 */
export function SocialBrandIcon({
  platform,
  className = "h-[19px] w-[19px] shrink-0",
}: {
  platform: SocialProfileItem["id"];
  className?: string;
}) {
  const gradId = useId();

  if (platform === "linkedin") {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={className}
      >
        <rect width="24" height="24" rx="4" fill="#0A66C2" />
        <path
          fill="#FFFFFF"
          d="M7.52 9.48H5.05V17.9h2.47V9.48ZM6.29 5.56a1.43 1.43 0 1 0 0 2.86 1.43 1.43 0 0 0 0-2.86ZM18.95 13.02c0-2.43-1.3-3.75-3.28-3.75-1.51 0-2.19.83-2.57 1.41V9.48H10.63c.03.7 0 8.42 0 8.42h2.47v-4.7c0-.25.02-.5.09-.68.2-.5.66-1.02 1.43-1.02 1.01 0 1.42.77 1.42 1.9v4.5h2.47l.04-4.88Z"
        />
      </svg>
    );
  }

  if (platform === "youtube") {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={className}
      >
        <path
          fill="#FF0000"
          d="M23.5 6.5a3.01 3.01 0 0 0-2.12-2.13C19.51 3.86 12 3.86 12 3.86s-7.51 0-9.38.51A3.01 3.01 0 0 0 .5 6.5 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.5 3.01 3.01 0 0 0 2.12 2.13c1.87.51 9.38.51 9.38.51s7.51 0 9.38-.51a3.01 3.01 0 0 0 2.12-2.13A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.5Z"
        />
        <path fill="#FFFFFF" d="M9.6 15.57V8.43L15.82 12 9.6 15.57Z" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FD5949" />
          <stop offset="45%" stopColor="#D6249F" />
          <stop offset="100%" stopColor="#285AEB" />
        </linearGradient>
      </defs>
      <rect width="24" height="24" rx="5.5" fill={`url(#${gradId})`} />
      <rect
        x="5.2"
        y="5.2"
        width="13.6"
        height="13.6"
        rx="4"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.65"
      />
      <circle
        cx="12"
        cy="12"
        r="3.25"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.65"
      />
      <circle cx="16.1" cy="7.9" r="0.95" fill="#FFFFFF" />
    </svg>
  );
}

/**
 * Reusable compact social profile row displayed inside About Me.
 */
export function SocialProfileRow({
  label = "CONNECT & EXPLORE",
}: {
  label?: string;
}) {
  return (
    <div className="mt-5">
      <p className="pn-eyebrow text-[#5B21B6]">{label}</p>

      <div className="mt-2.5 flex flex-wrap items-center gap-2.5 md:gap-1.5 lg:gap-3">
        {SOCIAL_PROFILES.map((profile) => (
          <a
            key={profile.id}
            href={profile.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={profile.ariaLabel}
            className="group inline-flex h-[42px] items-center gap-2 rounded-[5px] border border-[#111111]/15 bg-white px-3.5 text-[13px] font-medium text-[#111111] shadow-[0_1px_2px_rgba(17,17,17,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8B5CF6]/55 hover:bg-[#FAF8F4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5CF6] md:gap-1.5 md:px-2.5 md:text-[12.5px] lg:gap-2 lg:px-3.5 lg:text-[13px]"
          >
            <SocialBrandIcon
              platform={profile.id}
              className="h-[18px] w-[18px] shrink-0 lg:h-[19px] lg:w-[19px]"
            />
            <span>{profile.name}</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 shrink-0 text-[#6E6A63] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#5B21B6]"
              aria-hidden="true"
            />
          </a>
        ))}
      </div>
    </div>
  );
}
