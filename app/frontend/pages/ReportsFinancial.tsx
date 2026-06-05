import React from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import ExportActions from "../components/ExportActions";
import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { networkApiCallOnlyData } from "@rhino-project/core/lib";
import { categoryName, dateShort, money, userName } from "../lib/expenseTracker";

export default function ReportsFinancial() {
    const [period, setPeriod] = useState("month")
    const [scope, setScope] = useState("all")
    const [org, setOrg] = useState("hq")
    const { data, refetch, isPending } = useQuery<any>({ queryKey: ['reports-financial', period, scope, org], queryFn: () => networkApiCallOnlyData(`/api/reports/financial?scope=${scope === 'team' ? 'team' : ''}`) })
    const exportMutation = useMutation({ mutationFn: (format: 'csv' | 'pdf') => networkApiCallOnlyData('/api/report_exports', { method: 'post', data: { format, scope: scope === 'team' ? 'team' : undefined, report_type: 'financial' } } as any) })
    const rows = data?.expenses ?? []
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div><h1 className="text-2xl font-semibold tracking-tight">Financial Reports</h1><p className="text-muted-foreground">Filter, preview, and export expense data.</p></div>
      <ExportActions onExport={(format) => exportMutation.mutate(format)} isPending={exportMutation.isPending} />
      </section>
  <section className="grid gap-3 md:grid-cols-[1fr_1fr_1fr_auto]">
      <Select value={period} onValueChange={setPeriod}><SelectTrigger><SelectValue placeholder="Period" /></SelectTrigger><SelectContent className="bg-popover text-popover-foreground"><SelectItem value="month">This month</SelectItem><SelectItem value="quarter">This quarter</SelectItem><SelectItem value="year">This year</SelectItem></SelectContent></Select>
      <Select value={scope} onValueChange={setScope}><SelectTrigger><SelectValue placeholder="Scope" /></SelectTrigger><SelectContent className="bg-popover text-popover-foreground"><SelectItem value="all">All categories</SelectItem><SelectItem value="ops">Operations</SelectItem><SelectItem value="sales">Sales</SelectItem><SelectItem value="team">Team</SelectItem></SelectContent></Select>
      <Select value={org} onValueChange={setOrg}><SelectTrigger><SelectValue placeholder="Organization" /></SelectTrigger><SelectContent className="bg-popover text-popover-foreground"><SelectItem value="hq">HQ</SelectItem><SelectItem value="west">West Region</SelectItem></SelectContent></Select>
      <Button variant="outline" onClick={() => refetch()}>Apply Filters</Button>
      </section>
  <section>
      <Card>
      <CardHeader><CardTitle>{data?.formatted_title ?? 'Detailed expenses'}</CardTitle></CardHeader>
      <CardContent>
      <div className="mb-4 grid gap-2 text-sm text-muted-foreground md:grid-cols-3"><span>Total: {money(data?.summary?.total_spending)}</span><span>Count: {data?.summary?.expense_count ?? 0}</span><span>Average: {money(data?.summary?.average_expense)}</span></div>
      <Table>
      <TableHeader><TableRow><TableHead>Date</TableHead><TableHead>Category</TableHead><TableHead>Merchant</TableHead><TableHead>User</TableHead><TableHead className="text-right">Amount</TableHead></TableRow></TableHeader>
      <TableBody>{rows.map((row: any) => <TableRow key={row.id}><TableCell>{dateShort(row.date)}</TableCell><TableCell>{categoryName(row)}</TableCell><TableCell>{row.merchant || row.description}</TableCell><TableCell>{userName(row)}</TableCell><TableCell className="text-right">{money(row.amount)}</TableCell></TableRow>)}</TableBody>
      </Table>
      {isPending ? <p className="mt-3 text-sm text-muted-foreground">Loading report…</p> : null}
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}
