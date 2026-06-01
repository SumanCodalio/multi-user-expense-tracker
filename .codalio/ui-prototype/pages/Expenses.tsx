import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Progress } from "../components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";

import { Link } from "react-router-dom";

export default function Expenses() {
  return (
    <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section className="w-full space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">Expense Management</h1>
      <div className="grid gap-4 md:grid-cols-3">
      <Card><CardContent className="space-y-2 p-5"><p className="text-sm text-muted-foreground">Total This Month</p><p className="text-2xl font-semibold">$18,420</p></CardContent></Card>
      <Card><CardContent className="space-y-3 p-5"><div className="flex items-center justify-between"><p className="text-sm text-muted-foreground">Budget Used</p><Badge>74%</Badge></div><Progress value={74} /></CardContent></Card>
      <Card><CardContent className="space-y-2 p-5"><p className="text-sm text-muted-foreground">Pending Review</p><p className="text-2xl font-semibold">6</p></CardContent></Card>
      </div>
      <Card>
      <CardContent className="flex flex-wrap gap-3 p-5">
      <Button asChild><Link to="/expenses/add">Add Expense</Link></Button>
      <Button asChild variant="outline"><Link to="/expenses/all">All Expenses</Link></Button>
      <Button asChild variant="secondary"><Link to="/expenses/categories">Manage Categories</Link></Button>
      </CardContent>
      </Card>
      </section>
  <section className="w-full">
      <Card className="shadow-sm">
      <CardHeader>
      <CardTitle>Recent Expenses</CardTitle>
      </CardHeader>
      <CardContent>
      <div className="overflow-x-auto">
      <Table>
      <TableHeader>
      <TableRow>
      <TableHead>Date</TableHead><TableHead>User</TableHead><TableHead>Category</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Amount</TableHead>
      </TableRow>
      </TableHeader>
      <TableBody>
      {[
      ["May 29", "Alex", "Travel", "Approved", "$745.00"],
      ["May 29", "Sam", "Meals", "Pending", "$58.20"],
      ["May 28", "Jordan", "Software", "Approved", "$199.00"],
      ].map((row) => (
      <TableRow key={row[0] + row[1]}>
      <TableCell>{row[0]}</TableCell><TableCell>{row[1]}</TableCell><TableCell>{row[2]}</TableCell><TableCell><Badge variant={row[3] === "Pending" ? "secondary" : "default"}>{row[3]}</Badge></TableCell><TableCell className="text-right">{row[4]}</TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </div>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}