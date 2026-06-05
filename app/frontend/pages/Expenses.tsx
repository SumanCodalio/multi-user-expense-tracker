import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Progress } from "../components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Link } from "react-router-dom";
import { useModelIndex } from "@rhino-project/core/hooks";
import { categoryName, dateShort, money } from "../lib/expenseTracker";

export default function Expenses() {
    const { resources: expenseResources, isPending: expensesPending } = useModelIndex('expense', { limit: 5, order: 'date desc' } as any)
    const { resources: budgetResources } = useModelIndex('budget', { limit: 3 } as any)
    const expenses = expenseResources?.results ?? []
    const budgets = budgetResources?.results ?? []
    const total = expenses.reduce((sum: number, expense: any) => sum + Number(expense.amount ?? 0), 0)
    const metrics = [
      { label: "Expenses this month", value: money(total), helper: `${expenseResources?.total ?? expenses.length} logged expenses` },
      { label: "Open budgets", value: String(budgetResources?.total ?? budgets.length), helper: "Track category spend" },
      { label: "Average expense", value: money(expenses.length ? total / expenses.length : 0), helper: "Across current list" },
    ]
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div><h1 className="text-2xl font-semibold tracking-tight">Expenses</h1><p className="text-muted-foreground">Log, categorize, and review every team expense.</p></div>
      <div className="flex flex-wrap gap-2">
      <Button asChild><Link to="/expenses/add">Add Expense</Link></Button>
      <Button asChild variant="outline"><Link to="/expenses/all">All Expenses</Link></Button>
      <Button asChild variant="secondary"><Link to="/expenses/categories">Manage Categories</Link></Button>
      </div>
      </section>
  <section className="grid gap-4 md:grid-cols-3">
      {metrics.map((metric) => (<Card key={metric.label}><CardHeader><CardTitle className="text-sm text-muted-foreground">{metric.label}</CardTitle></CardHeader><CardContent><p className="text-2xl font-semibold">{expensesPending ? "Loading…" : metric.value}</p><p className="text-sm text-muted-foreground">{metric.helper}</p></CardContent></Card>))}
      </section>
  <section className="grid gap-6 lg:grid-cols-[2fr_1fr]">
      <Card>
      <CardHeader><CardTitle>Recent expenses</CardTitle></CardHeader>
      <CardContent>
      <Table>
      <TableHeader><TableRow><TableHead>Date</TableHead><TableHead>Merchant</TableHead><TableHead>Category</TableHead><TableHead className="text-right">Amount</TableHead></TableRow></TableHeader>
      <TableBody>
      {expenses.map((row: any) => (
      <TableRow key={row.id}><TableCell>{dateShort(row.date)}</TableCell><TableCell>{row.merchant || row.description}</TableCell><TableCell>{categoryName(row)}</TableCell><TableCell className="text-right">{money(row.amount)}</TableCell></TableRow>
      ))}
      </TableBody>
      </Table>
      </CardContent>
      </Card>
      <Card>
      <CardHeader><CardTitle>Budget status</CardTitle></CardHeader>
      <CardContent className="space-y-4">
      {budgets.map((budget: any) => {
        const used = Number(budget.percent_used ?? (Number(budget.current_spend ?? 0) / Math.max(Number(budget.amount ?? 1), 1)) * 100)
        return <div key={budget.id} className="space-y-2"><div className="flex items-center justify-between"><span className="font-medium">{budget.category?.name ?? budget.category_name ?? 'Budget'}</span><Badge variant="secondary">{Math.round(used)}%</Badge></div><Progress value={Math.min(100, used)} /></div>
      })}
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}
