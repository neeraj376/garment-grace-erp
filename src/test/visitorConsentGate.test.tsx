import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ShopVisitorGate } from '@/components/shop/ShopVisitorGate';

const { invoke, setVisitor } = vi.hoisted(() => ({ invoke: vi.fn(), setVisitor: vi.fn() }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: { functions: { invoke } } }));
vi.mock('@/hooks/useShopVisitor', () => ({ useShopVisitor: () => ({ visitor: null, setVisitor, ready: true }) }));
vi.mock('sonner', () => ({ toast: { error: vi.fn(), success: vi.fn() } }));
vi.mock('@/components/ui/input-otp', () => ({
  InputOTP: ({ value, onChange }: { value: string; onChange: (v: string) => void }) => <input aria-label="Verification code" value={value} onChange={e => onChange(e.target.value)} />,
  InputOTPGroup: () => null, InputOTPSlot: () => null,
}));

describe('Contact gate consent', () => {
  beforeEach(() => vi.clearAllMocks());
  it('starts unchecked and prevents OTP requests until explicit selection', () => {
    render(<ShopVisitorGate>Shop</ShopVisitorGate>);
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).not.toBeChecked();
    expect(checkbox).toBeRequired();
    expect(screen.getByRole('button', { name: 'Send Email OTP' })).toBeDisabled();
    fireEvent.click(checkbox);
    expect(screen.getByRole('button', { name: 'Send Email OTP' })).toBeEnabled();
    fireEvent.click(checkbox);
    expect(screen.getByRole('button', { name: 'Send Email OTP' })).toBeDisabled();
    expect(invoke).not.toHaveBeenCalled();
  });
  it('passes explicit consent to verification and enters the shop only after success', async () => {
    invoke.mockResolvedValueOnce({ data: { email: 'visitor@example.com' }, error: null });
    invoke.mockResolvedValueOnce({ data: { valid: true, visitor: { id: 'test-visitor' } }, error: null });
    render(<ShopVisitorGate>Shop</ShopVisitorGate>);
    fireEvent.change(screen.getByLabelText('Full name'), { target: { value: 'Test Visitor' } });
    fireEvent.change(screen.getByLabelText('Email', { exact: true }), { target: { value: 'visitor@example.com' } });
    fireEvent.click(screen.getByRole('checkbox'));
    fireEvent.click(screen.getByRole('button', { name: 'Send Email OTP' }));
    const code = await screen.findByLabelText('Verification code');
    expect(setVisitor).not.toHaveBeenCalled();
    fireEvent.change(code, { target: { value: '123456' } });
    fireEvent.click(screen.getByRole('button', { name: 'Verify & Continue' }));
    await waitFor(() => expect(invoke).toHaveBeenCalledWith('verify-visitor-email-otp', { body: expect.objectContaining({ marketingConsent: true }) }));
    await waitFor(() => expect(setVisitor).toHaveBeenCalledWith({ id: 'test-visitor' }));
  });
});