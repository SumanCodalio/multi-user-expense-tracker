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

export default function Dashboard() {
    const [period, setPeriod] = useState("this-month")
    const [view, setView] = useState("category")
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section className="w-full space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">Overview</h1>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {[
      { label: "Monthly Spend", value: "$18,420", change: "+8.2%" },
      { label: "Budget Remaining", value: "$6,580", change: "On track" },
      { label: "Top Category", value: "Operations", change: "34% share" },
      { label: "Team Activity", value: "27 entries", change: "Today" },
      ].map((metric) => (
      <Card key={metric.label} className="shadow-sm">
      <CardHeader className="pb-2">
      <CardTitle className="text-sm font-medium text-muted-foreground">{metric.label}</CardTitle>
      </CardHeader>
      <CardContent className="flex items-end justify-between gap-2">
      <p className="text-2xl font-semibold">{metric.value}</p>
      <Badge variant="secondary">{metric.change}</Badge>
      </CardContent>
      </Card>
      ))}
      </div>
      </section>
  <section className="w-full space-y-4">
      <h2 className="text-2xl font-semibold tracking-tight">Spending Insights</h2>
      <div className="grid gap-6 lg:grid-cols-2">
      <ExpenseChartCard />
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
      <div className="h-56 rounded-lg bg-muted p-4 text-sm text-muted-foreground">Category comparison chart placeholder ({period})</div>
      </TabsContent>
      <TabsContent value="team" className="pt-4">
      <div className="h-56 rounded-lg bg-muted p-4 text-sm text-muted-foreground">Team comparison chart placeholder ({period})</div>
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
      <Alert>
      <AlertTitle>Budget threshold reached</AlertTitle>
      <AlertDescription>Marketing category has reached 87% of its monthly budget.</AlertDescription>
      </Alert>
      <Alert>
      <AlertTitle>Pending approvals</AlertTitle>
      <AlertDescription>3 expenses are waiting for admin review.</AlertDescription>
      </Alert>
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
      {[
      ["May 29", "CloudHost", "Infrastructure", "$420.00"],
      ["May 28", "Metro Market", "Office", "$86.10"],
      ["May 27", "Orbit Airlines", "Travel", "$1,245.00"],
      ].map((row) => (
      <TableRow key={row[0] + row[1]}>
      <TableCell>{row[0]}</TableCell>
      <TableCell>{row[1]}</TableCell>
      <TableCell>{row[2]}</TableCell>
      <TableCell className="text-right">{row[3]}</TableCell>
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