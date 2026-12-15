import React from "react";

interface PageContainerProps {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "section";
}

/**
 * Shared global layout container enforcing unified viewport utilization,
 * fluid horizontal clamp() padding, and ultrawide max-width cap across all sections.
 */
export function PageContainer({
  children,
  className = "",
  as: Component = "div",
}: PageContainerProps) {
  return (
    <Component className={`pn-container ${className}`.trim()}>
      {children}
    </Component>
  );
}
