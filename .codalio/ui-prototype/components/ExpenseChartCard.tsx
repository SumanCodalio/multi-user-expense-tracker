import { useMemo, useState } from "react";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

export default function ExpenseChartCard() {
  const [chartType, setChartType] = useState("line");
  const [period, setPeriod] = useState("monthly");

  const periodLabel = useMemo(() => {
    if (period === "weekly") return "Last 7 days";
    if (period === "quarterly") return "Last 3 months";
    return "Current month";
  }, [period]);

  return (
    <Card className="h-full">
      <CardHeader className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <CardTitle>Expense Insights</CardTitle>
          <Badge variant="secondary">{periodLabel}</Badge>
        </div>
        <Select value={period} onValueChange={setPeriod}>
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="Select period" />
          </SelectTrigger>
          <SelectContent className="bg-popover text-popover-foreground">
            <SelectItem value="weekly">Weekly</SelectItem>
            <SelectItem value="monthly">Monthly</SelectItem>
            <SelectItem value="quarterly">Quarterly</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent className="space-y-4">
        <Tabs value={chartType} onValueChange={setChartType}>
          <TabsList>
            <TabsTrigger value="line">Line</TabsTrigger>
            <TabsTrigger value="bar">Bar</TabsTrigger>
            <TabsTrigger value="pie">Pie</TabsTrigger>
          </TabsList>
          <TabsContent value="line" className="pt-4">
            <div className="h-44 rounded-lg bg-gradient-to-b from-primary/20 to-transparent p-3 text-sm text-muted-foreground">
              Line chart preview
            </div>
          </TabsContent>
          <TabsContent value="bar" className="pt-4">
            <div className="h-44 rounded-lg bg-gradient-to-b from-accent/20 to-transparent p-3 text-sm text-muted-foreground">
              Bar chart preview
            </div>
          </TabsContent>
          <TabsContent value="pie" className="pt-4">
            <div className="h-44 rounded-lg bg-gradient-to-b from-secondary to-background p-3 text-sm text-muted-foreground">
              Pie chart preview
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
