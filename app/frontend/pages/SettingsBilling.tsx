import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { useQuery } from "@tanstack/react-query";
import { networkApiCallOnlyData } from "@rhino-project/core/lib";
import { money, statusLabel } from "../lib/expenseTracker";

export default function SettingsBilling() {
    const { data: subscriptionResources } = useQuery<any>({ queryKey: ['subscriptions'], queryFn: () => networkApiCallOnlyData('/api/subscriptions') })
    const { data: invoiceResources } = useQuery<any>({ queryKey: ['billing_invoices'], queryFn: () => networkApiCallOnlyData('/api/billing_invoices') })
    const subscription = subscriptionResources?.results?.[0]
    const invoices = invoiceResources?.results ?? []
    const openPortal = () => { window.location.href = '/settings/billing' }
    const downloadInvoice = (invoice: any) => { if (invoice.download_url) window.location.href = invoice.download_url }
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section><h1 className="text-2xl font-semibold tracking-tight">Billing</h1><p className="text-muted-foreground">Manage subscription, invoices, and limits.</p></section>
  <section className="grid gap-6 lg:grid-cols-[1fr_2fr]">
      <Card>
      <CardHeader><CardTitle>Current plan</CardTitle></CardHeader>
      <CardContent className="space-y-4">
      <div><p className="text-3xl font-semibold">{subscription?.plan_name ?? 'Starter'}</p><Badge variant="secondary">{statusLabel(subscription?.status ?? 'active')}</Badge></div>
      <p className="text-muted-foreground">{subscription?.formatted_price ?? money((subscription?.price_cents ?? 0) / 100)} / month · {subscription?.active_users_limit ?? '—'} active users · {subscription?.monthly_records_limit ?? '—'} monthly records</p>
      <Button onClick={openPortal}>Upgrade Plan</Button>
      <Button variant="outline" onClick={openPortal}>Manage Payment Method</Button>
      </CardContent>
      </Card>
      <Card>
      <CardHeader><CardTitle>Invoices</CardTitle></CardHeader>
      <CardContent>
      <Table>
      <TableHeader><TableRow><TableHead>Invoice</TableHead><TableHead>Date</TableHead><TableHead className="text-right">Amount</TableHead><TableHead className="text-right">Download</TableHead></TableRow></TableHeader>
      <TableBody>{invoices.map((invoice: any) => <TableRow key={invoice.id}><TableCell>{invoice.invoice_number ?? invoice.id}</TableCell><TableCell>{invoice.invoice_date}</TableCell><TableCell className="text-right">{invoice.formatted_amount ?? money((invoice.amount_cents ?? 0) / 100)}</TableCell><TableCell className="text-right"><Button variant="ghost" size="sm" onClick={() => downloadInvoice(invoice)}>Download</Button></TableCell></TableRow>)}</TableBody>
      </Table>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}
