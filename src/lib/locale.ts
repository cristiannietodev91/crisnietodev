export const LOCALES = ["en", "es"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_COOKIE = "locale";

export const SITE_URL = "https://crisnietodev.vercel.app";

export function isLocale(value: string | undefined | null): value is Locale {
  return value === "en" || value === "es";
}

export function stripLocalePrefix(pathname: string): string {
  for (const locale of LOCALES) {
    if (pathname === `/${locale}`) {
      return "/";
    }
    if (pathname.startsWith(`/${locale}/`)) {
      return pathname.slice(locale.length + 1);
    }
  }
  return pathname || "/";
}

export function withLocale(locale: Locale, href: string): string {
  const hashIndex = href.indexOf("#");
  const hash = hashIndex >= 0 ? href.slice(hashIndex) : "";
  const withoutHash = hashIndex >= 0 ? href.slice(0, hashIndex) : href;
  const path = withoutHash.startsWith("/") ? withoutHash : `/${withoutHash}`;
  const normalized = path === "" ? "/" : path;

  if (locale === DEFAULT_LOCALE) {
    return `${normalized}${hash}`;
  }

  if (normalized === "/") {
    return `/${locale}${hash}`;
  }

  return `/${locale}${normalized}${hash}`;
}

export function absoluteUrl(locale: Locale, path: string): string {
  const publicPath = withLocale(locale, path);
  if (publicPath === "/") {
    return SITE_URL;
  }
  return `${SITE_URL}${publicPath}`;
}

export function metadataAlternates(locale: Locale, path: string) {
  return {
    canonical: absoluteUrl(locale, path),
    languages: {
      en: absoluteUrl("en", path),
      es: absoluteUrl("es", path),
      "x-default": absoluteUrl("en", path),
    },
  };
}

export function interpolate(
  template: string,
  vars: Record<string, string>
): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => vars[key] ?? `{${key}}`);
}
