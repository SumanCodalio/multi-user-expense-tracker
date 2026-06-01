import React from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../components/ui/dialog";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";

import { useState } from "react";

export default function ExpensesCategories() {
    const [open, setOpen] = useState(false)
    const [newCategory, setNewCategory] = useState("")
    const [categories, setCategories] = useState([
      { name: "Travel", budget: "$6,000" },
      { name: "Software", budget: "$4,500" },
      { name: "Office", budget: "$1,200" },
    ])
    const addCategory = () => {
      if (!newCategory.trim()) return
      setCategories((prev) => [...prev, { name: newCategory.trim(), budget: "$0" }])
      setNewCategory("")
      setOpen(false)
    }
    const archiveCategory = (name: string) => {
      setCategories((prev) => prev.filter((item) => item.name !== name))
    }
    const [selectedCategory, setSelectedCategory] = useState("travel")
    const [budget, setBudget] = useState("6000")
    const saveBudget = () => {
      window.alert(`Saved $${budget} for ${selectedCategory}.`)
    }
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section className="w-full">
      <Card>
      <CardHeader className="flex flex-row items-center justify-between">
      <CardTitle>Category Management</CardTitle>
      <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild><Button>Add Category</Button></DialogTrigger>
      <DialogContent>
      <DialogHeader><DialogTitle>Create category</DialogTitle></DialogHeader>
      <Input value={newCategory} onChange={(event) => setNewCategory(event.target.value)} placeholder="Category name" />
      <DialogFooter>
      <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
      <Button onClick={addCategory}>Save</Button>
      </DialogFooter>
      </DialogContent>
      </Dialog>
      </CardHeader>
      <CardContent>
      <div className="overflow-x-auto">
      <Table>
      <TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Default Budget</TableHead><TableHead className="text-right">Actions</TableHead></TableRow></TableHeader>
      <TableBody>
      {categories.map((category) => (
      <TableRow key={category.name}>
      <TableCell>{category.name}</TableCell>
      <TableCell>{category.budget}</TableCell>
      <TableCell className="text-right space-x-2">
      <Button variant="outline" size="sm" onClick={() => window.alert(`Edit ${category.name}`)}>Edit</Button>
      <Button variant="ghost" size="sm" onClick={() => archiveCategory(category.name)}>Archive</Button>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </div>
      </CardContent>
      </Card>
      </section>
  <section className="w-full max-w-xl">
      <Card>
      <CardHeader><CardTitle>Assign default budgets by category</CardTitle></CardHeader>
      <CardContent className="space-y-4">
      <div className="space-y-2">
      <Label>Category</Label>
      <Select value={selectedCategory} onValueChange={setSelectedCategory}>
      <SelectTrigger><SelectValue /></SelectTrigger>
      <SelectContent className="bg-popover text-popover-foreground">
      <SelectItem value="travel">Travel</SelectItem>
      <SelectItem value="software">Software</SelectItem>
      <SelectItem value="office">Office</SelectItem>
      </SelectContent>
      </Select>
      </div>
      <div className="space-y-2">
      <Label htmlFor="budget">Monthly Budget</Label>
      <Input id="budget" value={budget} onChange={(event) => setBudget(event.target.value)} placeholder="0.00" />
      </div>
      <Button onClick={saveBudget}>Save budget</Button>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}