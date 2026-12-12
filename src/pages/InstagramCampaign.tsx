import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { FunctionsHttpError } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import { useStore } from '@/hooks/useStore';
import { useToast } from '@/hooks/use-toast';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { campaignAudience, campaignMessages, campaignSchema, type InstagramCampaignDraft } from '@/lib/instagramCampaign';

const initial = campaignMessages('https://www.instagram.com/originalsurpluswholesale/');
export default function InstagramCampaign() {
  const { storeId } = useStore();
  const { toast } = useToast();
  const client = useQueryClient();
  const [edited, setEdited] = useState<InstagramCampaignDraft | null>(null);
  const [reviewResult, setReviewResult] = useState<string>('Not submitted from this screen.');
  const saved = useQuery({ queryKey: ['instagram-campaign-draft', storeId], enabled: !!storeId, queryFn: async () => {
    const { data, error } = await supabase.from('instagram_campaign_drafts').select('*').eq('store_id', storeId!).maybeSingle();
    if (error) throw error;
    return data;
  }});
  const draft = edited || saved.data || initial;
  const update = (key: keyof InstagramCampaignDraft, value: string) => setEdited({ ...draft, [key]: value });
  const audience = useQuery({ queryKey: ['instagram-campaign-audience', storeId], enabled: !!storeId, queryFn: async () => {
    const customers: { mobile: string | null; email: string | null }[] = [];
    const visitors: { phone: string | null; email: string | null }[] = [];
    await Promise.all([
      (async () => { for (let offset = 0; ; offset += 1000) {
        const { data, error } = await supabase.from('customers').select('mobile,email').eq('store_id', storeId!).order('id').range(offset, offset + 999);
        if (error) throw error; customers.push(...data); if (data.length < 1000) break;
      } })(),
      (async () => { for (let offset = 0; ; offset += 1000) {
        const { data, error } = await supabase.from('shop_visitors').select('phone,email').order('id').range(offset, offset + 999);
        if (error) throw error; visitors.push(...data); if (data.length < 1000) break;
      } })(),
    ]);
    return campaignAudience(customers, visitors);
  }});
  const save = useMutation({ mutationFn: async () => {
    const values = campaignSchema.parse(draft);
    if (!storeId) throw new Error('Store access is required.');
    const { error } = await supabase.from('instagram_campaign_drafts').upsert({
      store_id: storeId, instagram_url: values.instagram_url!, template_name: values.template_name!,
      whatsapp_body: values.whatsapp_body!, email_subject: values.email_subject!,
      email_body: values.email_body!, sms_body: values.sms_body!, updated_at: new Date().toISOString(),
    });
    if (error) throw error;
  }, onSuccess: () => { client.invalidateQueries({ queryKey: ['instagram-campaign-draft', storeId] }); toast({ title: 'Campaign draft saved' }); }, onError: e => toast({ title: 'Could not save draft', description: e.message, variant: 'destructive' }) });
  const template = useMutation({ mutationFn: async (action: 'create' | 'get') => {
    const values = campaignSchema.parse(draft);
    if (action === 'create' && (!values.whatsapp_body.includes(values.instagram_url) || values.whatsapp_body.includes('{{'))) throw new Error('Include your Instagram link in the WhatsApp body. This campaign uses a static message without variables.');
    const { data, error } = await supabase.functions.invoke('whatsapp-template-admin', { body: { action, name: values.template_name, body: values.whatsapp_body, category: 'Marketing' } });
    if (error) throw new Error(error instanceof FunctionsHttpError ? await error.context.text() : error.message);
    if (!data?.ok) throw new Error(data?.error || 'Template request failed.');
    return { action, data };
  }, onSuccess: ({ action, data }) => { setReviewResult(JSON.stringify(data, null, 2)); toast({ title: action === 'create' ? 'Template submitted for review — not approved yet' : 'Latest template response received' }); }, onError: e => toast({ title: 'Template request failed', description: e.message, variant: 'destructive' }) });
  const copy = async (text: string) => { try { await navigator.clipboard.writeText(text); toast({ title: 'Copied' }); } catch { toast({ title: 'Copy unavailable', description: 'Select and copy the text manually.' }); } };
  return <Card>
    <CardHeader><div className="flex flex-wrap justify-between gap-2"><CardTitle>New Instagram invitation</CardTitle><Badge variant="secondary">Draft · no messages sent</Badge></div></CardHeader>
    <CardContent className="space-y-6">
      <p className="text-sm text-muted-foreground">Prepare a marketing invitation for Customers and Shop Visitors. Duplicates are removed per channel; having contact details is not proof of marketing consent.</p>
      {audience.isPending ? <p>Counting all contacts…</p> : audience.isError ? <p role="alert">Could not load audience: {audience.error.message}</p> : <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-lg border p-4"><p className="text-sm text-muted-foreground">Unique phone numbers</p><p className="text-2xl font-semibold">{audience.data.phones.toLocaleString()}</p><p className="text-xs text-muted-foreground">{audience.data.indianMobiles.toLocaleString()} match Indian mobile format</p></div>
        <div className="rounded-lg border p-4"><p className="text-sm text-muted-foreground">Unique valid-format emails</p><p className="text-2xl font-semibold">{audience.data.emails.toLocaleString()}</p><p className="text-xs text-muted-foreground">Not added to phone totals: people may overlap</p></div>
        <div className="rounded-lg border p-4"><p className="text-sm text-muted-foreground">Customer-only phone numbers</p><p className="text-2xl font-semibold">{audience.data.additionalCustomers.toLocaleString()}</p><p className="text-xs text-muted-foreground">Not already in Shop Visitors</p></div>
      </div>}
      {saved.isError && <p role="alert">Could not load saved draft: {saved.error.message}</p>}
      <div className="space-y-2"><Label htmlFor="campaign-instagram">New Instagram page</Label><Input id="campaign-instagram" value={draft.instagram_url} onChange={e => update('instagram_url', e.target.value)} /><Button variant="outline" onClick={() => { const parsed = campaignSchema.shape.instagram_url.safeParse(draft.instagram_url); if (!parsed.success) { toast({ title: 'Enter a valid Instagram profile link', variant: 'destructive' }); return; } setEdited({ ...campaignMessages(parsed.data), template_name: draft.template_name }); }}>Regenerate messages with this link</Button></div>
      <div className="space-y-2"><Label htmlFor="campaign-template">Meta template name</Label><Input id="campaign-template" value={draft.template_name} onChange={e => update('template_name', e.target.value)} /><p className="text-xs text-muted-foreground">Category: MARKETING · Language: English · Static body, no variables or buttons.</p></div>
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="space-y-2"><Label htmlFor="campaign-whatsapp">WhatsApp message</Label><Textarea id="campaign-whatsapp" className="min-h-[260px]" value={draft.whatsapp_body} onChange={e => update('whatsapp_body', e.target.value)} /><Button variant="outline" onClick={() => copy(draft.whatsapp_body)}>Copy WhatsApp message</Button><p className="text-xs text-muted-foreground">Only the store owner can submit a template. Approval does not confirm recipient consent.</p></div>
        <div className="space-y-2"><Label htmlFor="campaign-email-subject">Email subject</Label><Input id="campaign-email-subject" value={draft.email_subject} onChange={e => update('email_subject', e.target.value)} /><Label htmlFor="campaign-email">Email message</Label><Textarea id="campaign-email" className="min-h-[212px]" value={draft.email_body} onChange={e => update('email_body', e.target.value)} /><Button variant="outline" onClick={() => copy(`${draft.email_subject}\n\n${draft.email_body}`)}>Copy email message</Button></div>
        <div className="space-y-2"><Label htmlFor="campaign-sms">SMS message</Label><Textarea id="campaign-sms" className="min-h-[260px]" value={draft.sms_body} onChange={e => update('sms_body', e.target.value)} /><p className="text-xs text-muted-foreground">{draft.sms_body.length} characters · May be billed as multiple SMS segments.</p><Button variant="outline" onClick={() => copy(draft.sms_body)}>Copy SMS message</Button></div>
      </div>
      <div className="flex flex-wrap gap-2"><Button disabled={save.isPending || saved.isPending} onClick={() => save.mutate()}>Save campaign draft</Button><Button variant="outline" disabled={template.isPending} onClick={() => { if (window.confirm('Submit this WhatsApp wording to Meta through your existing WhatsApp service? This does not send any messages to contacts.')) template.mutate('create'); }}>Submit WhatsApp template for approval</Button><Button variant="outline" disabled={template.isPending} onClick={() => template.mutate('get')}>Check Meta template status</Button></div>
      <details><summary className="cursor-pointer text-sm font-medium">Template service response</summary><pre className="mt-2 max-h-64 overflow-auto whitespace-pre-wrap rounded-md bg-muted p-3 text-xs">{reviewResult}</pre></details>
      <div className="rounded-lg border p-4 space-y-2"><h3 className="font-semibold">Sending</h3><p className="text-sm text-muted-foreground">WhatsApp goes only to visitors who ticked the store-updates checkbox, skipping anyone who replied STOP or already got it. Promotional email needs a dedicated marketing email service with unsubscribe handling; email/SMS connection was not completed. SMS needs a provider-approved promotional sender/template and applicable Indian DLT registration. Your existing OTP SMS template cannot be used for this campaign.</p><div className="flex flex-wrap gap-2"><InstagramWhatsappSend /><Button disabled>Send email campaign</Button><Button disabled>Send SMS campaign</Button></div><p className="text-xs text-muted-foreground">No contacts are imported into a provider and no messages are sent by saving or reviewing this draft.</p></div>
    </CardContent>
  </Card>;
}

function InstagramWhatsappSend() {
  const { toast } = useToast();
  const call = async (dryRun: boolean) => {
    const { data, error } = await supabase.functions.invoke('send-instagram-invite', { body: { dryRun } });
    if (error) throw new Error(error instanceof FunctionsHttpError ? await error.context.text() : error.message);
    return data as { eligible: number; sent?: number; failed?: number };
  };
  const count = useQuery({ queryKey: ['instagram-invite-eligible'], queryFn: () => call(true) });
  const send = useMutation({
    mutationFn: () => call(false),
    onSuccess: (d) => { toast({ title: `Sent ${d.sent ?? 0}, failed ${d.failed ?? 0}` }); count.refetch(); },
    onError: (e: Error) => toast({ title: 'Sending failed', description: e.message, variant: 'destructive' }),
  });
  const n = count.data?.eligible ?? 0;
  return <Button disabled={!n || send.isPending} onClick={() => { if (window.confirm(`Send the approved Instagram WhatsApp template to ${n} opted-in contacts?`)) send.mutate(); }}>
    {send.isPending ? 'Sending…' : `Send WhatsApp to ${count.isLoading ? '…' : n} opted-in contacts`}
  </Button>;
}
