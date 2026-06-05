import React from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../components/ui/dropdown-menu";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";

import { ChevronLeft, ChevronRight, MoreHorizontal, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBaseOwnerId, useModelCreate, useModelDelete, useModelIndex, useUser } from "@rhino-project/core/hooks";
import { categoryName, dateShort, money } from "../lib/expenseTracker";

export default function ExpensesAll() {
    const navigate = useNavigate()
    const baseOwnerId = useBaseOwnerId()
    const user = useUser()
    const [search, setSearch] = useState("")
    const [category, setCategory] = useState("all")
    const [amountRange, setAmountRange] = useState("all")
    const resetFilters = () => {
      setSearch("")
      setCategory("all")
      setAmountRange("all")
    }
    const _debugFilter = useMemo(() => ({ search, category, amountRange }), [search, category, amountRange])
    const { resources } = useModelIndex('expense', { search, limit: 100 } as any)
    const { mutate: destroyExpense } = useModelDelete('expense')
    const { mutate: createExpense } = useModelCreate('expense')
    const rows = (resources?.results ?? []).filter((row: any) => {
      const categoryMatches = category === 'all' || categoryName(row).toLowerCase() === category
      const amount = Number(row.amount ?? 0)
      const amountMatches = amountRange === 'all' || (amountRange === '0-100' && amount <= 100) || (amountRange === '100-500' && amount > 100 && amount <= 500) || (amountRange === '500+' && amount > 500)
      return categoryMatches && amountMatches
    })
    const [page, setPage] = useState(1)
    const perPage = 4
    const totalPages = Math.max(1, Math.ceil(rows.length / perPage))
    const pagedRows = useMemo(() => {
      const start = (page - 1) * perPage
      return rows.slice(start, start + perPage)
    }, [rows, page])
    const duplicateExpense = (row: any) => createExpense({
      amount: Number(row.amount ?? 0),
      date: row.date,
      description: `${row.description ?? row.merchant ?? 'Expense'} copy`,
      merchant: row.merchant,
      notes: row.notes,
      category_id: row.category?.id ?? row.category_id,
      user_id: user?.id ?? row.user?.id,
      organization_id: baseOwnerId ?? row.organization?.id,
    })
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
      {pagedRows.map((row: any) => (
      <TableRow key={row.id}>
      <TableCell>{dateShort(row.date)}</TableCell><TableCell>{row.merchant || row.description}</TableCell><TableCell>{categoryName(row)}</TableCell><TableCell>{row.user?.name ?? row.user?.email ?? 'Current user'}</TableCell><TableCell className="text-right">{money(row.amount)}</TableCell>
      <TableCell>
      <DropdownMenu>
      <DropdownMenuTrigger asChild>
      <Button size="icon" variant="ghost"><MoreHorizontal className="h-4 w-4" /></Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="bg-popover text-popover-foreground">
      <DropdownMenuItem onClick={() => navigate(`/expenses/${row.id}/edit`)}>Edit</DropdownMenuItem>
      <DropdownMenuItem onClick={() => duplicateExpense(row)}>Duplicate</DropdownMenuItem>
      <DropdownMenuItem onClick={() => destroyExpense({ id: row.id })}>Delete</DropdownMenuItem>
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