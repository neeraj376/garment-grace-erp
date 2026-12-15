import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useStore } from "@/hooks/useStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Send, Users, CheckCircle2, AlertCircle, Loader2, MessageCircle, Search } from "lucide-react";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { format } from "date-fns";
import InstagramCampaign from "@/pages/InstagramCampaign";
import { buildMarketingAudience, type AudienceRow, type AudienceSource } from "@/lib/marketingAudience";

interface Stats {
  total: number;
  invited: number;
  pending: number;
}

interface MsgLog {
  id: string;
  phone: string;
  status: string;
  error: string | null;
  created_at: string;
  customer_id: string | null;
}

const MAX_ROWS_SHOWN = 300;
const SOURCE_LABEL: Record<AudienceSource, string> = { customer: "Customer", visitor: "Shop visitor" };

// The Data API returns at most 1,000 rows per request, so read every page.
async function fetchAll<T>(page: (from: number, to: number) => PromiseLike<{ data: T[] | null; error: unknown }>): Promise<T[]> {
  const out: T[] = [];
  for (;;) {
    const { data, error } = await page(out.length, out.length + 999);
    if (error) throw error;
    if (!data || data.length === 0) return out;
    out.push(...data);
  }
}

export default function Marketing() {
  const { storeId } = useStore();
  const { toast } = useToast();
  const [stats, setStats] = useState<Stats>({ total: 0, invited: 0, pending: 0 });
  const [logs, setLogs] = useState<MsgLog[]>([]);
  const [customers, setCustomers] = useState<AudienceRow[]>([]);
  const [source, setSource] = useState<"all" | AudienceSource>("all");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "pending" | "invited">("all");
  const [resend, setResend] = useState(false);
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(true);

  const refresh = async () => {
    if (!storeId) return;
    setLoading(true);
    try {
      const [{ data: logRows }, custRows, visitorRows, sentRows] = await Promise.all([
        supabase.from("marketing_messages").select("*")
          .eq("store_id", storeId).order("created_at", { ascending: false }).limit(50),
        fetchAll((from, to) => supabase.from("customers").select("id, name, mobile, group_invite_sent_at")
          .eq("store_id", storeId).not("mobile", "is", null)
          .order("created_at", { ascending: false }).order("id").range(from, to)),
        fetchAll((from, to) => supabase.from("shop_visitors").select("id, name, phone, marketing_consent")
          .not("phone", "is", null)
          .order("created_at", { ascending: false }).order("id").range(from, to)),
        fetchAll((from, to) => supabase.from("marketing_messages").select("phone, created_at")
          .eq("store_id", storeId).eq("campaign", "group_invite").eq("status", "sent")
          .order("id").range(from, to)),
      ]);
      const rows = buildMarketingAudience(custRows, visitorRows, sentRows);
      const invitedN = rows.filter((r) => r.invitedAt).length;
      setStats({
        total: rows.length,
        invited: invitedN,
        pending: rows.filter((r) => r.canSend && !r.invitedAt).length,
      });
      setLogs((logRows as MsgLog[]) || []);
      setCustomers(rows);
    } catch (e: any) {
      toast({ title: "Could not load contacts", description: e?.message || "Please try again.", variant: "destructive" });
    }
    setSelected(new Set());
    setLoading(false);
  };

  useEffect(() => { refresh(); }, [storeId]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return customers.filter((c) => {
      if (source !== "all" && c.source !== source) return false;
      if (filter === "pending" && c.invitedAt) return false;
      if (filter === "invited" && !c.invitedAt) return false;
      if (!q) return true;
      return (
        (c.name || "").toLowerCase().includes(q) ||
        (c.mobile || "").toLowerCase().includes(q)
      );
    });
  }, [customers, search, filter, source]);

  const sendable = useMemo(() => filtered.filter((c) => c.canSend), [filtered]);
  const awaitingConsent = useMemo(() => customers.filter((c) => !c.canSend).length, [customers]);
  const allFilteredSelected = sendable.length > 0 && sendable.every((c) => selected.has(c.key));
  const toggleAllFiltered = () => {
    const next = new Set(selected);
    if (allFilteredSelected) {
      sendable.forEach((c) => next.delete(c.key));
    } else {
      sendable.forEach((c) => next.add(c.key));
    }
    setSelected(next);
  };
  const toggleOne = (c: AudienceRow) => {
    if (!c.canSend) return;
    const id = c.key;
    const next = new Set(selected);
    if (next.has(id)) next.delete(id); else next.add(id);
    setSelected(next);
  };

  const BATCH_SIZE = 50;

  const sendInBatches = async (customerIds: string[], skipInvited: boolean) => {
    if (customerIds.length === 0) {
      toast({ title: "Nothing to send", description: "No customers selected." });
      return;
    }
    setSending(true);
    let totalSent = 0, totalFailed = 0, totalProcessed = 0;
    const batches: string[][] = [];
    for (let i = 0; i < customerIds.length; i += BATCH_SIZE) {
      batches.push(customerIds.slice(i, i + BATCH_SIZE));
    }
    try {
      for (let i = 0; i < batches.length; i++) {
        const batch = batches[i];
        toast({
          title: `Sending batch ${i + 1} of ${batches.length}`,
          description: `${batch.length} customers in this batch...`,
        });
        const { data, error } = await supabase.functions.invoke("send-whatsapp-group-invite", {
          body: {
            mode: "selected",
            customerIds: batch.filter((k) => k.startsWith("c:")).map((k) => k.slice(2)),
            visitorIds: batch.filter((k) => k.startsWith("v:")).map((k) => k.slice(2)),
            skipInvited,
          },
        });
        if (error) throw error;
        if (data?.success === false) throw new Error(data.error || "Failed");
        totalSent += data.sent || 0;
        totalFailed += data.failed || 0;
        totalProcessed += data.total || 0;
      }
      toast({
        title: "Broadcast complete",
        description: `Sent: ${totalSent} • Failed: ${totalFailed} • Processed: ${totalProcessed} • Batches: ${batches.length}`,
      });
      await refresh();
    } catch (e: any) {
      toast({
        title: "Error during batched send",
        description: `${e.message}. Sent so far: ${totalSent}, Failed: ${totalFailed}`,
        variant: "destructive",
      });
      await refresh();
    } finally {
      setSending(false);
    }
  };

  const handleBulkSend = async () => {
    // Bulk = everyone who can be messaged and has not been invited yet
    const pendingIds = customers.filter((c) => c.canSend && !c.invitedAt).map((c) => c.key);
    await sendInBatches(pendingIds, true);
  };
  const handleSelectedSend = () =>
    sendInBatches(Array.from(selected), !resend);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="page-header">Marketing</h1>
          <p className="text-sm text-muted-foreground">Send WhatsApp group invites to customers</p>
        </div>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button disabled={sending || stats.pending === 0} size="lg">
              {sending ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Send className="h-4 w-4 mr-2" />}
              Send to all {stats.pending} pending
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Send WhatsApp group invite?</AlertDialogTitle>
              <AlertDialogDescription>
                A WhatsApp message inviting them to join your group will be sent to <b>{stats.pending}</b> customers
                who haven't received it yet. Contacts already invited will be skipped automatically.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleBulkSend}>Send now</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>

      <InstagramCampaign />

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2"><Users className="h-4 w-4" /> Contacts with mobile</CardTitle></CardHeader>
          <CardContent><div className="text-3xl font-bold">{stats.total}</div></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2 text-green-700"><CheckCircle2 className="h-4 w-4" /> Already invited</CardTitle></CardHeader>
          <CardContent><div className="text-3xl font-bold">{stats.invited}</div></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2 text-amber-700"><MessageCircle className="h-4 w-4" /> Pending invite</CardTitle></CardHeader>
          <CardContent><div className="text-3xl font-bold">{stats.pending}</div></CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle>Customers</CardTitle>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search name or mobile"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-8 w-56"
              />
            </div>
            <div className="flex rounded-md border" role="group" aria-label="Source">
              {(["all", "customer", "visitor"] as const).map((f) => (
                <Button
                  key={f}
                  size="sm"
                  variant={source === f ? "default" : "ghost"}
                  className="rounded-none first:rounded-l-md last:rounded-r-md"
                  onClick={() => setSource(f)}
                >
                  {f === "all" ? "All sources" : `${SOURCE_LABEL[f]}s`}
                </Button>
              ))}
            </div>
            <div className="flex rounded-md border">
              {(["all", "pending", "invited"] as const).map((f) => (
                <Button
                  key={f}
                  size="sm"
                  variant={filter === f ? "default" : "ghost"}
                  className="rounded-none capitalize first:rounded-l-md last:rounded-r-md"
                  onClick={() => setFilter(f)}
                >
                  {f}
                </Button>
              ))}
            </div>
            <label className="flex items-center gap-2 text-xs text-muted-foreground">
              <Checkbox checked={resend} onCheckedChange={(v) => setResend(!!v)} />
              Resend to already invited
            </label>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button disabled={sending || selected.size === 0} size="sm">
                  {sending ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Send className="h-4 w-4 mr-2" />}
                  Send to {selected.size} selected
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Send invite to selected customers?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Sending WhatsApp group invite to <b>{selected.size}</b> selected customer{selected.size === 1 ? "" : "s"}.
                    {resend
                      ? " Already-invited customers WILL be re-sent."
                      : " Already-invited customers will be skipped."}
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleSelectedSend}>Send now</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-sm text-muted-foreground">Loading...</div>
          ) : filtered.length === 0 ? (
            <div className="text-sm text-muted-foreground">No customers match.</div>
          ) : (
            <>
            <p className="text-xs text-muted-foreground mb-2">
              {filtered.length.toLocaleString("en-IN")} contact{filtered.length === 1 ? "" : "s"}
              {filtered.length > MAX_ROWS_SHOWN ? ` — showing the first ${MAX_ROWS_SHOWN}; search to find others. "Select all" covers the full list.` : ""}
              {awaitingConsent > 0 ? ` ${awaitingConsent.toLocaleString("en-IN")} shop visitors have not agreed to WhatsApp updates yet, so they are listed but cannot be selected.` : ""}
            </p>
            <div className="max-h-[480px] overflow-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-10">
                      <Checkbox checked={allFilteredSelected} onCheckedChange={toggleAllFiltered} />
                    </TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Mobile</TableHead>
                    <TableHead>Source</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Invited on</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.slice(0, MAX_ROWS_SHOWN).map((c) => (
                    <TableRow key={c.key} className={c.canSend ? "cursor-pointer" : "opacity-70"} onClick={() => toggleOne(c)}>
                      <TableCell onClick={(e) => e.stopPropagation()}>
                        <Checkbox checked={selected.has(c.key)} disabled={!c.canSend} onCheckedChange={() => toggleOne(c)} />
                      </TableCell>
                      <TableCell className="font-medium">{c.name || "—"}</TableCell>
                      <TableCell className="font-mono text-xs">{c.mobile}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{SOURCE_LABEL[c.source]}</Badge>
                      </TableCell>
                      <TableCell>
                        {c.invitedAt ? (
                          <Badge variant="default" className="bg-green-600 hover:bg-green-600">Invited</Badge>
                        ) : !c.canSend ? (
                          <Badge variant="outline">Not agreed yet</Badge>
                        ) : (
                          <Badge variant="secondary">Pending</Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        {c.invitedAt ? format(new Date(c.invitedAt), "dd MMM yyyy") : "—"}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            </>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Recent messages</CardTitle></CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-sm text-muted-foreground">Loading...</div>
          ) : logs.length === 0 ? (
            <div className="text-sm text-muted-foreground">No messages sent yet.</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>When</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Error</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {logs.map((l) => (
                  <TableRow key={l.id}>
                    <TableCell className="text-xs">{format(new Date(l.created_at), "dd MMM, HH:mm")}</TableCell>
                    <TableCell className="font-mono text-xs">{l.phone}</TableCell>
                    <TableCell>
                      <Badge variant={l.status === "sent" ? "default" : "destructive"} className="capitalize">
                        {l.status === "sent" ? <CheckCircle2 className="h-3 w-3 mr-1" /> : <AlertCircle className="h-3 w-3 mr-1" />}
                        {l.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground max-w-md truncate">{l.error || "—"}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
