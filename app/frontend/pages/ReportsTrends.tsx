import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Switch } from "../components/ui/switch";
import ExpenseChartCard from "../components/ExpenseChartCard";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { networkApiCallOnlyData } from "@rhino-project/core/lib";
import { money } from "../lib/expenseTracker";

export default function ReportsTrends() {
    const [granularity, setGranularity] = useState("monthly")
    const [focus, setFocus] = useState("all")
    const [compare, setCompare] = useState(true)
    const [chart, setChart] = useState("line")
    const { data } = useQuery<any>({ queryKey: ['reports-trends', granularity, focus, compare, chart], queryFn: () => networkApiCallOnlyData(`/api/reports/financial?trend=true&granularity=${granularity}&focus=${focus}&compare=${compare}`) })
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section><h1 className="text-2xl font-semibold tracking-tight">Spending Trends</h1><p className="text-muted-foreground">Explore spending over time and compare category movement.</p></section>
  <section className="grid gap-4 md:grid-cols-4">
      <div className="space-y-2"><Label>Granularity</Label><Select value={granularity} onValueChange={setGranularity}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent className="bg-popover text-popover-foreground"><SelectItem value="weekly">Weekly</SelectItem><SelectItem value="monthly">Monthly</SelectItem><SelectItem value="quarterly">Quarterly</SelectItem></SelectContent></Select></div>
      <div className="space-y-2"><Label>Category Focus</Label><Select value={focus} onValueChange={setFocus}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent className="bg-popover text-popover-foreground"><SelectItem value="all">All categories</SelectItem><SelectItem value="travel">Travel</SelectItem><SelectItem value="software">Software</SelectItem></SelectContent></Select></div>
      <div className="space-y-2"><Label>Chart</Label><Select value={chart} onValueChange={setChart}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent className="bg-popover text-popover-foreground"><SelectItem value="line">Line</SelectItem><SelectItem value="bar">Bar</SelectItem></SelectContent></Select></div>
      <div className="flex items-center gap-2 pt-7"><Switch checked={compare} onCheckedChange={setCompare} /><Label>Compare to previous period</Label></div>
      </section>
  <section className="grid gap-6 lg:grid-cols-[2fr_1fr]">
      <ExpenseChartCard spendingTrends={data?.trend_buckets ?? []} categoryDistribution={data?.category_totals?.map((row: any) => ({ category_name: row.category, amount: row.amount })) ?? []} />
      <Card>
      <CardHeader><CardTitle>Highlights</CardTitle></CardHeader>
      <CardContent className="space-y-3 text-sm text-muted-foreground">
      {(data?.trend_buckets ?? []).map((row: any) => <p key={row.period}>{row.period}: {money(row.amount)}</p>)}
      <p>Current focus: {focus}. Granularity: {granularity}. Chart: {chart}.</p>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}
