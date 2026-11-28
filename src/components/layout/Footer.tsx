import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full bg-[#08090B] text-[#FAF8F3] pt-space-3xl pb-space-xl border-t border-[#24262B]">
      <div className="max-w-[1440px] mx-auto px-gutter-mobile lg:px-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-2xl pb-space-2xl border-b border-[#24262B]">
          <div className="lg:col-span-5 flex flex-col justify-between space-y-space-md">
            <div>
              <div className="flex items-baseline font-headline-lg text-headline-lg lg:font-display-lg lg:text-display-lg uppercase tracking-tight text-[#FAF8F3]">
                REPOROAST
                <span className="inline-block w-3 h-3 lg:w-4 lg:h-4 rounded-full bg-secondary-container ml-1.5" />
              </div>
              <p className="font-body-md text-body-md text-[#84847F] mt-space-sm max-w-sm">
                Dissecting developer vanity, brutal repository assessments, and
                unapologetic README critiques.
              </p>
            </div>
            <div className="pt-space-md">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#1B1C1E] border border-[#24262B] font-code-sm text-code-sm text-secondary-container font-medium">
                Built with AI. Free forever.
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-space-lg">
            <div className="space-y-space-md">
              <span className="font-eyebrow text-eyebrow uppercase text-[#84847F] block">
                Product
              </span>
              <ul className="space-y-space-sm font-label-md text-label-md text-[#FAF8F3]/80">
                <li>
                  <Link
                    href="/how-it-works"
                    className="hover:text-secondary-container transition-colors"
                  >
                    How it works
                  </Link>
                </li>
                <li>
                  <Link
                    href="/u/torvalds"
                    className="hover:text-secondary-container transition-colors"
                  >
                    Sample Dashboard
                  </Link>
                </li>
                <li>
                  <Link
                    href="/compare"
                    className="hover:text-secondary-container transition-colors"
                  >
                    Compare Profiles
                  </Link>
                </li>
                <li>
                  <Link
                    href="/u/torvalds/share"
                    className="hover:text-secondary-container transition-colors"
                  >
                    Share Card
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-space-md">
              <span className="font-eyebrow text-eyebrow uppercase text-[#84847F] block">
                Resources
              </span>
              <ul className="space-y-space-sm font-label-md text-label-md text-[#FAF8F3]/80">
                <li>
                  <Link
                    href="/u/torvalds/repo/linux"
                    className="hover:text-secondary-container transition-colors"
                  >
                    README Review
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#examples"
                    className="hover:text-secondary-container transition-colors"
                  >
                    Roast Examples
                  </Link>
                </li>
                <li>
                  <Link
                    href="/styleguide"
                    className="hover:text-secondary-container transition-colors"
                  >
                    Design Styleguide
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-space-md">
              <span className="font-eyebrow text-eyebrow uppercase text-[#84847F] block">
                Company
              </span>
              <ul className="space-y-space-sm font-label-md text-label-md text-[#FAF8F3]/80">
                <li>
                  <Link
                    href="/privacy"
                    className="hover:text-secondary-container transition-colors"
                  >
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/how-it-works"
                    className="hover:text-secondary-container transition-colors"
                  >
                    Methodology
                  </Link>
                </li>
                <li>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-secondary-container transition-colors"
                  >
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-space-lg flex flex-col sm:flex-row items-center justify-between gap-space-md font-code-sm text-code-sm text-[#84847F]">
          <div>© {new Date().getFullYear()} REPOROAST. All rights unreserved. Rip your README.</div>
          <div>
            Designed &amp; developed by{" "}
            <a
              href="https://srajang.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FAF8F3] hover:text-secondary-container underline transition-colors"
            >
              Srajan G
            </a>
          </div>
          <div className="flex items-center gap-space-md">
            <span>SYSTEM: OPERATIONAL</span>
            <span className="w-1.5 h-1.5 rounded-full bg-secondary-container animate-pulse" />
          </div>
        </div>
      </div>
    </footer>
  );
}
