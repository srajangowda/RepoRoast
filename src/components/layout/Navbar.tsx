"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Star, Menu, X, Flame } from "lucide-react";
import { cn } from "@/lib/utils";

export interface NavbarProps {
  demoMode?: boolean;
}

const NAV_LINKS = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/#examples", label: "Examples" },
  { href: "/compare", label: "Compare" },
  { href: "/styleguide", label: "Styleguide" },
];

export function Navbar({ demoMode = false }: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#FAF8F3]/95 backdrop-blur-md border-b border-[#E4E0D6]">
      <div className="h-20 max-w-[1440px] mx-auto px-gutter-mobile lg:px-margin flex items-center justify-between gap-space-md">
        <div className="flex items-center gap-space-sm shrink-0">
          <Link
            href="/"
            className="flex items-center gap-2.5 group focus-visible:outline-none"
          >
            <span className="w-8 h-8 rounded-lg bg-[#08090B] flex items-center justify-center shadow-[2px_2px_0px_#CDF22B] group-hover:scale-105 transition-transform">
              <Flame className="w-4 h-4 text-[#CDF22B]" />
            </span>
            <span className="flex items-baseline font-headline-sm text-headline-sm uppercase tracking-tight text-primary transition-opacity group-hover:opacity-80">
              REPOROAST
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-secondary-container ml-1" />
            </span>
          </Link>
          {demoMode && (
            <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary-container text-primary font-code-sm text-[11px] font-bold uppercase tracking-wider border border-primary/20">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Demo mode
            </span>
          )}
        </div>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-space-lg"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href !== "/#examples" && pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "font-label-md text-label-md uppercase tracking-wider transition-colors",
                  isActive
                    ? "text-primary font-bold"
                    : "text-on-surface-variant hover:text-primary"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-space-sm sm:gap-space-md shrink-0">
          <Link
            href="/u/torvalds"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-primary/20 bg-surface-container-lowest font-code-sm text-code-sm text-on-surface hover:border-primary transition-colors"
            title="View sample roast"
          >
            <Star className="w-4 h-4 fill-secondary-container text-primary" />
            <span>4.2k</span>
          </Link>
          <Link
            href="/#github-username-input"
            className="inline-flex items-center justify-center px-4 sm:px-5 py-2.5 rounded-full bg-[#08090B] text-surface font-label-md text-[12px] sm:text-label-md uppercase tracking-wider hover:bg-secondary-container hover:text-primary transition-all duration-200 shadow-[2px_2px_0px_#08090B]"
          >
            Analyze now →
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="md:hidden w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-primary border border-border-ivory"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#FAF8F3] border-b border-[#E4E0D6] px-gutter-mobile py-space-md flex flex-col gap-space-sm">
          {demoMode && (
            <span className="inline-flex self-start items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary-container text-primary font-code-sm text-[11px] font-bold uppercase tracking-wider">
              Demo mode
            </span>
          )}
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-2 font-label-md text-label-md uppercase tracking-wider text-on-surface hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
