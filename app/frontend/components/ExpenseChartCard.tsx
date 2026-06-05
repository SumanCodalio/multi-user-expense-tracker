import { useMemo, useState } from "react";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { money } from "../lib/expenseTracker";

type ExpenseChartCardProps = {
  categoryDistribution?: Array<{ category_name?: string; category?: string; amount?: unknown; percentage?: number; tooltip_label?: string }>;
  spendingTrends?: Array<{ period?: string; bucket?: string; amount?: unknown; tooltip_label?: string }>;
};

export default function ExpenseChartCard({ categoryDistribution = [], spendingTrends = [] }: ExpenseChartCardProps) {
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
              {spendingTrends.length ? spendingTrends.map((point) => (
                <div key={point.period ?? point.bucket} title={point.tooltip_label}>{point.period ?? point.bucket}: {money(point.amount)}</div>
              )) : "No spending trend data yet"}
            </div>
          </TabsContent>
          <TabsContent value="bar" className="pt-4">
            <div className="h-44 rounded-lg bg-gradient-to-b from-accent/20 to-transparent p-3 text-sm text-muted-foreground">
              {spendingTrends.length ? spendingTrends.map((point) => (
                <div key={point.period ?? point.bucket} title={point.tooltip_label}>{point.period ?? point.bucket}: {money(point.amount)}</div>
              )) : "No bar chart data yet"}
            </div>
          </TabsContent>
          <TabsContent value="pie" className="pt-4">
            <div className="h-44 rounded-lg bg-gradient-to-b from-secondary to-background p-3 text-sm text-muted-foreground">
              {categoryDistribution.length ? categoryDistribution.map((slice) => (
                <div key={slice.category_name ?? slice.category} title={slice.tooltip_label}>{slice.category_name ?? slice.category}: {money(slice.amount)} ({slice.percentage ?? 0}%)</div>
              )) : "No category data yet"}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
