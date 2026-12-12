import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import InstagramInvoiceStrip from '@/components/invoicing/InstagramInvoiceStrip';
import {
  INSTAGRAM_INVOICE_LINE,
  INSTAGRAM_NEW_PAGE_URL,
  instagramInvoiceDisplayUrl,
} from '@/lib/instagramInvoice';
import { INSTAGRAM_INVOICE_LINE as FUNCTION_LINE, INSTAGRAM_NEW_PAGE_URL as FUNCTION_URL } from '../../supabase/functions/_shared/instagramPage';

describe('Instagram line at the top of every invoice', () => {
  it('renders a follow link pointing at the new Instagram page', () => {
    render(<InstagramInvoiceStrip />);

    const link = screen.getByRole('link', { name: 'instagram.com/originalsurpluswholesale' });
    expect(link).toHaveAttribute('href', 'https://www.instagram.com/originalsurpluswholesale/');
    expect(link).toHaveAttribute('target', '_blank');
    expect(screen.getByText(/Follow us on Instagram for new arrivals & stock updates/i)).toBeInTheDocument();
  });

  it('shows the address without protocol, www or trailing slash', () => {
    expect(instagramInvoiceDisplayUrl('https://www.instagram.com/originalsurpluswholesale/')).toBe(
      'instagram.com/originalsurpluswholesale',
    );
    expect(INSTAGRAM_INVOICE_LINE).toBe(
      'Follow us on Instagram for new arrivals & stock updates: instagram.com/originalsurpluswholesale',
    );
  });

  it('uses the same page in the invoice email and invoice image', () => {
    expect(FUNCTION_URL).toBe(INSTAGRAM_NEW_PAGE_URL);
    expect(FUNCTION_LINE).toBe(INSTAGRAM_INVOICE_LINE);
  });
});
