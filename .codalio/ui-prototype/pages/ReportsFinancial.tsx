import React from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import ExportActions from "../components/ExportActions";

import { useState } from "react";

export default function ReportsFinancial() {
    const [period, setPeriod] = useState("month")
    const [scope, setScope] = useState("all")
    const [org, setOrg] = useState("hq")
    const rows = [
      { id: "1", date: "2026-05-29", category: "Software", merchant: "CloudHost", user: "Alex", amount: "$420.00" },
      { id: "2", date: "2026-05-27", category: "Travel", merchant: "Orbit Airlines", user: "Jordan", amount: "$1,245.00" },
      { id: "3", date: "2026-05-22", category: "Office", merchant: "Metro Market", user: "Sam", amount: "$86.10" },
    ]
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section className="w-full space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">Financial Statements</h1>
      <Card>
      <CardContent className="grid gap-3 p-4 md:grid-cols-4">
      <Select value={period} onValueChange={setPeriod}><SelectTrigger><SelectValue placeholder="Period" /></SelectTrigger><SelectContent className="bg-popover text-popover-foreground"><SelectItem value="month">This month</SelectItem><SelectItem value="quarter">This quarter</SelectItem><SelectItem value="year">This year</SelectItem></SelectContent></Select>
      <Select value={scope} onValueChange={setScope}><SelectTrigger><SelectValue placeholder="Scope" /></SelectTrigger><SelectContent className="bg-popover text-popover-foreground"><SelectItem value="all">All categories</SelectItem><SelectItem value="ops">Operations</SelectItem><SelectItem value="sales">Sales</SelectItem></SelectContent></Select>
      <Select value={org} onValueChange={setOrg}><SelectTrigger><SelectValue placeholder="Organization" /></SelectTrigger><SelectContent className="bg-popover text-popover-foreground"><SelectItem value="hq">HQ</SelectItem><SelectItem value="west">West Region</SelectItem></SelectContent></Select>
      <Button variant="outline" onClick={() => window.alert(`Applied ${period}/${scope}/${org}`)}>Apply Filters</Button>
      </CardContent>
      </Card>
      <Card>
      <CardContent className="p-0">
      <div className="overflow-x-auto">
      <Table>
      <TableHeader><TableRow><TableHead>Date</TableHead><TableHead>Category</TableHead><TableHead>Merchant</TableHead><TableHead>User</TableHead><TableHead className="text-right">Amount</TableHead></TableRow></TableHeader>
      <TableBody>{rows.map((row) => <TableRow key={row.id}><TableCell>{row.date}</TableCell><TableCell>{row.category}</TableCell><TableCell>{row.merchant}</TableCell><TableCell>{row.user}</TableCell><TableCell className="text-right">{row.amount}</TableCell></TableRow>)}</TableBody>
      </Table>
      </div>
      </CardContent>
      </Card>
      </section>
  <section className="w-full max-w-md">
      <Card>
      <CardHeader><CardTitle>Export Report</CardTitle></CardHeader>
      <CardContent className="flex items-center justify-between gap-3">
      <p className="text-sm text-muted-foreground">Download current results in your preferred format.</p>
      <ExportActions />
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}