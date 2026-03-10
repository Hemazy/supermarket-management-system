"use client"

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { summarizeFinancialReport } from "@/ai/flows/ai-financial-report-summary";
import { Sparkles, Loader2, Download, Printer } from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { toast } from "@/hooks/use-toast";

const categorySales = [
  { name: 'Beverages', value: 12500 },
  { name: 'Snacks', value: 8900 },
  { name: 'Household', value: 6700 },
  { name: 'Groceries', value: 15400 },
];

const COLORS = ['hsl(var(--primary))', 'hsl(var(--secondary))', '#2563eb', '#9333ea'];

export default function AnalyticsPage() {
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const generateSummary = async () => {
    setLoading(true);
    try {
      const result = await summarizeFinancialReport({
        reportType: 'monthly',
        startDate: '2023-11-01',
        endDate: '2023-11-30',
        totalRevenue: 45231.89,
        totalExpenses: 12234.50,
        grossProfit: 32997.39,
        netProfit: 28000.00,
        costOfGoodsSold: 8000.00,
        taxableIncome: 25000.00
      });
      setAiSummary(result.summary);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate financial summary.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold text-primary">Financial Analytics</h1>
          <p className="text-muted-foreground font-body">Deep dive into your supermarket's revenue and costs.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-1">
            <Download className="h-4 w-4" /> Export CSV
          </Button>
          <Button variant="outline" size="sm" className="gap-1">
            <Printer className="h-4 w-4" /> Print Report
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Revenue by Category</CardTitle>
            <CardDescription>Visual breakdown of top performing product categories.</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categorySales}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sales Distribution</CardTitle>
            <CardDescription>Market share per category.</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categorySales}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categorySales.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-primary/5 border-primary/20">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-primary flex items-center gap-2">
              <Sparkles className="h-5 w-5" /> AI Executive Summary
            </CardTitle>
            <CardDescription>Automated financial performance assessment.</CardDescription>
          </div>
          <Button onClick={generateSummary} disabled={loading} size="sm">
            {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
            Generate Summary
          </Button>
        </CardHeader>
        <CardContent>
          {aiSummary ? (
            <p className="text-lg leading-relaxed font-medium">
              {aiSummary}
            </p>
          ) : (
            <div className="py-8 text-center border-2 border-dashed rounded-lg bg-background/50">
              <p className="text-muted-foreground">Click the button to generate an AI financial summary for this period.</p>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Gross Profit</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$32,997.39</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Operational Costs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$12,234.50</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Tax Estimation (VAT)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-secondary">$3,124.00</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Estimated Net Income</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">$27,639.39</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}