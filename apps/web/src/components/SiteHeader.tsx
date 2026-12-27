"use client";

import { useState } from "react";
import Link from "next/link";
import { NAV_LINKS, PLACEMENT_TEST_URL, SITE_METADATA } from "@juneeth/core";
import { colors } from "@juneeth/tokens";
import { useShell } from "./ShellContext";

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totals, setCartOpen, setSearchOpen } = useShell();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1260px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span
            className="flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold text-white"
            style={{ backgroundColor: colors.navyPrimary }}
            aria-hidden="true"
          >
            JC
          </span>
          <span
            className="text-base font-bold tracking-tight sm:text-lg"
            style={{ color: colors.navyPrimary }}
          >
            {SITE_METADATA.brandName}
          </span>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-4 xl:flex"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              prefetch={false}
              className="whitespace-nowrap text-xs font-semibold text-slate-700 transition hover:text-[#0f3a77]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Open course search"
            className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Search
          </button>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label="Open shopping cart"
            className="relative rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Cart ({totals.itemCount})
          </button>

          <Link
            href={PLACEMENT_TEST_URL}
            prefetch={false}
            className="hidden rounded-lg px-3.5 py-2 text-xs font-bold text-white transition sm:inline-block"
            style={{ backgroundColor: colors.emeraldCta }}
          >
            Take Placement Test
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileOpen}
            className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 xl:hidden"
          >
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-slate-200 bg-white px-4 py-4 xl:hidden"
        >
          <ul className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block text-sm font-semibold text-slate-700 hover:text-[#0f3a77]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={PLACEMENT_TEST_URL}
                onClick={() => setMobileOpen(false)}
                className="mt-1 inline-block rounded-lg px-4 py-2 text-sm font-bold text-white"
                style={{ backgroundColor: colors.emeraldCta }}
              >
                Take Placement Test
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
