import { describe, expect, it } from 'vitest';
import {
  IG_BANNER_RESHOW_DAYS,
  INSTAGRAM_NEW_PAGE_HANDLE,
  INSTAGRAM_NEW_PAGE_URL,
  shouldShowInstagramBanner,
} from '@/lib/instagramBanner';

const DAY_MS = 86_400_000;
const NOW = Date.parse('2026-12-12T12:00:00.000Z');

const iso = (daysAgo: number) => new Date(NOW - daysAgo * DAY_MS).toISOString();

describe('Instagram floating banner visibility', () => {
  it('shows the banner when it was never dismissed', () => {
    expect(shouldShowInstagramBanner(null, NOW)).toBe(true);
  });

  it('keeps the banner hidden while the dismissal is still recent', () => {
    expect(shouldShowInstagramBanner(iso(0), NOW)).toBe(false);
    expect(shouldShowInstagramBanner(iso(1), NOW)).toBe(false);
    expect(shouldShowInstagramBanner(iso(IG_BANNER_RESHOW_DAYS - 0.01), NOW)).toBe(false);
  });

  it('brings the banner back once the re-show window has passed', () => {
    expect(shouldShowInstagramBanner(iso(IG_BANNER_RESHOW_DAYS), NOW)).toBe(true);
    expect(shouldShowInstagramBanner(iso(IG_BANNER_RESHOW_DAYS + 1), NOW)).toBe(true);
  });

  it('treats unreadable or future-dated dismissal records as never dismissed', () => {
    expect(shouldShowInstagramBanner('not-a-date', NOW)).toBe(true);
    expect(shouldShowInstagramBanner(iso(-1), NOW)).toBe(true);
  });

  it('points at the new Instagram page', () => {
    expect(INSTAGRAM_NEW_PAGE_URL).toBe('https://www.instagram.com/originalsurpluswholesale/');
    expect(INSTAGRAM_NEW_PAGE_HANDLE).toBe('@originalsurpluswholesale');
  });
});
