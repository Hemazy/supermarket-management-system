"use client"

import { useState, useMemo } from "react";
import { StatsGrid } from "@/components/dashboard/stats-grid";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MOCK_ORDERS, BEST_SELLING_PRODUCTS, CUSTOMER_GROWTH_DATA, INVENTORY_DISTRIBUTION, MOCK_PRODUCTS, MOCK_EXPENSES } from "@/lib/mock-data";
import { FinancialMetric } from "@/lib/types";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend
} from "recharts";
import { AlertTriangle, Bell, CheckCircle2, Package, Receipt, ArrowRight, TrendingDown, Sparkles } from "lucide-react";
import Link from "next/link";

// Fresh charts for a "new" system feel (Empty/Flat data)
const revenueData = [
  { name: 'Mon', revenue: 0, profit: 0 },
  { name: 'Tue', revenue: 0, profit: 0 },
  { name: 'Wed', revenue: 0, profit: 0 },
  { name: 'Thu', revenue: 0, profit: 0 },
  { name: 'Fri', revenue: 0, profit: 0 },
  { name: 'Sat', revenue: 0, profit: 0 },
  { name: 'Sun', revenue: 0, profit: 0 },
];

const salesVolumeData = [
  { name: 'Mon', orders: 0 },
  { name: 'Tue', orders: 0 },
  { name: 'Wed', orders: 0 },
  { name: 'Thu', orders: 0 },
  { name: 'Fri', orders: 0 },
  { name: 'Sat', orders: 0 },
  { name: 'Sun', orders: 0 },
];

const dashboardMetrics: FinancialMetric[] = [
  { label: 'Total Sales Today', value: 0, change: 0, type: 'currency' },
  { label: 'Revenue This Month', value: 0, change: 0, type: 'currency' },
  { label: 'Expenses', value: 0, change: 0, type: 'currency' },
  { label: 'Net Profit', value: 0, change: 0, type: 'currency' },
  { label: 'Taxable Income', value: 0, change: 0, type: 'currency' },
  { label: 'Low Stock Alerts', value: 0, change: 0, type: 'number' },
  { label: 'Customer Growth', value: 0, change: 0, type: 'number' },
];

const CHART_COLORS = [
  'hsl(var(--chart-1))',
  'hsl(var(--chart-2))',
  'hsl(var(--chart-3))',
  'hsl(var(--chart-4))'
];

export default function DashboardPage() {
  const lowStockCount = useMemo(() => MOCK_PRODUCTS.filter(p => p.stock <= p.minStockLevel).length, []);
  const pendingOrdersCount = useMemo(() => MOCK_ORDERS.filter(o => o.status === 'Pending').length, []);
  const pendingExpensesCount = useMemo(() => MOCK_EXPENSES.filter(e => e.status === 'Pending').length, []);
  const totalPendingExpenseAmount = useMemo(() => MOCK_EXPENSES.filter(e => e.status === 'Pending').reduce((sum, e) => sum + e.amount, 0), []);

  return (
    <div className="space-y-8 p-6 pb-24 h-full overflow-y-auto bg-muted/20 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="animate-in slide-in-from-left duration-700">
          <h1 className="text-3xl font-headline font-bold text-primary">Supermarket Control Center</h1>
          <p className="text-muted-foreground font-body">Real-time performance analytics and operational overview.</p>
        </div>
        <div className="flex gap-2 animate-in slide-in-from-right duration-700">
          <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 px-3 py-1">
            <span className="relative flex h-2 w-2 mr-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Live System Monitoring
          </Badge>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { icon: Package, label: 'Inventory Alert', msg: `${lowStockCount} items below threshold`, color: 'border-l-destructive', bg: 'bg-destructive/10', text: 'text-destructive', href: '/dashboard/products' },
          { icon: Receipt, label: 'Payment Alert', msg: `${pendingExpensesCount} unpaid invoices (₦${totalPendingExpenseAmount.toLocaleString()})`, color: 'border-l-yellow-500', bg: 'bg-yellow-100', text: 'text-yellow-600', href: '/dashboard/expenses' },
          { icon: Bell, label: 'Order Queue', msg: `${pendingOrdersCount} pending customer orders`, color: 'border-l-blue-500', bg: 'bg-blue-50', text: 'text-blue-600', href: '/dashboard/orders' },
        ].map((alert, idx) => (
          <Card key={idx} className={`bg-white border-l-4 ${alert.color} shadow-sm hover:translate-y-[-4px] transition-all duration-300 animate-in fade-in slide-in-from-bottom duration-500`} style={{ animationDelay: `${idx * 100}ms` }}>
            <CardContent className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`p-2 ${alert.bg} ${alert.text} rounded-lg`}>
                  <alert.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{alert.label}</p>
                  <p className="text-sm font-bold">{alert.msg}</p>
                </div>
              </div>
              <Link href={alert.href}>
                <Button size="sm" variant="ghost" className="h-8 w-8 p-0 hover:bg-muted">
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>

      <StatsGrid metrics={dashboardMetrics} />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="bg-white border-none shadow-sm animate-in zoom-in-95 duration-700 hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="text-lg font-bold">Revenue & Profit Growth</CardTitle>
            <CardDescription>Daily financial performance for the current week.</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} tickFormatter={(val) => `₦${val/1000}k`} />
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Legend />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  name="Revenue" 
                  stroke="hsl(var(--primary))" 
                  fillOpacity={1} 
                  fill="url(#colorRevenue)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="profit" 
                  name="Net Profit" 
                  stroke="hsl(var(--secondary))" 
                  fillOpacity={0.3} 
                  fill="hsl(var(--secondary))" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-white border-none shadow-sm animate-in zoom-in-95 duration-700 hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="text-lg font-bold">Sales Volume</CardTitle>
            <CardDescription>Number of completed orders per day.</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesVolumeData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{fill: 'hsl(var(--muted))', opacity: 0.4}}
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Bar 
                  dataKey="orders" 
                  name="Total Orders" 
                  fill="hsl(var(--secondary))" 
                  radius={[4, 4, 0, 0]} 
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-7">
        <Card className="lg:col-span-3 bg-white border-none shadow-sm animate-in slide-in-from-left duration-700 hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="text-lg font-bold">Inventory Distribution</CardTitle>
            <CardDescription>Stock levels across major categories.</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px]">
            {INVENTORY_DISTRIBUTION.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={INVENTORY_DISTRIBUTION}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {INVENTORY_DISTRIBUTION.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-muted-foreground opacity-50 space-y-2">
                <Package className="h-12 w-12" />
                <p>No inventory data yet</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-4 bg-white border-none shadow-sm animate-in slide-in-from-right duration-700 hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="text-lg font-bold">System Event Log</CardTitle>
            <CardDescription>Recent automated audit and inventory events.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="py-12 text-center border-2 border-dashed rounded-xl bg-muted/20 opacity-60">
                <Sparkles className="h-8 w-8 mx-auto mb-2 text-primary" />
                <p className="text-sm font-bold text-muted-foreground">New events will appear here as the system runs.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
