// Floating storefront banner for the new Instagram page.
// Dismissal is remembered so the banner stops nagging, but it returns after
// IG_BANNER_RESHOW_DAYS so the campaign stays visible to returning visitors.

export const IG_BANNER_DISMISS_KEY = "originee_instagram_banner_dismissed_at";
export const IG_BANNER_RESHOW_DAYS = 7;

export const INSTAGRAM_NEW_PAGE_URL = "https://www.instagram.com/originalsurpluswholesale/";
export const INSTAGRAM_NEW_PAGE_HANDLE = "@originalsurpluswholesale";

const DAY_MS = 86_400_000;

/** True when the banner should be on screen for this visitor. */
export function shouldShowInstagramBanner(dismissedAt: string | null, nowMs: number): boolean {
  if (!dismissedAt) return true;

  const dismissedMs = Date.parse(dismissedAt);
  // Unreadable or future-dated entries are treated as "never dismissed".
  if (!Number.isFinite(dismissedMs) || dismissedMs > nowMs) return true;

  return nowMs - dismissedMs >= IG_BANNER_RESHOW_DAYS * DAY_MS;
}

export function readInstagramBannerDismissal(): string | null {
  try {
    return localStorage.getItem(IG_BANNER_DISMISS_KEY);
  } catch {
    return null;
  }
}

export function recordInstagramBannerDismissal(nowMs: number = Date.now()): void {
  try {
    localStorage.setItem(IG_BANNER_DISMISS_KEY, new Date(nowMs).toISOString());
  } catch {
    // Storage may be unavailable (private mode); the banner simply reappears.
  }
}
