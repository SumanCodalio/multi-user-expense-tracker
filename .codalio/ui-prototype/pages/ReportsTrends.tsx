import React from "react";
import { Alert, AlertDescription, AlertTitle } from "../components/ui/alert";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Switch } from "../components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

import { useState } from "react";

export default function ReportsTrends() {
    const [granularity, setGranularity] = useState("monthly")
    const [focus, setFocus] = useState("all")
    const [compare, setCompare] = useState(true)
    const [chart, setChart] = useState("line")
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section className="w-full space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">Spending Trends</h1>
      <Card>
      <CardContent className="grid gap-4 p-4 md:grid-cols-3">
      <div className="space-y-2"><Label>Granularity</Label><Select value={granularity} onValueChange={setGranularity}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent className="bg-popover text-popover-foreground"><SelectItem value="weekly">Weekly</SelectItem><SelectItem value="monthly">Monthly</SelectItem><SelectItem value="quarterly">Quarterly</SelectItem></SelectContent></Select></div>
      <div className="space-y-2"><Label>Category Focus</Label><Select value={focus} onValueChange={setFocus}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent className="bg-popover text-popover-foreground"><SelectItem value="all">All categories</SelectItem><SelectItem value="travel">Travel</SelectItem><SelectItem value="software">Software</SelectItem></SelectContent></Select></div>
      <div className="flex items-center justify-between rounded-lg border p-3"><Label htmlFor="compare-switch">Compare previous period</Label><Switch id="compare-switch" checked={compare} onCheckedChange={setCompare} /></div>
      </CardContent>
      </Card>
      </section>
  <section className="w-full">
      <Card>
      <CardHeader><CardTitle>Trend Visualizations</CardTitle></CardHeader>
      <CardContent>
      <Tabs value={chart} onValueChange={setChart}>
      <TabsList>
      <TabsTrigger value="line">Line Spend</TabsTrigger>
      <TabsTrigger value="bar">Category Shift</TabsTrigger>
      <TabsTrigger value="heat">Day Pattern</TabsTrigger>
      </TabsList>
      <TabsContent value="line" className="pt-4"><div className="h-64 rounded-lg bg-muted p-4 text-sm text-muted-foreground">Line trend chart placeholder</div></TabsContent>
      <TabsContent value="bar" className="pt-4"><div className="h-64 rounded-lg bg-muted p-4 text-sm text-muted-foreground">Bar shift chart placeholder</div></TabsContent>
      <TabsContent value="heat" className="pt-4"><div className="h-64 rounded-lg bg-muted p-4 text-sm text-muted-foreground">Heatmap placeholder</div></TabsContent>
      </Tabs>
      </CardContent>
      </Card>
      </section>
  <section className="w-full">
      <Card>
      <CardHeader><CardTitle>Automated Insights</CardTitle></CardHeader>
      <CardContent className="space-y-3">
      <Alert><AlertTitle>Travel costs are up 18%</AlertTitle><AlertDescription>Compared with last month, driven by conference bookings.</AlertDescription></Alert>
      <Alert><AlertTitle>Software spend normalized</AlertTitle><AlertDescription>Subscription consolidation reduced overlap across teams.</AlertDescription></Alert>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}