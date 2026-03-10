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
import { AlertTriangle, Bell, CheckCircle2, Package, Receipt, ArrowRight, TrendingDown } from "lucide-react";
import Link from "next/link";

const revenueData = [
  { name: 'Mon', revenue: 4000, profit: 2400 },
  { name: 'Tue', revenue: 3000, profit: 1398 },
  { name: 'Wed', revenue: 9000, profit: 6800 },
  { name: 'Thu', revenue: 2780, profit: 1908 },
  { name: 'Fri', revenue: 1890, profit: 1200 },
  { name: 'Sat', revenue: 5390, profit: 3800 },
  { name: 'Sun', revenue: 3490, profit: 2300 },
];

const salesVolumeData = [
  { name: 'Mon', orders: 120 },
  { name: 'Tue', orders: 98 },
  { name: 'Wed', orders: 250 },
  { name: 'Thu', orders: 110 },
  { name: 'Fri', orders: 85 },
  { name: 'Sat', orders: 210 },
  { name: 'Sun', orders: 145 },
];

const profitExpenseData = [
  { name: 'Week 1', profit: 15400, expenses: 8200 },
  { name: 'Week 2', profit: 12100, expenses: 7900 },
  { name: 'Week 3', profit: 18900, expenses: 9100 },
  { name: 'Week 4', profit: 16500, expenses: 8800 },
];

const dashboardMetrics: FinancialMetric[] = [
  { label: 'Total Sales Today', value: 1245.00, change: 5.2, type: 'currency' },
  { label: 'Revenue This Month', value: 45231.89, change: 20.1, type: 'currency' },
  { label: 'Expenses', value: 12234.50, change: -19, type: 'currency' },
  { label: 'Net Profit', value: 32997.39, change: 12.2, type: 'currency' },
  { label: 'Taxable Income', value: 25000.00, change: 8.5, type: 'currency' },
  { label: 'Low Stock Alerts', value: 12, change: -2, type: 'number' },
  { label: 'Customer Growth', value: 145, change: 10.4, type: 'number' },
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
    <div className="space-y-8 p-6 pb-24 h-full overflow-y-auto bg-muted/20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold text-primary">Supermarket Control Center</h1>
          <p className="text-muted-foreground font-body">Real-time performance analytics and operational overview.</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 px-3 py-1">
            <span className="relative flex h-2 w-2 mr-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Live System Monitoring
          </Badge>
        </div>
      </div>

      {/* Critical Alerts Bar */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-white border-l-4 border-l-destructive shadow-sm">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-destructive/10 text-destructive rounded-lg">
                <Package className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Inventory Alert</p>
                <p className="text-sm font-bold">{lowStockCount} items below threshold</p>
              </div>
            </div>
            <Link href="/dashboard/products">
              <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="bg-white border-l-4 border-l-yellow-500 shadow-sm">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-yellow-100 text-yellow-600 rounded-lg">
                <Receipt className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Payment Alert</p>
                <p className="text-sm font-bold">{pendingExpensesCount} unpaid invoices (${totalPendingExpenseAmount.toFixed(2)})</p>
              </div>
            </div>
            <Link href="/dashboard/expenses">
              <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="bg-white border-l-4 border-l-blue-500 shadow-sm">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                <Bell className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Order Queue</p>
                <p className="text-sm font-bold">{pendingOrdersCount} pending customer orders</p>
              </div>
            </div>
            <Link href="/dashboard/orders">
              <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      <StatsGrid metrics={dashboardMetrics} />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Revenue Chart */}
        <Card className="bg-white border-none shadow-sm">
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
                <YAxis axisLine={false} tickLine={false} />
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

        {/* Sales Volume Chart */}
        <Card className="bg-white border-none shadow-sm">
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
        {/* Inventory Distribution */}
        <Card className="lg:col-span-3 bg-white border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-bold">Inventory Distribution</CardTitle>
            <CardDescription>Stock levels across major categories.</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px]">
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
          </CardContent>
        </Card>

        {/* Recent Notifications Table */}
        <Card className="lg:col-span-4 bg-white border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-bold">System Event Log</CardTitle>
            <CardDescription>Recent automated audit and inventory events.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { type: 'Critical', msg: 'Eco-Friendly Dish Soap hit critical threshold (8 left)', time: '10m ago', icon: AlertTriangle, color: 'text-destructive' },
                { type: 'Pending', msg: 'New large-volume order ORD-1003 received', time: '45m ago', icon: Receipt, color: 'text-blue-500' },
                { type: 'Success', msg: 'Monthly payroll for March processed', time: '2h ago', icon: CheckCircle2, color: 'text-green-500' },
                { type: 'Warning', msg: 'Electricity bill payment is due in 2 days', time: '5h ago', icon: AlertTriangle, color: 'text-yellow-500' },
                { type: 'Audit', msg: 'VAT collection report for Q4 generated', time: '1d ago', icon: TrendingDown, color: 'text-primary' },
              ].map((log, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-transparent hover:border-primary/10 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-full bg-white shadow-sm ${log.color}`}>
                      <log.icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{log.msg}</p>
                      <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-tighter">{log.type} • {log.time}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <ArrowRight className="h-3 w-3" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
