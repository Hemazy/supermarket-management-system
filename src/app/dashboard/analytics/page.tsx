
"use client"

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { summarizeFinancialReport } from "@/ai/flows/ai-financial-report-summary";
import { Sparkles, Loader2, Download, Printer, TrendingUp, TrendingDown, ArrowRight, Wallet, PieChart as PieChartIcon } from "lucide-react";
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
  Cell,
  Legend
} from "recharts";
import { toast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

const categorySales = [
  { name: 'Beverages', value: 12500, color: 'hsl(var(--primary))' },
  { name: 'Snacks', value: 8900, color: 'hsl(var(--secondary))' },
  { name: 'Household', value: 6700, color: '#3b82f6' },
  { name: 'Groceries', value: 15400, color: '#10b981' },
];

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
      toast({
        title: "Analysis Ready",
        description: "AI summary has been generated for the selected period.",
      });
    } catch (error) {
      toast({
        title: "AI Analysis Failed",
        description: "Could not generate summary. Check your network connection.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 p-6 h-full overflow-y-auto bg-muted/20 pb-24">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold text-primary">Intelligence & Analytics</h1>
          <p className="text-muted-foreground font-body">Data-driven insights to optimize stock turnover and profit margins.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 font-semibold">
            <Download className="h-4 w-4" /> Export Datasets
          </Button>
          <Button className="gap-2 font-bold bg-primary hover:bg-primary/90">
            <Printer className="h-4 w-4" /> Full Audit Report
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-7">
        <Card className="lg:col-span-4 shadow-sm border-none bg-white">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg font-bold">Revenue Matrix</CardTitle>
              <CardDescription>Performance by top inventory segments.</CardDescription>
            </div>
            <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20">Live Data</Badge>
          </CardHeader>
          <CardContent className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categorySales}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{fill: 'hsl(var(--muted))', opacity: 0.4}} 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {categorySales.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3 shadow-sm border-none bg-white">
          <CardHeader>
            <CardTitle className="text-lg font-bold">Segment Share</CardTitle>
            <CardDescription>Contribution to total revenue.</CardDescription>
          </CardHeader>
          <CardContent className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categorySales}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categorySales.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-primary border-none shadow-xl text-primary-foreground relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Sparkles className="h-48 w-48" />
        </div>
        <CardHeader className="flex flex-row items-start justify-between relative z-10">
          <div className="space-y-1">
            <CardTitle className="text-2xl font-headline font-bold flex items-center gap-3">
              <Sparkles className="h-6 w-6" /> Executive AI Summary
            </CardTitle>
            <CardDescription className="text-primary-foreground/70">
              Automated financial assessment powered by Genkit Intelligence.
            </CardDescription>
          </div>
          <Button 
            onClick={generateSummary} 
            disabled={loading} 
            className="bg-white text-primary hover:bg-white/90 font-bold"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
            Analyze Period
          </Button>
        </CardHeader>
        <CardContent className="relative z-10">
          {aiSummary ? (
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
              <p className="text-xl leading-relaxed font-medium italic">
                "{aiSummary}"
              </p>
              <div className="mt-4 flex gap-4">
                <Badge className="bg-green-500 hover:bg-green-500 text-white border-none">Profit Optimized</Badge>
                <Badge className="bg-blue-400 hover:bg-blue-400 text-white border-none">Tax Ready</Badge>
              </div>
            </div>
          ) : (
            <div className="py-12 text-center border-2 border-dashed border-white/30 rounded-xl bg-black/5">
              <p className="text-primary-foreground/60 font-medium">Click "Analyze Period" to generate a deep-dive financial assessment.</p>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Net Profit', value: '$32,997.39', icon: TrendingUp, color: 'text-green-600', trend: '+12%' },
          { label: 'Expenses', value: '$12,234.50', icon: Wallet, color: 'text-destructive', trend: '-2.4%' },
          { label: 'COGS', value: '$8,000.00', icon: PieChartIcon, color: 'text-blue-600', trend: 'Stable' },
          { label: 'Estimated VAT', value: '$3,124.00', icon: ArrowRight, color: 'text-secondary', trend: '+5%' },
        ].map((item, idx) => (
          <Card key={idx} className="border-none shadow-sm bg-white">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{item.label}</CardTitle>
                <item.icon className={`h-4 w-4 ${item.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{item.value}</div>
              <p className={`text-xs font-bold mt-1 ${item.trend.startsWith('+') ? 'text-green-600' : 'text-blue-500'}`}>
                {item.trend} <span className="text-muted-foreground font-normal">vs last period</span>
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
