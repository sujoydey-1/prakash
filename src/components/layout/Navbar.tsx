"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { BASE_NAV_ITEMS, SITE_CONFIG, type NavItem } from "@/data/site-config";
import { PUBLISHED_ARTICLES } from "@/data/articles";
import { scrollToSection } from "@/lib/scroll";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: NavItem[] = useMemo(
    () =>
      PUBLISHED_ARTICLES.length > 0
        ? [
            ...BASE_NAV_ITEMS.slice(0, 5),
            { label: "Insights", href: "/#insights", id: "insights" },
            BASE_NAV_ITEMS[5],
          ]
        : BASE_NAV_ITEMS,
    []
  );

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.id);

    const updateActiveSection = () => {
      if (window.scrollY < 48) {
        setActiveId("home");
        return;
      }
      const docHeight = document.documentElement.scrollHeight;
      if (window.innerHeight + window.scrollY >= docHeight - 32) {
        setActiveId(sectionIds[sectionIds.length - 1] ?? "contact");
        return;
      }

      const probeY = Math.min(220, window.innerHeight * 0.28);
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          setActiveId(sectionIds[i]);
          return;
        }
      }
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [navItems]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-[#2A2A2E] bg-[#050505]/92 py-3 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.8)] backdrop-blur-md"
          : "bg-gradient-to-b from-[#050505]/90 via-[#050505]/40 to-transparent py-4"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Typographic Brand Identity */}
        {isHome ? (
          <a
            href="#home"
            onClick={(e) => {
              setActiveId("home");
              scrollToSection(e, "home");
            }}
            className="inline-flex shrink-0 items-center whitespace-nowrap py-0.5 font-editorial text-[19px] font-medium tracking-[0.01em] text-[#F5F1E8] transition-colors duration-200 hover:text-white focus-visible:rounded lg:text-[22px]"
          >
            {SITE_CONFIG.name}
          </a>
        ) : (
          <Link
            href="/"
            prefetch={false}
            className="inline-flex shrink-0 items-center whitespace-nowrap py-0.5 font-editorial text-[19px] font-medium tracking-[0.01em] text-[#F5F1E8] transition-colors duration-200 hover:text-white focus-visible:rounded lg:text-[22px]"
          >
            {SITE_CONFIG.name}
          </Link>
        )}

        {/* Desktop & Tablet Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-3.5 md:flex lg:gap-7">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            const classes = `relative whitespace-nowrap py-1 text-xs font-medium tracking-[0.04em] transition-colors duration-200 lg:text-[13px] lg:tracking-[0.06em] ${
              isActive
                ? "text-[#F5F1E8]"
                : "text-[#BDB7AE] hover:text-[#F5F1E8]"
            }`;
            const underline = (
              <span
                aria-hidden="true"
                className={`absolute bottom-0 left-0 h-[1px] bg-[#A78BFA] transition-all duration-300 ${
                  isActive ? "w-full opacity-100" : "w-0 opacity-0"
                }`}
              />
            );

            return isHome ? (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  setActiveId(item.id);
                  scrollToSection(e, item.id);
                }}
                className={classes}
              >
                {item.label}
                {underline}
              </a>
            ) : (
              <Link
                key={item.id}
                href={item.href}
                prefetch={false}
                className={classes}
              >
                {item.label}
                {underline}
              </Link>
            );
          })}
        </nav>

        {/* Primary CTA + Mobile Trigger */}
        <div className="flex items-center gap-3">
          {isHome ? (
            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, "contact")}
              className="hidden items-center gap-1.5 whitespace-nowrap border border-[#F5F1E8] bg-[#F5F1E8] px-3.5 py-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#111111] transition-all duration-300 hover:shadow-[0_0_24px_-4px_rgba(139,92,246,0.55)] sm:inline-flex lg:px-5 lg:py-2 lg:text-[11px]"
            >
              Work With Me
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <Link
              href="/#contact"
              prefetch={false}
              className="hidden items-center gap-1.5 whitespace-nowrap border border-[#F5F1E8] bg-[#F5F1E8] px-3.5 py-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#111111] transition-all duration-300 hover:shadow-[0_0_24px_-4px_rgba(139,92,246,0.55)] sm:inline-flex lg:px-5 lg:py-2 lg:text-[11px]"
            >
              Work With Me
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center border border-[#2A2A2E] bg-[#151517] text-[#F5F1E8] transition-colors hover:border-[#8B5CF6] md:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-b border-[#2A2A2E] bg-[#050505]/98 px-6 pb-8 pt-4 backdrop-blur-lg md:hidden"
        >
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
              {navItems.map((item) => {
                const isActive = activeId === item.id;
                const rowClasses = `flex items-center justify-between border-b border-[#2A2A2E]/70 py-3.5 text-base font-medium transition-colors ${
                  isActive ? "text-[#A78BFA]" : "text-[#F5F1E8]/90 hover:text-[#A78BFA]"
                }`;

                return isHome ? (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      setActiveId(item.id);
                      setMobileOpen(false);
                      scrollToSection(e, item.id);
                    }}
                    className={rowClasses}
                  >
                    <span>{item.label}</span>
                    <span className="text-xs uppercase tracking-widest text-[#BDB7AE]">
                      {isActive ? "Active" : ""}
                    </span>
                  </a>
                ) : (
                  <Link
                    key={item.id}
                    href={item.href}
                    prefetch={false}
                    onClick={() => setMobileOpen(false)}
                    className={rowClasses}
                  >
                    <span>{item.label}</span>
                    <span className="text-xs uppercase tracking-widest text-[#BDB7AE]">
                      {isActive ? "Active" : ""}
                    </span>
                  </Link>
                );
              })}

              <div className="pt-5">
                {isHome ? (
                  <a
                    href="#contact"
                    onClick={(e) => {
                      setMobileOpen(false);
                      scrollToSection(e, "contact");
                    }}
                    className="flex w-full items-center justify-center gap-2 bg-[#F5F1E8] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#111111] transition-all hover:shadow-[0_0_24px_-4px_rgba(139,92,246,0.55)]"
                  >
                    Work With Me
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    href="/#contact"
                    prefetch={false}
                    onClick={() => setMobileOpen(false)}
                    className="flex w-full items-center justify-center gap-2 bg-[#F5F1E8] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#111111] transition-all hover:shadow-[0_0_24px_-4px_rgba(139,92,246,0.55)]"
                  >
                    Work With Me
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </nav>
          </div>
      )}
    </header>
  );
}
