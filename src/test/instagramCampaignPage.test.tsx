import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import InstagramCampaign from '@/pages/InstagramCampaign';

const { upsert, invoke } = vi.hoisted(() => ({ upsert: vi.fn(), invoke: vi.fn() }));
vi.mock('@/hooks/useStore', () => ({ useStore: () => ({ storeId: 'test-store' }) }));
vi.mock('@/hooks/use-toast', () => ({ useToast: () => ({ toast: vi.fn() }) }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: {
  from: (table: string) => {
    const query = {
      select: () => query, eq: () => query, order: () => query,
      maybeSingle: async () => ({ data: null, error: null }),
      range: async () => ({ data: table === 'customers' ? [{ mobile: '+919876543210', email: 'hello@example.com' }] : [{ phone: '9876543210', email: 'HELLO@example.com' }], error: null }),
      upsert,
    };
    return query;
  }, functions: { invoke },
} }));
const mount = () => render(<QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}><InstagramCampaign /></QueryClientProvider>);
describe('Instagram campaign controls', () => {
  beforeEach(() => { vi.clearAllMocks(); upsert.mockResolvedValue({ error: null }); });
  it('keeps all channels on hold and uses the supplied Instagram profile', async () => {
    mount();
    expect(screen.getByLabelText('New Instagram page')).toHaveValue('https://www.instagram.com/originalsurpluswholesale/');
    for (const name of ['Send WhatsApp campaign', 'Send email campaign', 'Send SMS campaign']) expect(screen.getByRole('button', { name })).toBeDisabled();
    await waitFor(() => expect(screen.queryByText('Counting all contacts…')).not.toBeInTheDocument());
    expect(invoke).not.toHaveBeenCalled();
  });
  it('saves the draft without sending or submitting templates', async () => {
    mount();
    await waitFor(() => expect(screen.getByRole('button', { name: 'Save campaign draft' })).toBeEnabled());
    fireEvent.click(screen.getByRole('button', { name: 'Save campaign draft' }));
    await waitFor(() => expect(upsert).toHaveBeenCalledWith(expect.objectContaining({ store_id: 'test-store', instagram_url: 'https://www.instagram.com/originalsurpluswholesale/' })));
    expect(invoke).not.toHaveBeenCalled();
  });
});
