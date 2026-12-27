import Link from "next/link";
import { FOOTER_COLUMNS, SITE_METADATA } from "@juneeth/core";
import { colors } from "@juneeth/tokens";

export function SiteFooter() {
  return (
    <footer
      className="border-t border-slate-200 px-6 py-14 text-white"
      style={{ backgroundColor: colors.slateTealDark }}
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <p className="mb-3 text-lg font-bold">{SITE_METADATA.brandName}</p>
            <p className="text-sm leading-relaxed text-slate-300">
              Agile consulting and live virtual SAFe® certification academy
              helping leaders and teams scale with confidence.
            </p>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <div key={column.heading}>
              <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-200">
                {column.heading}
              </h3>
              <ul className="space-y-2">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      prefetch={false}
                      className="text-sm text-slate-300 transition hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-slate-300 sm:flex-row">
          <p>© {new Date().getFullYear()} {SITE_METADATA.brandName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-2">
            {["Visa", "Mastercard", "PayPal", "Apple Pay", "Google Pay"].map(
              (method) => (
                <span
                  key={method}
                  className="rounded border border-white/25 px-2 py-0.5 text-[11px] font-medium"
                >
                  {method}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
