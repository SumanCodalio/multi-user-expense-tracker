import React from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

import { useState } from "react";
import { Link } from "react-router-dom";

export default function Reports() {
    const [view, setView] = useState("category")
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section className="w-full space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">Reporting Hub</h1>
      <div className="grid gap-4 md:grid-cols-3">
      {[
      ["Monthly Summary", "Track totals, variance, and budget health."],
      ["Category Breakdown", "Understand where spend is concentrated."],
      ["Export Ready", "Download formatted reports instantly."],
      ].map((card) => (
      <Card key={card[0]}>
      <CardHeader><CardTitle className="text-lg">{card[0]}</CardTitle></CardHeader>
      <CardContent><p className="text-sm text-muted-foreground">{card[1]}</p></CardContent>
      </Card>
      ))}
      </div>
      <Card>
      <CardContent className="flex flex-wrap gap-3 p-4">
      <Button asChild><Link to="/reports/financial">Financial Report</Link></Button>
      <Button asChild variant="outline"><Link to="/reports/trends">Trends Report</Link></Button>
      </CardContent>
      </Card>
      </section>
  <section className="w-full">
      <Card>
      <CardHeader><CardTitle>Visual Snapshot</CardTitle></CardHeader>
      <CardContent>
      <Tabs value={view} onValueChange={setView}>
      <TabsList>
      <TabsTrigger value="category">Spend by Category</TabsTrigger>
      <TabsTrigger value="timeline">Spend Over Time</TabsTrigger>
      </TabsList>
      <TabsContent value="category" className="pt-4">
      <div className="h-64 rounded-lg bg-muted p-4 text-sm text-muted-foreground">Category chart placeholder</div>
      </TabsContent>
      <TabsContent value="timeline" className="pt-4">
      <div className="h-64 rounded-lg bg-muted p-4 text-sm text-muted-foreground">Trend chart placeholder</div>
      </TabsContent>
      </Tabs>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}