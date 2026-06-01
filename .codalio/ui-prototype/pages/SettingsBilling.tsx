import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Progress } from "../components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";

import { useState } from "react";

export default function SettingsBilling() {
    const [invoices] = useState([
      { id: "INV-3021", date: "2026-05-01", amount: "$249.00" },
      { id: "INV-2982", date: "2026-04-01", amount: "$249.00" },
      { id: "INV-2910", date: "2026-03-01", amount: "$249.00" },
    ])
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section className="w-full space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">Subscription & Billing</h1>
      <Card>
      <CardHeader className="flex flex-row items-center justify-between">
      <CardTitle>Current Plan</CardTitle>
      <Badge>Pro Team</Badge>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-3">
      <Button onClick={() => window.alert("Upgrade flow")}>Upgrade Plan</Button>
      <Button variant="outline" onClick={() => window.alert("Payment method flow")}>Manage Payment Method</Button>
      </CardContent>
      </Card>
      <Card>
      <CardHeader><CardTitle>Billing History</CardTitle></CardHeader>
      <CardContent>
      <div className="overflow-x-auto">
      <Table>
      <TableHeader><TableRow><TableHead>Invoice</TableHead><TableHead>Date</TableHead><TableHead className="text-right">Amount</TableHead><TableHead className="text-right">Action</TableHead></TableRow></TableHeader>
      <TableBody>{invoices.map((invoice) => <TableRow key={invoice.id}><TableCell>{invoice.id}</TableCell><TableCell>{invoice.date}</TableCell><TableCell className="text-right">{invoice.amount}</TableCell><TableCell className="text-right"><Button variant="ghost" size="sm" onClick={() => window.alert(`Downloading ${invoice.id}`)}>Download</Button></TableCell></TableRow>)}</TableBody>
      </Table>
      </div>
      </CardContent>
      </Card>
      </section>
  <section className="w-full max-w-xl">
      <Card>
      <CardHeader><CardTitle>Team Usage</CardTitle></CardHeader>
      <CardContent className="space-y-3">
      <p className="text-sm text-muted-foreground">Track active users and monthly record volume against plan limits.</p>
      <div className="space-y-2">
      <div className="flex items-center justify-between text-sm"><span>Users</span><span>18 / 25</span></div>
      <Progress value={72} />
      </div>
      <div className="space-y-2">
      <div className="flex items-center justify-between text-sm"><span>Monthly records</span><span>7,800 / 10,000</span></div>
      <Progress value={78} />
      </div>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}