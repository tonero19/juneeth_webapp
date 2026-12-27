/**
 * Shared design tokens extracted from https://juneethconsulting.de/
 * Consumed by both apps/web (Next.js) and apps/mobile (Expo React Native).
 */
export const colors = {
  background: "#ffffff",
  surfaceSubtle: "#f8fafc",
  navyPrimary: "#0f3a77",
  navyDeep: "#0f4c81",
  slateTeal: "#35515d",
  slateTealDark: "#243841",
  blueAccent: "#1292ee",
  royalBlue: "#334fb4",
  emeraldCta: "#008060",
  emeraldCtaHover: "#00664d",
  emeraldLive: "#34d399",
  emeraldProgress: "#55bc75",
  textBody: "#4d4d4d",
  textMuted: "#64748b",
  bannerBlack: "#000000",
} as const;

export const typography = {
  fontSansPrimary: "'Nunito Sans', 'Proxima Nova', system-ui, -apple-system, sans-serif",
  fontSansUi: "'Inter', system-ui, -apple-system, sans-serif",
} as const;

export const layout = {
  maxWidthContainer: 1200,
  maxWidthWide: 1260,
} as const;
