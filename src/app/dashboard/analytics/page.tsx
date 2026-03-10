"use client"

import { useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { summarizeFinancialReport } from "@/ai/flows/ai-financial-report-summary";
import { 
  Sparkles, 
  Loader2, 
  Download, 
  Printer, 
  TrendingUp, 
  TrendingDown, 
  ArrowRight, 
  Wallet, 
  PieChart as PieChartIcon,
  Receipt,
  FileText,
  Calculator
} from "lucide-react";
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
  Legend,
  LineChart,
  Line
} from "recharts";
import { toast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const categorySales = [
  { name: 'Beverages', value: 125000, color: 'hsl(var(--primary))' },
  { name: 'Snacks', value: 89000, color: 'hsl(var(--secondary))' },
  { name: 'Household', value: 67000, color: '#3b82f6' },
  { name: 'Groceries', value: 154000, color: '#10b981' },
];

const vatData = [
  { month: 'Jan', collected: 12000, liability: 4000 },
  { month: 'Feb', collected: 15000, liability: 5000 },
  { month: 'Mar', collected: 18000, liability: 6000 },
  { month: 'Apr', collected: 21000, liability: 7000 },
];

export default function AnalyticsPage() {
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const generateSummary = async () => {
    setLoading(true);
    try {
      const result = await summarizeFinancialReport({
        reportType: 'monthly',
        startDate: '2025-01-01',
        endDate: '2025-01-31',
        totalRevenue: 4523189.89,
        totalExpenses: 1223450.50,
        grossProfit: 3299739.39,
        netProfit: 2800000.00,
        costOfGoodsSold: 800000.00,
        taxableIncome: 2500000.00
      });
      setAiSummary(result.summary);
      toast({
        title: "Financial Analysis Complete",
        description: "AI-powered audit summary has been successfully generated.",
      });
    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: "Could not reach Genkit intelligence. Check connection.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleExport = (format: 'CSV' | 'PDF') => {
    toast({
      title: `Exporting ${format}...`,
      description: `Your financial report is being compiled and will download shortly.`,
    });
  };

  return (
    <div className="space-y-6 p-6 h-full overflow-y-auto bg-muted/20 pb-24 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="animate-in slide-in-from-left duration-700">
          <h1 className="text-3xl font-headline font-bold text-primary">Financial Intelligence</h1>
          <p className="text-muted-foreground font-body">Tax assessment, VAT auditing, and multi-period profit reporting.</p>
        </div>
        <div className="flex gap-2 animate-in slide-in-from-right duration-700">
          <Button variant="outline" className="gap-2 bg-white hover:scale-105 transition-transform" onClick={() => handleExport('CSV')}>
            <Download className="h-4 w-4" /> Export CSV
          </Button>
          <Button className="gap-2 font-bold hover:scale-105 transition-transform" onClick={() => handleExport('PDF')}>
            <FileText className="h-4 w-4" /> PDF Audit Report
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Gross Profit', value: '₦3,299,739.39', icon: TrendingUp, color: 'text-green-600', sub: 'Margin: 72.9%' },
          { label: 'Net Profit', value: '₦2,076,289.89', icon: Wallet, color: 'text-primary', sub: 'After OpEx & Tax' },
          { label: 'VAT Collected', value: '₦678,478.78', icon: Receipt, color: 'text-secondary', sub: 'Q4 Liability' },
          { label: 'Taxable Income', value: '₦2,500,000.00', icon: Calculator, color: 'text-blue-600', sub: 'Est. Provision' },
        ].map((item, idx) => (
          <Card key={idx} className="border-none shadow-sm bg-white hover:translate-y-[-4px] transition-transform animate-in fade-in slide-in-from-bottom duration-500" style={{ animationDelay: `${idx * 100}ms` }}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{item.label}</CardTitle>
                <item.icon className={`h-4 w-4 ${item.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{item.value}</div>
              <p className="text-xs text-muted-foreground mt-1 font-medium">{item.sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="revenue" className="space-y-6">
        <TabsList className="bg-white border p-1 h-12 shadow-sm animate-in fade-in duration-700">
          <TabsTrigger value="revenue" className="px-6 h-10 font-bold data-[state=active]:bg-primary data-[state=active]:text-white">Revenue Matrix</TabsTrigger>
          <TabsTrigger value="tax" className="px-6 h-10 font-bold data-[state=active]:bg-primary data-[state=active]:text-white">Tax & VAT Audit</TabsTrigger>
        </TabsList>

        <TabsContent value="revenue" className="space-y-6 m-0 animate-in slide-in-from-bottom-4 duration-500">
          <div className="grid gap-6 lg:grid-cols-7">
            <Card className="lg:col-span-4 shadow-sm border-none bg-white">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-lg font-bold">Revenue Performance</CardTitle>
                  <CardDescription>Consolidated sales by department.</CardDescription>
                </div>
                <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20">Live Sync</Badge>
              </CardHeader>
              <CardContent className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={categorySales}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} />
                    <YAxis axisLine={false} tickLine={false} tickFormatter={(val) => `₦${val/1000}k`} />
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
                <CardTitle className="text-lg font-bold">Profit Mix</CardTitle>
                <CardDescription>Department contribution to margin.</CardDescription>
              </CardHeader>
              <CardContent className="h-[350px]">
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
        </TabsContent>

        <TabsContent value="tax" className="space-y-6 m-0 animate-in slide-in-from-bottom-4 duration-500">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="shadow-sm border-none bg-white">
              <CardHeader>
                <CardTitle className="text-lg font-bold">VAT Collection Trend</CardTitle>
                <CardDescription>Monthly VAT collected vs input tax liability.</CardDescription>
              </CardHeader>
              <CardContent className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={vatData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} />
                    <YAxis axisLine={false} tickLine={false} tickFormatter={(val) => `₦${val/1000}k`} />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="collected" name="VAT Collected" stroke="hsl(var(--primary))" strokeWidth={3} dot={{ r: 4 }} />
                    <Line type="monotone" dataKey="liability" name="Input Credit" stroke="hsl(var(--secondary))" strokeWidth={3} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-none bg-white">
              <CardHeader>
                <CardTitle className="text-lg font-bold">Tax Compliance Overview</CardTitle>
                <CardDescription>Assessment of tax obligations for the current quarter.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="flex justify-between items-center p-4 bg-muted/30 rounded-lg group hover:bg-primary/5 transition-colors">
                    <div className="space-y-1">
                      <p className="text-sm font-bold">Estimated Income Tax</p>
                      <p className="text-xs text-muted-foreground">Based on current net profit (25% rate)</p>
                    </div>
                    <span className="text-xl font-bold text-primary">₦625,000.00</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-muted/30 rounded-lg group hover:bg-secondary/5 transition-colors">
                    <div className="space-y-1">
                      <p className="text-sm font-bold">VAT Net Payable</p>
                      <p className="text-xs text-muted-foreground">Collected minus Input Credits</p>
                    </div>
                    <span className="text-xl font-bold text-secondary">₦518,478.78</span>
                  </div>
                  <div className="flex justify-between items-center p-4 border-2 border-dashed border-primary/20 rounded-lg bg-primary/5 animate-pulse">
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-primary">Total Statutory Liability</p>
                      <p className="text-xs text-muted-foreground">Combined tax and VAT for period</p>
                    </div>
                    <span className="text-2xl font-black text-primary">₦1,143,478.78</span>
                  </div>
                  <Button variant="outline" className="w-full font-bold border-primary text-primary hover:bg-primary hover:text-white transition-all">
                    Download Tax Worksheet
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      <Card className="bg-primary border-none shadow-xl text-primary-foreground relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-1000">
          <Sparkles className="h-48 w-48" />
        </div>
        <CardHeader className="flex flex-row items-start justify-between relative z-10">
          <div className="space-y-1 animate-in slide-in-from-left duration-700">
            <CardTitle className="text-2xl font-headline font-bold flex items-center gap-3">
              <Sparkles className="h-6 w-6 animate-pulse" /> Executive Financial Audit
            </CardTitle>
            <CardDescription className="text-primary-foreground/70 font-medium">
              Automated fiscal assessment and profit-margin optimization insights.
            </CardDescription>
          </div>
          <Button 
            onClick={generateSummary} 
            disabled={loading} 
            className="bg-white text-primary hover:bg-white/90 font-bold shadow-lg hover:scale-105 transition-all"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
            Run Fiscal Audit
          </Button>
        </CardHeader>
        <CardContent className="relative z-10 pb-8 animate-in zoom-in-95 duration-700">
          {aiSummary ? (
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 border border-white/20 shadow-inner">
              <p className="text-xl leading-relaxed font-medium italic">
                "{aiSummary}"
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <Badge className="bg-green-500 hover:bg-green-500 text-white border-none py-1.5 px-4 font-bold hover:scale-110 transition-transform">VAT Compliant</Badge>
                <Badge className="bg-blue-400 hover:bg-blue-400 text-white border-none py-1.5 px-4 font-bold hover:scale-110 transition-transform">Margin Optimized</Badge>
                <Badge className="bg-yellow-400 hover:bg-yellow-400 text-black border-none py-1.5 px-4 font-bold hover:scale-110 transition-transform">Tax Ready</Badge>
              </div>
            </div>
          ) : (
            <div className="py-16 text-center border-2 border-dashed border-white/30 rounded-xl bg-black/10">
              <p className="text-primary-foreground/60 font-bold text-lg">Click "Run Fiscal Audit" for a deep-dive AI financial assessment.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
