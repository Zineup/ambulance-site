import type { Metadata } from "next";

export const SITE_URL = "https://casaambulance.ma";

// Default social-share image used for Open Graph / Twitter cards across the site.
// Twitter falls back to og:image when no twitter:image is set, so og is enough.
export const OG_IMAGE = {
  url: "/images/ambulance-4.jpg",
  alt: "Casa Ambulance - Ambulance privée à Casablanca",
};

// next-intl is configured with localePrefix "as-needed" and defaultLocale "ar",
// so the Arabic version has no prefix and the others are prefixed with /<locale>.
export function localePrefix(locale: string): string {
  return locale === "ar" ? "" : `/${locale}`;
}

/**
 * Builds the canonical URL + hreflang alternates for a localized page.
 *
 * `path` is the locale-agnostic path with a leading slash, or "" for the
 * homepage (e.g. "", "/services", "/services/transport-vsl").
 *
 * IMPORTANT: the canonical points to the CURRENT locale's own URL — not the
 * default locale — so Google indexes every language version as a distinct page
 * instead of collapsing them all onto the Arabic homepage.
 */
export function buildAlternates(
  locale: string,
  path: string = "",
): Metadata["alternates"] {
  const url = (prefix: string) => `${SITE_URL}${prefix}${path}`;
  return {
    canonical: url(localePrefix(locale)),
    languages: {
      ar: url(""),
      "ar-MA": url("/ma"),
      fr: url("/fr"),
      en: url("/en"),
      "x-default": url(""),
    },
  };
}
