"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  DollarSign, 
  Package, 
  ShoppingBag, 
  TrendingUp, 
  AlertCircle, 
  Receipt, 
  Users,
  Activity
} from "lucide-react";
import { FinancialMetric } from "@/lib/types";

interface StatsGridProps {
  metrics: FinancialMetric[];
}

const iconMap: Record<string, any> = {
  "Total Sales Today": Activity,
  "Revenue This Month": DollarSign,
  "Orders": ShoppingBag,
  "Expenses": Receipt,
  "Net Profit": TrendingUp,
  "Taxable Income": Receipt,
  "Low Stock Alerts": AlertCircle,
  "Customer Growth": Users,
};

export function StatsGrid({ metrics }: StatsGridProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric, idx) => {
        const Icon = iconMap[metric.label] || DollarSign;
        const isPositive = metric.change >= 0;
        
        return (
          <Card key={metric.label} className="animate-in fade-in slide-in-from-bottom duration-500" style={{ animationDelay: `${idx * 50}ms` }}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                {metric.label}
              </CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {metric.type === 'currency' ? `₦${metric.value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : metric.value.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                <span className={isPositive ? "text-green-600 font-medium" : "text-destructive font-medium"}>
                  {isPositive ? '↑' : '↓'} {Math.abs(metric.change)}%
                </span>
                <span>vs last period</span>
              </p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
