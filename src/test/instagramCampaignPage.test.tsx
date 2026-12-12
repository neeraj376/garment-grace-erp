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
const invokeBodies = () => invoke.mock.calls.map(call => (call[1] as { body: { dryRun?: boolean } }).body);
describe('Instagram campaign controls', () => {
  beforeEach(() => { vi.clearAllMocks(); upsert.mockResolvedValue({ error: null }); invoke.mockResolvedValue({ data: { eligible: 0 } }); });
  it('uses the supplied Instagram profile and keeps sending closed to contacts who have not opted in', async () => {
    mount();
    expect(screen.getByLabelText('New Instagram page')).toHaveValue('https://www.instagram.com/originee.store/');
    expect(screen.getByRole('button', { name: /opted-in contacts/ })).toBeDisabled();
    for (const name of ['Send email campaign', 'Send SMS campaign']) expect(screen.getByRole('button', { name })).toBeDisabled();
    await waitFor(() => expect(screen.queryByText('Counting all contacts…')).not.toBeInTheDocument());
    // The only function call allowed while nothing is being sent is the opted-in count.
    await waitFor(() => expect(invoke).toHaveBeenCalled());
    expect(invokeBodies().every(body => body.dryRun === true)).toBe(true);
  });
  it('saves the draft without sending or submitting templates', async () => {
    mount();
    await waitFor(() => expect(screen.getByRole('button', { name: 'Save campaign draft' })).toBeEnabled());
    fireEvent.click(screen.getByRole('button', { name: 'Save campaign draft' }));
    await waitFor(() => expect(upsert).toHaveBeenCalledWith(expect.objectContaining({ store_id: 'test-store', instagram_url: 'https://www.instagram.com/originee.store/' })));
    expect(invokeBodies().every(body => body.dryRun === true)).toBe(true);
  });
});
