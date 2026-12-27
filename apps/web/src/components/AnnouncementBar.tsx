"use client";

import { useState } from "react";
import Link from "next/link";
import { SITE_METADATA } from "@juneeth/core";
import { colors } from "@juneeth/tokens";

export function AnnouncementBar() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(SITE_METADATA.promoCode);
    } catch {
      // Clipboard may be unavailable in restricted contexts.
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="w-full px-4 py-2 text-center text-xs font-medium text-white sm:text-sm"
      style={{ backgroundColor: colors.blueAccent }}
    >
      <div className="mx-auto flex max-w-[1260px] flex-wrap items-center justify-center gap-2">
        <span>💸 {SITE_METADATA.announcementText}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="rounded bg-white/20 px-2 py-0.5 text-xs font-semibold text-white transition hover:bg-white/30"
        >
          {copied ? "Copied!" : "Copy Code"}
        </button>
        <Link
          href="/early-bird-offer"
          prefetch={false}
          className="underline underline-offset-2 hover:text-white/90"
        >
          View Offer
        </Link>
      </div>
    </div>
  );
}
