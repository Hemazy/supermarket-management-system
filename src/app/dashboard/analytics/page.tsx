"use client"

import { useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { summarizeFinancialReport } from "@/ai/flows/ai-financial-report-summary";
import { 
  Sparkles, 
  Loader2, 
  Download, 
  FileText,
  Calculator,
  ShieldCheck,
  Scale
} from "lucide-react";
import { 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis
} from "recharts";
import { toast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { format } from "date-fns";
import { DUMMY_ORDERS, DUMMY_EXPENSES } from "@/lib/mock-data";

const SAMPLE_CHART_DATA = [
  { date: "01 Mar", amount: 45000 },
  { date: "05 Mar", amount: 52000 },
  { date: "10 Mar", amount: 48000 },
  { date: "15 Mar", amount: 61000 },
  { date: "20 Mar", amount: 55000 },
  { date: "25 Mar", amount: 72000 },
  { date: "30 Mar", amount: 68000 },
];

export default function AnalyticsPage() {
  const orders = DUMMY_ORDERS;
  const expenses = DUMMY_EXPENSES;

  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const financialStats = useMemo(() => {
    const revenue = 1250000;
    const opEx = expenses.reduce((acc, e) => acc + e.amount, 0) || 850000;
    const netProfit = Math.max(0, revenue - opEx);

    let taxRate = 0.20; // Medium SME Tier for Demo
    let tier = 'Medium';

    return {
      revenue,
      expenses: opEx,
      netProfit,
      tax: netProfit * taxRate,
      tier: tier
    };
  }, [expenses]);

  const chartData = useMemo(() => {
    return SAMPLE_CHART_DATA;
  }, []);

  const generateSummary = async () => {
    setLoading(true);
    try {
      const result = await summarizeFinancialReport({
        reportType: 'monthly',
        startDate: format(new Date(), "yyyy-MM-01"),
        endDate: format(new Date(), "yyyy-MM-dd"),
        totalRevenue: financialStats.revenue,
        totalExpenses: financialStats.expenses,
        grossProfit: financialStats.netProfit + financialStats.tax,
        netProfit: financialStats.netProfit - financialStats.tax,
        taxableIncome: financialStats.netProfit
      });
      setAiSummary(result.summary);
      toast({
        title: "Financial Analysis Complete",
        description: "SME Fiscal Audit successfully generated.",
      });
    } catch (error) {
      toast({
        title: "Analysis Failed",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 p-6 h-full overflow-y-auto bg-muted/20 pb-24 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold text-primary">Financial Intelligence</h1>
          <p className="text-muted-foreground font-body">SME Fiscal Compliance & Profit Margin Auditing.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 bg-white">
            <Download className="h-4 w-4" /> Export CSV
          </Button>
          <Button className="gap-2 font-bold">
            <FileText className="h-4 w-4" /> PDF Audit Report
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-white border-none shadow-sm hover:translate-y-[-4px] transition-all">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Revenue (MTD)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₦{financialStats.revenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">Total Turnover</p>
          </CardContent>
        </Card>
        <Card className="bg-white border-none shadow-sm hover:translate-y-[-4px] transition-all">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold text-muted-foreground uppercase tracking-widest">SME Tax Liability</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">₦{financialStats.tax.toLocaleString()}</div>
            <Badge variant="outline" className="mt-1 text-[9px] bg-primary/5">{financialStats.tier} SME Tier</Badge>
          </CardContent>
        </Card>
        <Card className="bg-white border-none shadow-sm hover:translate-y-[-4px] transition-all">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Operating Expenses</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">₦{financialStats.expenses.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">Utility & Procurement</p>
          </CardContent>
        </Card>
        <Card className="bg-white border-none shadow-sm hover:translate-y-[-4px] transition-all">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Post-Tax Profit</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">₦{(financialStats.netProfit - financialStats.tax).toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">Net Disposable</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="revenue" className="space-y-6">
        <TabsList className="bg-white border shadow-sm">
          <TabsTrigger value="revenue" className="px-6 font-bold">Revenue Matrix</TabsTrigger>
          <TabsTrigger value="compliance" className="px-6 font-bold">Tax Compliance</TabsTrigger>
        </TabsList>

        <TabsContent value="revenue" className="m-0">
          <Card className="shadow-sm border-none bg-white h-[400px]">
            <CardHeader>
              <CardTitle>Sales Trend vs Target</CardTitle>
              <CardDescription>Visualizing performance metrics over the current billing cycle.</CardDescription>
            </CardHeader>
            <CardContent className="h-full pb-16">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                  <XAxis dataKey="date" tick={{fontSize: 10}} />
                  <YAxis tick={{fontSize: 10}} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                    itemStyle={{ fontWeight: 'bold' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="amount" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={3} 
                    dot={{ r: 4, fill: 'hsl(var(--primary))' }} 
                    activeDot={{ r: 6, strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="compliance" className="space-y-6 m-0">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="shadow-sm border-none bg-white">
              <CardHeader>
                <CardTitle className="text-lg font-bold flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-primary" /> SME Fiscal Assessment
                </CardTitle>
                <CardDescription>Automated tax tiering based on current SME law thresholds.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-muted/30 rounded-lg flex justify-between items-center border border-dashed">
                  <div>
                    <p className="text-sm font-bold">Current SME Tier</p>
                    <p className="text-xs text-muted-foreground">Based on annual turnover projections</p>
                  </div>
                  <Badge className="text-lg px-4 py-1">{financialStats.tier}</Badge>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 border rounded-lg">
                    <p className="text-[10px] font-bold uppercase text-muted-foreground">Applicable CIT Rate</p>
                    <p className="text-xl font-black">{financialStats.tier === 'Small' ? '0%' : financialStats.tier === 'Medium' ? '20%' : '30%'}</p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <p className="text-[10px] font-bold uppercase text-muted-foreground">VAT Exemption</p>
                    <p className="text-xl font-black text-green-600">{financialStats.revenue < 25000000 ? 'YES' : 'NO'}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 p-3 bg-yellow-50 text-yellow-700 rounded-lg text-xs font-medium">
                  <Scale className="h-4 w-4" />
                  <span>Note: Companies with less than ₦25M turnover are exempt from CIT and VAT registration under current SME laws.</span>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-none bg-white">
              <CardHeader>
                <CardTitle className="text-lg font-bold">Audit Action Checklist</CardTitle>
                <CardDescription>Required steps for fiscal compliance this quarter.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  "Verify VAT registration status (if turnover > 25M)",
                  "Generate monthly withholding tax (WHT) schedules",
                  "Reconcile wholesale procurement costs with supplier invoices",
                  "Prepare Q1 CIT estimation for provision"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-2 hover:bg-muted/50 rounded transition-colors cursor-pointer group">
                    <div className="h-4 w-4 rounded border-2 border-primary/20 group-hover:border-primary transition-colors" />
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
                <Button className="w-full mt-4 gap-2 font-bold" variant="outline">
                  <Calculator className="h-4 w-4" /> Open SME Tax Worksheet
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      <Card className="bg-primary border-none shadow-xl text-primary-foreground relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
          <Sparkles className="h-48 w-48" />
        </div>
        <CardHeader className="relative z-10">
          <CardTitle className="text-2xl font-headline font-bold flex items-center gap-3">
            <Sparkles className="h-6 w-6" /> Executive SME Audit Summary
          </CardTitle>
          <CardDescription className="text-primary-foreground/70 font-medium">
            AI-powered assessment of your supermarket's fiscal health and compliance status.
          </CardDescription>
        </CardHeader>
        <CardContent className="relative z-10 pb-8">
          {aiSummary ? (
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 border border-white/20">
              <p className="text-xl leading-relaxed italic">"{aiSummary}"</p>
            </div>
          ) : (
            <div className="py-12 text-center border-2 border-dashed border-white/30 rounded-xl bg-black/10">
              <Button onClick={generateSummary} disabled={loading} className="bg-white text-primary font-bold">
                {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                Run Fiscal AI Audit
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
