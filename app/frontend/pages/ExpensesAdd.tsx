import React from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Textarea } from "../components/ui/textarea";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useBaseOwnerId, useModelCreate, useModelIndex, useUser } from "@rhino-project/core/hooks";
import { Alert, AlertDescription, AlertTitle } from "../components/ui/alert";

export default function ExpensesAdd() {
    const navigate = useNavigate()
    const baseOwnerId = useBaseOwnerId()
    const user = useUser()
    const { resources: categoryResources } = useModelIndex('category')
    const { mutate: createExpense, isPending, error } = useModelCreate('expense', { onSuccess: () => navigate('/expenses/all') })
    const categories = categoryResources?.results ?? []
    const [form, setForm] = useState({
      amount: "",
      merchant: "",
      date: new Date().toISOString().slice(0, 10),
      category: "",
      description: "",
      notes: "",
    })
    const handleSubmit = (event?: React.FormEvent) => {
      event?.preventDefault()
      createExpense({
        amount: Number(form.amount),
        date: form.date,
        description: form.description || form.merchant || 'Expense',
        merchant: form.merchant,
        notes: form.notes,
        category_id: Number(form.category),
        organization_id: baseOwnerId,
        user_id: user?.id,
      })
    }
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section className="mx-auto w-full max-w-3xl">
      <Card>
      <CardHeader><CardTitle>Add Expense</CardTitle></CardHeader>
      <CardContent>
      <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
      {error ? <Alert className="md:col-span-2"><AlertTitle>Could not save expense</AlertTitle><AlertDescription>Check required fields and try again.</AlertDescription></Alert> : null}
      <div className="space-y-2"><Label>Amount</Label><Input required value={form.amount} onChange={(event) => setForm({ ...form, amount: event.target.value })} placeholder="$0.00" type="number" step="0.01" /></div>
      <div className="space-y-2"><Label>Date</Label><Input required value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} type="date" /></div>
      <div className="space-y-2"><Label>Category</Label><Select value={form.category} onValueChange={(value) => setForm({ ...form, category: value })}><SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger><SelectContent className="bg-popover text-popover-foreground">{categories.map((category: any) => <SelectItem key={category.id} value={String(category.id)}>{category.name}</SelectItem>)}</SelectContent></Select></div>
      <div className="space-y-2"><Label>Merchant</Label><Input value={form.merchant} onChange={(event) => setForm({ ...form, merchant: event.target.value })} placeholder="Merchant" /></div>
      <div className="space-y-2 md:col-span-2"><Label>Description</Label><Input required value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} placeholder="What was this for?" /></div>
      <div className="space-y-2 md:col-span-2"><Label>Notes</Label><Textarea value={form.notes} onChange={(event) => setForm({ ...form, notes: event.target.value })} placeholder="Optional notes" /></div>
      <div className="flex gap-2 md:col-span-2">
      <Button type="submit" disabled={isPending}>Save Expense</Button>
      <Button variant="outline" onClick={() => navigate("/expenses")}>Cancel</Button>
      </div>
      </form>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}
