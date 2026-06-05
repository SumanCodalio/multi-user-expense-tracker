import React from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import ExpenseChartCard from "../components/ExpenseChartCard";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { networkApiCallOnlyData } from "@rhino-project/core/lib";
import { money } from "../lib/expenseTracker";

export default function Reports() {
    const [view, setView] = useState("category")
    const { data, isPending } = useQuery<any>({ queryKey: ['reports-financial-overview'], queryFn: () => networkApiCallOnlyData('/api/reports/financial') })
    const cards = [
      { title: "Total spending", text: money(data?.summary?.total_spending) },
      { title: "Expense count", text: `${data?.summary?.expense_count ?? 0} expenses` },
      { title: "Average expense", text: money(data?.summary?.average_expense) },
    ]
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div><h1 className="text-2xl font-semibold tracking-tight">Reports</h1><p className="text-muted-foreground">Generate expense reports and analyze spending patterns.</p></div>
      <div className="flex gap-2">
      <Button asChild><Link to="/reports/financial">Financial Report</Link></Button>
      <Button asChild variant="outline"><Link to="/reports/trends">Trends Report</Link></Button>
      </div>
      </section>
  <section className="grid gap-4 md:grid-cols-3">
      {cards.map((card) => (<Card key={card.title}><CardHeader><CardTitle>{card.title}</CardTitle></CardHeader><CardContent><p className="text-muted-foreground">{isPending ? "Loading…" : card.text}</p></CardContent></Card>))}
      </section>
  <section className="grid gap-6 lg:grid-cols-[1fr_1fr]">
      <ExpenseChartCard categoryDistribution={data?.category_totals?.map((row: any) => ({ category_name: row.category, amount: row.amount })) ?? []} spendingTrends={data?.trend_buckets ?? []} />
      <Card>
      <CardHeader><CardTitle>Report preview</CardTitle></CardHeader>
      <CardContent>
      <Tabs value={view} onValueChange={setView}>
      <TabsList><TabsTrigger value="category">Category</TabsTrigger><TabsTrigger value="timeline">Timeline</TabsTrigger></TabsList>
      <TabsContent value="category" className="pt-4"><div className="rounded-lg bg-muted p-4 text-sm text-muted-foreground">{(data?.category_totals ?? []).map((row: any) => <div key={row.category}>{row.category}: {money(row.amount)}</div>)}</div></TabsContent>
      <TabsContent value="timeline" className="pt-4"><div className="rounded-lg bg-muted p-4 text-sm text-muted-foreground">{(data?.trend_buckets ?? []).map((row: any) => <div key={row.period}>{row.period}: {money(row.amount)}</div>)}</div></TabsContent>
      </Tabs>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}
