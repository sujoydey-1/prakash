import React from "react";

interface MonogramProps {
  className?: string;
  size?: number;
  variant?: "chrome" | "light" | "dark";
}

/**
 * Executive PN Monogram representing Prakash Nimbalkar.
 * Designed with architectural hairline framing in ivory, chrome, and subtle violet accent.
 */
export function Monogram({
  className = "",
  size = 40,
  variant = "chrome",
}: MonogramProps) {
  const strokeColor =
    variant === "dark"
      ? "#111111"
      : variant === "light"
        ? "#F5F1E8"
        : "#D9D6CF";

  const letterColor =
    variant === "dark" ? "#111111" : "#F5F1E8";

  const accentColor = variant === "dark" ? "#111111" : "#A78BFA";
  const secondaryStroke = variant === "dark" ? "#111111" : "#D9D6CF";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle architectural bevel executive crest */}
      <rect
        x="3"
        y="3"
        width="58"
        height="58"
        rx="2"
        stroke={strokeColor}
        strokeOpacity="0.45"
        strokeWidth="1.25"
      />
      <path
        d="M9 3H55M9 61H55"
        stroke={strokeColor}
        strokeOpacity="0.85"
        strokeWidth="1.25"
      />
      {/* P stem & bowl */}
      <path
        d="M17 45V19H27.5C31.9 19 35 21.8 35 26C35 30.2 31.9 33 27.5 33H17"
        stroke={letterColor}
        strokeWidth="2.1"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Interlocking N */}
      <path
        d="M32 45V19L47 45V19"
        stroke={secondaryStroke}
        strokeWidth="2.1"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Subtle violet keystone accent */}
      <circle cx="53" cy="11" r="1.5" fill={accentColor} />
    </svg>
  );
}
