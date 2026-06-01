import React from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../components/ui/dropdown-menu";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";

import { ChevronLeft, ChevronRight, MoreHorizontal, Search } from "lucide-react";
import { useMemo, useState } from "react";

export default function ExpensesAll() {
    const [search, setSearch] = useState("")
    const [category, setCategory] = useState("all")
    const [amountRange, setAmountRange] = useState("all")
    const resetFilters = () => {
      setSearch("")
      setCategory("all")
      setAmountRange("all")
    }
    const _debugFilter = useMemo(() => ({ search, category, amountRange }), [search, category, amountRange])
    const rows = [
      { id: "1", date: "2026-05-29", merchant: "CloudHost", category: "Software", user: "Alex", amount: "$420.00" },
      { id: "2", date: "2026-05-28", merchant: "Metro Market", category: "Office", user: "Sam", amount: "$86.10" },
      { id: "3", date: "2026-05-27", merchant: "Orbit Airlines", category: "Travel", user: "Jordan", amount: "$1,245.00" },
      { id: "4", date: "2026-05-26", merchant: "CommsPro", category: "Software", user: "Mia", amount: "$129.00" },
      { id: "5", date: "2026-05-24", merchant: "Union Bistro", category: "Meals", user: "Alex", amount: "$74.50" },
      { id: "6", date: "2026-05-22", merchant: "City Taxi", category: "Travel", user: "Sam", amount: "$58.00" },
    ]
    const [page, setPage] = useState(1)
    const perPage = 4
    const totalPages = Math.ceil(rows.length / perPage)
    const pagedRows = useMemo(() => {
      const start = (page - 1) * perPage
      return rows.slice(start, start + perPage)
    }, [page])
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section className="w-full">
      <Card>
      <CardContent className="grid gap-3 p-4 md:grid-cols-[1fr_180px_180px_auto]">
      <div className="relative">
      <Search className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
      <Input value={search} onChange={(event) => setSearch(event.target.value)} className="pl-8" placeholder="Search merchant or note" />
      </div>
      <Select value={category} onValueChange={setCategory}>
      <SelectTrigger><SelectValue placeholder="Category" /></SelectTrigger>
      <SelectContent className="bg-popover text-popover-foreground">
      <SelectItem value="all">All categories</SelectItem>
      <SelectItem value="travel">Travel</SelectItem>
      <SelectItem value="software">Software</SelectItem>
      <SelectItem value="office">Office</SelectItem>
      </SelectContent>
      </Select>
      <Select value={amountRange} onValueChange={setAmountRange}>
      <SelectTrigger><SelectValue placeholder="Amount" /></SelectTrigger>
      <SelectContent className="bg-popover text-popover-foreground">
      <SelectItem value="all">All amounts</SelectItem>
      <SelectItem value="0-100">$0 - $100</SelectItem>
      <SelectItem value="100-500">$100 - $500</SelectItem>
      <SelectItem value="500+">$500+</SelectItem>
      </SelectContent>
      </Select>
      <Button variant="outline" onClick={resetFilters}>Reset</Button>
      </CardContent>
      </Card>
      </section>
  <section className="w-full">
      <Card>
      <CardHeader>
      <CardTitle>All Expenses</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
      <div className="overflow-x-auto">
      <Table>
      <TableHeader><TableRow><TableHead>Date</TableHead><TableHead>Merchant</TableHead><TableHead>Category</TableHead><TableHead>User</TableHead><TableHead className="text-right">Amount</TableHead><TableHead className="w-[70px]" /></TableRow></TableHeader>
      <TableBody>
      {pagedRows.map((row) => (
      <TableRow key={row.id}>
      <TableCell>{row.date}</TableCell><TableCell>{row.merchant}</TableCell><TableCell>{row.category}</TableCell><TableCell>{row.user}</TableCell><TableCell className="text-right">{row.amount}</TableCell>
      <TableCell>
      <DropdownMenu>
      <DropdownMenuTrigger asChild>
      <Button size="icon" variant="ghost"><MoreHorizontal className="h-4 w-4" /></Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="bg-popover text-popover-foreground">
      <DropdownMenuItem onClick={() => window.alert(`Edit ${row.merchant}`)}>Edit</DropdownMenuItem>
      <DropdownMenuItem onClick={() => window.alert(`Duplicate ${row.merchant}`)}>Duplicate</DropdownMenuItem>
      <DropdownMenuItem onClick={() => window.alert(`Delete ${row.merchant}`)}>Delete</DropdownMenuItem>
      </DropdownMenuContent>
      </DropdownMenu>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </div>
      <div className="flex items-center justify-end gap-2">
      <Button variant="outline" size="sm" onClick={() => setPage((value) => Math.max(1, value - 1))}><ChevronLeft className="h-4 w-4" />Prev</Button>
      <span className="text-sm text-muted-foreground">Page {page} of {totalPages}</span>
      <Button variant="outline" size="sm" onClick={() => setPage((value) => Math.min(totalPages, value + 1))}>Next<ChevronRight className="h-4 w-4" /></Button>
      </div>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}