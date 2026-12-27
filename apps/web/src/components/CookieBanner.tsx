"use client";

import { useState } from "react";
import { colors } from "@juneeth/tokens";

export function CookieBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed bottom-0 left-0 right-0 z-40 px-4 py-3 text-white shadow-lg"
      style={{ backgroundColor: colors.bannerBlack }}
    >
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="text-xs text-slate-200 sm:text-sm">
          We use essential cookies to keep your cart and site preferences
          working smoothly.
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => setDismissed(true)}
            className="rounded-lg border border-white/30 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/10"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            className="rounded-lg px-3.5 py-1.5 text-xs font-bold text-white"
            style={{ backgroundColor: colors.emeraldCta }}
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
