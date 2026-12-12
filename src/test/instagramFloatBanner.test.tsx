import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import InstagramFloatBanner from '@/components/shop/InstagramFloatBanner';
import { IG_BANNER_DISMISS_KEY } from '@/lib/instagramBanner';

describe('Instagram floating banner', () => {
  beforeEach(() => localStorage.clear());

  it('shows the new page link and hides itself when dismissed', () => {
    render(<InstagramFloatBanner />);

    const link = screen.getByRole('link', { name: /Follow the page/i });
    expect(link).toHaveAttribute('href', 'https://www.instagram.com/originalsurpluswholesale/');
    expect(link).toHaveAttribute('target', '_blank');
    expect(screen.getByText('@originalsurpluswholesale')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Dismiss Instagram banner' }));

    expect(screen.queryByRole('link', { name: /Follow the page/i })).toBeNull();
    expect(localStorage.getItem(IG_BANNER_DISMISS_KEY)).toBeTruthy();
  });

  it('stays hidden for a visitor who dismissed it recently', () => {
    localStorage.setItem(IG_BANNER_DISMISS_KEY, new Date().toISOString());
    render(<InstagramFloatBanner />);
    expect(screen.queryByRole('link', { name: /Follow the page/i })).toBeNull();
  });

  it('returns for a visitor whose dismissal is older than the re-show window', () => {
    localStorage.setItem(
      IG_BANNER_DISMISS_KEY,
      new Date(Date.now() - 30 * 86_400_000).toISOString(),
    );
    render(<InstagramFloatBanner />);
    expect(screen.getByRole('link', { name: /Follow the page/i })).toBeInTheDocument();
  });
});
