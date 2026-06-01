import React from "react";
import { Alert, AlertDescription, AlertTitle } from "../components/ui/alert";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Textarea } from "../components/ui/textarea";

import { Info } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ExpensesAdd() {
    const navigate = useNavigate()
    const [form, setForm] = useState({
      amount: "",
      date: "",
      category: "travel",
      merchant: "",
      notes: "",
    })
    const handleSubmit = () => {
      window.alert(`Saved expense ${form.amount || "$0.00"} for ${form.merchant || "merchant"}.`)
      navigate("/expenses")
    }
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section className="w-full max-w-2xl space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">Log New Expense</h1>
      <Card>
      <CardHeader><CardTitle>Expense details</CardTitle></CardHeader>
      <CardContent className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
      <div className="space-y-2"><Label htmlFor="amount">Amount</Label><Input id="amount" value={form.amount} onChange={(event) => setForm({ ...form, amount: event.target.value })} placeholder="0.00" /></div>
      <div className="space-y-2"><Label htmlFor="date">Date</Label><Input id="date" type="date" value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} /></div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
      <div className="space-y-2"><Label>Category</Label><Select value={form.category} onValueChange={(value) => setForm({ ...form, category: value })}><SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger><SelectContent className="bg-popover text-popover-foreground"><SelectItem value="travel">Travel</SelectItem><SelectItem value="office">Office</SelectItem><SelectItem value="software">Software</SelectItem><SelectItem value="meals">Meals</SelectItem></SelectContent></Select></div>
      <div className="space-y-2"><Label htmlFor="merchant">Merchant</Label><Input id="merchant" value={form.merchant} onChange={(event) => setForm({ ...form, merchant: event.target.value })} placeholder="Merchant name" /></div>
      </div>
      <div className="space-y-2"><Label htmlFor="notes">Notes</Label><Textarea id="notes" value={form.notes} onChange={(event) => setForm({ ...form, notes: event.target.value })} placeholder="Add context for teammates" /></div>
      <div className="flex flex-wrap gap-3">
      <Button onClick={handleSubmit}>Save Expense</Button>
      <Button variant="outline" onClick={() => navigate("/expenses")}>Cancel</Button>
      </div>
      </CardContent>
      </Card>
      </section>
  <section className="w-full">
      <Card>
      <CardContent className="space-y-3 p-4">
      <Alert>
      <Info className="h-4 w-4" />
      <AlertTitle>Expense logging tips</AlertTitle>
      <AlertDescription>
      <ul className="list-disc space-y-1 pl-5">
      <li>Use clear merchant names.</li>
      <li>Add notes for shared context.</li>
      <li>Categorize for reporting accuracy.</li>
      </ul>
      </AlertDescription>
      </Alert>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}