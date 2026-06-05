import React from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../components/ui/dialog";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { useState } from "react";
import { useBaseOwnerId, useModelCreate, useModelDelete, useModelIndex, useModelUpdate } from "@rhino-project/core/hooks";
import { money } from "../lib/expenseTracker";

export default function ExpensesCategories() {
    const baseOwnerId = useBaseOwnerId()
    const [open, setOpen] = useState(false)
    const [newCategory, setNewCategory] = useState("")
    const { resources: categoryResources } = useModelIndex('category')
    const { resources: budgetResources } = useModelIndex('budget')
    const { mutate: createCategory } = useModelCreate('category', { onSuccess: () => { setNewCategory(""); setOpen(false) } })
    const { mutate: updateCategory } = useModelUpdate('category')
    const { mutate: archiveCategoryMutation } = useModelDelete('category')
    const { mutate: createBudget } = useModelCreate('budget')
    const { mutate: updateBudget } = useModelUpdate('budget')
    const categories = categoryResources?.results ?? []
    const budgets = budgetResources?.results ?? []
    const addCategory = () => {
      if (!newCategory.trim()) return
      createCategory({ name: newCategory.trim(), organization_id: baseOwnerId, is_default: false })
    }
    const archiveCategory = (id: number) => {
      archiveCategoryMutation({ id })
    }
    const [selectedCategory, setSelectedCategory] = useState("")
    const [budget, setBudget] = useState("6000")
    const saveBudget = () => {
      const existing = budgets.find((item: any) => String(item.category?.id ?? item.category_id) === selectedCategory)
      const payload = { amount: Number(budget), period: 'monthly', alert_threshold: 80, category_id: Number(selectedCategory), organization_id: baseOwnerId }
      if (existing?.id) updateBudget({ id: existing.id, ...payload })
      else createBudget(payload)
    }
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section className="flex items-center justify-between gap-3">
      <div><h1 className="text-2xl font-semibold tracking-tight">Categories</h1><p className="text-muted-foreground">Create custom categories and assign monthly budgets.</p></div>
      <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild><Button>Add Category</Button></DialogTrigger>
      <DialogContent className="bg-background">
      <DialogHeader><DialogTitle>New category</DialogTitle></DialogHeader>
      <div className="space-y-2"><Label>Name</Label><Input value={newCategory} onChange={(event) => setNewCategory(event.target.value)} placeholder="e.g. Client meals" /></div>
      <div className="flex justify-end gap-2">
      <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
      <Button onClick={addCategory}>Save</Button>
      </div>
      </DialogContent>
      </Dialog>
      </section>
  <section className="grid gap-6 lg:grid-cols-[2fr_1fr]">
      <Card>
      <CardHeader><CardTitle>Expense categories</CardTitle></CardHeader>
      <CardContent>
      <Table>
      <TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Type</TableHead><TableHead>Budget</TableHead><TableHead className="text-right">Actions</TableHead></TableRow></TableHeader>
      <TableBody>
      {categories.map((category: any) => {
        const categoryBudget = budgets.find((budget: any) => (budget.category?.id ?? budget.category_id) === category.id)
        return <TableRow key={category.id}><TableCell>{category.name}</TableCell><TableCell>{category.is_default ? "Default" : "Custom"}</TableCell><TableCell>{categoryBudget ? money(categoryBudget.amount) : "—"}</TableCell><TableCell className="flex justify-end gap-2"><Button variant="outline" size="sm" onClick={() => updateCategory({ id: category.id, name: category.name })}>Edit</Button><Button variant="ghost" size="sm" onClick={() => archiveCategory(category.id)}>Archive</Button></TableCell></TableRow>
      })}
      </TableBody>
      </Table>
      </CardContent>
      </Card>
      <Card>
      <CardHeader><CardTitle>Set category budget</CardTitle></CardHeader>
      <CardContent className="space-y-4">
      <div className="space-y-2">
      <Label>Category</Label>
      <Select value={selectedCategory} onValueChange={setSelectedCategory}>
      <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
      <SelectContent className="bg-popover text-popover-foreground">
      {categories.map((category: any) => <SelectItem key={category.id} value={String(category.id)}>{category.name}</SelectItem>)}
      </SelectContent>
      </Select>
      </div>
      <div className="space-y-2"><Label>Monthly budget</Label><Input value={budget} onChange={(event) => setBudget(event.target.value)} type="number" /></div>
      <Button onClick={saveBudget}>Save budget</Button>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}
