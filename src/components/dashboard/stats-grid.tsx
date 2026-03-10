"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Package, ShoppingBag, TrendingUp, AlertCircle } from "lucide-react";
import { FinancialMetric } from "@/lib/types";

interface StatsGridProps {
  metrics: FinancialMetric[];
}

const iconMap = {
  "Revenue": DollarSign,
  "Orders": ShoppingBag,
  "Expenses": Package,
  "Net Profit": TrendingUp,
  "Low Stock": AlertCircle,
};

export function StatsGrid({ metrics }: StatsGridProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric) => {
        const Icon = iconMap[metric.label as keyof typeof iconMap] || DollarSign;
        return (
          <Card key={metric.label}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {metric.label}
              </CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {metric.type === 'currency' ? `$${metric.value.toLocaleString()}` : metric.value}
              </div>
              <p className="text-xs text-muted-foreground">
                <span className={metric.change >= 0 ? "text-green-600" : "text-destructive"}>
                  {metric.change >= 0 ? '+' : ''}{metric.change}%
                </span>
                {" "}from last month
              </p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}