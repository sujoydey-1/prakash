import React from "react";
import { ORGANISATION_LOGOS } from "@/data/logos";

interface OrganisationBadgeProps {
  name: string;
  subtitle?: string;
  size?: "sm" | "md";
  theme?: "dark" | "light";
  fullWidth?: boolean;
  title?: string;
}

/**
 * Renders an organisation's authentic official logo alongside its name
 * with consistent sizing, preserved aspect ratio, clean wrapping,
 * and automatic typographic fallback if an official logo is unavailable.
 */
export function OrganisationBadge({
  name,
  subtitle,
  size = "md",
  theme = "dark",
  fullWidth = false,
  title,
}: OrganisationBadgeProps) {
  const asset = ORGANISATION_LOGOS[name];

  const badgeSurfaceClass =
    asset?.surface === "dark"
      ? "border-[#2A2A2E] bg-[#0A0A0C]"
      : "border-[#2A2A2E]/25 bg-[#F5F1E8]";

  const wrapperClass =
    theme === "light"
      ? "border-[#111111]/12 bg-white hover:border-[#8B5CF6]/60"
      : "border-[#2A2A2E] bg-[#0F0F10] hover:border-[#8B5CF6]/65 hover:shadow-[0_0_24px_-10px_rgba(139,92,246,0.45)]";

  const textClass =
    theme === "light" ? "text-[#111111]" : "text-[#F5F1E8]";

  const subClass =
    theme === "light" ? "text-[#4A4A52]" : "text-[#BDB7AE]";

  return (
    <div
      title={title}
      className={`group/logo max-w-full min-w-0 items-center gap-3 border transition-all duration-300 ${
        fullWidth ? "flex w-full" : "inline-flex"
      } ${wrapperClass} ${size === "sm" ? "px-2.5 py-2" : "px-3.5 py-2.5"}`}
    >
      {asset?.logoSrc && (
        <span
          className={`inline-flex shrink-0 items-center justify-center overflow-hidden border transition-transform duration-300 group-hover/logo:scale-[1.03] ${badgeSurfaceClass} ${
            size === "sm" ? "h-7 w-16 px-1.5 py-1" : "h-9 w-20 px-2 py-1"
          }`}
        >
          {/* Using img intentionally preserves exact aspect ratio across SVG & raster brand files */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset.logoSrc}
            alt={asset.alt || `${name} logo`}
            loading="lazy"
            className="h-full w-full object-contain"
          />
        </span>
      )}

      <div className="min-w-0 flex-1">
        <span
          className={`block whitespace-normal break-words font-medium leading-snug ${textClass} ${
            size === "sm" ? "text-xs" : "text-sm"
          }`}
        >
          {name}
        </span>
        {subtitle && (
          <span
            className={`mt-0.5 block whitespace-normal break-words text-[11px] leading-snug ${subClass}`}
          >
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
}
