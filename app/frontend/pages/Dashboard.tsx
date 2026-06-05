import React from "react";
import { Alert, AlertDescription, AlertTitle } from "../components/ui/alert";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import ExpenseChartCard from "../components/ExpenseChartCard";

import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { networkApiCallOnlyData } from "@rhino-project/core/lib";
import { categoryName, dateShort, money } from "../lib/expenseTracker";

export default function Dashboard() {
    const [period, setPeriod] = useState("this-month")
    const [view, setView] = useState("category")
    const range = period === "this-month" ? "this_month" : "custom"
    const { data, isPending, error } = useQuery<any>({
      queryKey: ["dashboard-summary", range, period],
      queryFn: () => networkApiCallOnlyData(`/api/dashboard/summary?range=${range}`),
    })
    const categoryDistribution = data?.category_distribution ?? []
    const budgetRows = data?.budget_vs_actual ?? []
    const recentExpenses = data?.recent_expenses ?? []
    const topCategory = categoryDistribution[0]?.category_name ?? categoryDistribution[0]?.category ?? "No category yet"
    const remaining = budgetRows.reduce((sum: number, budget: any) => sum + Number(budget.remaining_amount ?? 0), 0)
    const metrics = [
      { label: "Monthly Spend", value: money(data?.kpis?.total_spending), change: data?.date_range?.range ?? period },
      { label: "Budget Remaining", value: money(remaining), change: budgetRows.length ? "On track" : "No budgets" },
      { label: "Top Category", value: topCategory, change: `${categoryDistribution[0]?.percentage ?? 0}% share` },
      { label: "Team Activity", value: `${data?.kpis?.expense_count ?? recentExpenses.length} entries`, change: "Current range" },
    ]
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section className="w-full space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">Overview</h1>
      {error ? <Alert><AlertTitle>Dashboard unavailable</AlertTitle><AlertDescription>Refresh the page or try a different period.</AlertDescription></Alert> : null}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => (
      <Card key={metric.label} className="shadow-sm">
      <CardHeader className="pb-2">
      <CardTitle className="text-sm font-medium text-muted-foreground">{metric.label}</CardTitle>
      </CardHeader>
      <CardContent className="flex items-end justify-between gap-2">
      <p className="text-2xl font-semibold">{isPending ? "Loading…" : metric.value}</p>
      <Badge variant="secondary">{metric.change}</Badge>
      </CardContent>
      </Card>
      ))}
      </div>
      </section>
  <section className="w-full space-y-4">
      <h2 className="text-2xl font-semibold tracking-tight">Spending Insights</h2>
      <div className="grid gap-6 lg:grid-cols-2">
      <ExpenseChartCard categoryDistribution={categoryDistribution} spendingTrends={data?.spending_trends ?? []} />
      <Card className="shadow-sm">
      <CardHeader className="space-y-3">
      <CardTitle>Budget vs Actual</CardTitle>
      <Select value={period} onValueChange={setPeriod}>
      <SelectTrigger className="w-[180px]">
      <SelectValue placeholder="Select period" />
      </SelectTrigger>
      <SelectContent className="bg-popover text-popover-foreground">
      <SelectItem value="this-month">This Month</SelectItem>
      <SelectItem value="last-month">Last Month</SelectItem>
      <SelectItem value="quarter">This Quarter</SelectItem>
      </SelectContent>
      </Select>
      </CardHeader>
      <CardContent>
      <Tabs value={view} onValueChange={setView}>
      <TabsList>
      <TabsTrigger value="category">By Category</TabsTrigger>
      <TabsTrigger value="team">By Team</TabsTrigger>
      </TabsList>
      <TabsContent value="category" className="pt-4">
      <div className="h-56 rounded-lg bg-muted p-4 text-sm text-muted-foreground">{budgetRows.length ? budgetRows.map((budget: any) => <div key={budget.id ?? budget.category}>{budget.category_name ?? budget.category?.name ?? budget.category}: {money(budget.current_spend)} of {money(budget.amount ?? budget.budget_amount)}</div>) : `No budget comparison data (${period})`}</div>
      </TabsContent>
      <TabsContent value="team" className="pt-4">
      <div className="h-56 rounded-lg bg-muted p-4 text-sm text-muted-foreground">{recentExpenses.length ? recentExpenses.map((expense: any) => <div key={expense.id}>{expense.user?.name ?? expense.user?.email ?? "Team"}: {money(expense.amount)}</div>) : `No team comparison data (${period})`}</div>
      </TabsContent>
      </Tabs>
      </CardContent>
      </Card>
      </div>
      </section>
  <section className="w-full space-y-6">
      <h2 className="text-2xl font-semibold tracking-tight">Alerts & Recent Activity</h2>
      <div className="grid gap-6 xl:grid-cols-[1fr_2fr]">
      <Card className="shadow-sm">
      <CardHeader>
      <CardTitle>Alerts</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
      {(data?.alerts ?? []).length ? (data?.alerts ?? []).map((alert: any) => (
      <Alert key={alert.id ?? alert.message}>
      <AlertTitle>{alert.status ?? "Budget alert"}</AlertTitle>
      <AlertDescription>{alert.message}</AlertDescription>
      </Alert>
      )) : <Alert><AlertTitle>No alerts</AlertTitle><AlertDescription>Your budgets are clear for this period.</AlertDescription></Alert>}
      </CardContent>
      </Card>
      <Card className="shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between">
      <CardTitle>Recent Expenses</CardTitle>
      <div className="flex gap-2">
      <Button asChild variant="outline" size="sm">
      <Link to="/expenses/all">View All</Link>
      </Button>
      <Button asChild size="sm">
      <Link to="/expenses/add">Add Expense</Link>
      </Button>
      </div>
      </CardHeader>
      <CardContent>
      <div className="overflow-x-auto">
      <Table>
      <TableHeader>
      <TableRow>
      <TableHead>Date</TableHead>
      <TableHead>Merchant</TableHead>
      <TableHead>Category</TableHead>
      <TableHead className="text-right">Amount</TableHead>
      </TableRow>
      </TableHeader>
      <TableBody>
      {recentExpenses.map((row: any) => (
      <TableRow key={row.id}>
      <TableCell>{dateShort(row.date)}</TableCell>
      <TableCell>{row.merchant || row.description}</TableCell>
      <TableCell>{categoryName(row)}</TableCell>
      <TableCell className="text-right">{money(row.amount)}</TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </div>
      </CardContent>
      </Card>
      </div>
      </section>
      </div>
    </div>
  );
}
