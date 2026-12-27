import { SITE_METADATA } from "@juneeth/core";
import { colors } from "@juneeth/tokens";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-[1200px] flex-col items-center justify-center px-6 py-16 text-center">
      <p
        className="mb-4 rounded-full px-4 py-1 text-sm font-semibold text-white"
        style={{ backgroundColor: colors.blueAccent }}
      >
        {SITE_METADATA.announcementText}
      </p>
      <h1
        className="mb-3 text-4xl font-bold tracking-tight"
        style={{ color: colors.navyPrimary }}
      >
        {SITE_METADATA.brandName}
      </h1>
      <p className="max-w-xl text-base" style={{ color: colors.textMuted }}>
        Software Factory initialized. Specs, shared core, web, mobile, and
        verification harnesses are ready for Step 2.
      </p>
    </main>
  );
}
