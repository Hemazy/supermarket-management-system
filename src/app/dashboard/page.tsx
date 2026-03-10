"use client"

import { useMemo } from "react";
import { StatsGrid } from "@/components/dashboard/stats-grid";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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
  Legend
} from "recharts";
import { Bell, Package, Receipt, ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { useFirestore, useCollection } from "@/firebase";
import { collection } from "firebase/firestore";
import { Product, Order, Expense, FinancialMetric } from "@/lib/types";
import { Button } from "@/components/ui/button";

const CHART_COLORS = [
  'hsl(var(--chart-1))',
  'hsl(var(--chart-2))',
  'hsl(var(--chart-3))',
  'hsl(var(--chart-4))'
];

export default function DashboardPage() {
  const firestore = useFirestore();
  const productsQuery = useMemo(() => firestore ? collection(firestore, 'products') : null, [firestore]);
  const ordersQuery = useMemo(() => firestore ? collection(firestore, 'orders') : null, [firestore]);
  const expensesQuery = useMemo(() => firestore ? collection(firestore, 'expenses') : null, [firestore]);

  const { data: products } = useCollection<Product>(productsQuery);
  const { data: orders } = useCollection<Order>(ordersQuery);
  const { data: expenses } = useCollection<Expense>(expensesQuery);

  const lowStockCount = useMemo(() => products?.filter(p => p.stock <= p.minStockLevel).length || 0, [products]);
  const pendingOrdersCount = useMemo(() => orders?.filter(o => o.status === 'Pending').length || 0, [orders]);
  const pendingExpensesCount = useMemo(() => expenses?.filter(e => e.status === 'Pending').length || 0, [expenses]);
  const totalPendingExpenseAmount = useMemo(() => expenses?.filter(e => e.status === 'Pending').reduce((sum, e) => sum + e.amount, 0) || 0, [expenses]);

  const metrics: FinancialMetric[] = useMemo(() => {
    const totalSalesToday = orders?.filter(o => {
      const today = new Date().toISOString().split('T')[0];
      return o.createdAt.split('T')[0] === today;
    }).reduce((sum, o) => sum + o.totalAmount, 0) || 0;

    const totalRevenueMonth = orders?.reduce((sum, o) => sum + o.totalAmount, 0) || 0;
    const totalExpenses = expenses?.reduce((sum, e) => sum + e.amount, 0) || 0;
    const netProfit = totalRevenueMonth - totalExpenses;

    return [
      { label: 'Total Sales Today', value: totalSalesToday, change: 0, type: 'currency' },
      { label: 'Revenue This Month', value: totalRevenueMonth, change: 0, type: 'currency' },
      { label: 'Expenses', value: totalExpenses, change: 0, type: 'currency' },
      { label: 'Net Profit', value: netProfit, change: 0, type: 'currency' },
      { label: 'Low Stock Alerts', value: lowStockCount, change: 0, type: 'number' },
      { label: 'Orders', value: orders?.length || 0, change: 0, type: 'number' },
    ];
  }, [orders, expenses, lowStockCount]);

  const inventoryDistribution = useMemo(() => {
    if (!products) return [];
    const categories: Record<string, number> = {};
    products.forEach(p => {
      categories[p.category] = (categories[p.category] || 0) + 1;
    });
    return Object.entries(categories).map(([name, value]) => ({ name, value }));
  }, [products]);

  return (
    <div className="space-y-8 p-6 pb-24 h-full overflow-y-auto bg-muted/20 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="animate-in slide-in-from-left duration-700">
          <h1 className="text-3xl font-headline font-bold text-primary">Supermarket Control Center</h1>
          <p className="text-muted-foreground font-body">Real-time performance analytics and operational overview.</p>
        </div>
        <div className="flex gap-2 animate-in slide-in-from-right duration-700">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full border bg-background text-primary text-xs font-bold">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            System Live
          </div>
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

      <StatsGrid metrics={metrics} />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="bg-white border-none shadow-sm animate-in zoom-in-95 duration-700 hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="text-lg font-bold">Inventory Distribution</CardTitle>
            <CardDescription>Stock diversity across major departments.</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px]">
            {inventoryDistribution.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={inventoryDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {inventoryDistribution.map((entry, index) => (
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
                <p>Add products to see distribution</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="bg-white border-none shadow-sm animate-in zoom-in-95 duration-700 hover:shadow-md transition-shadow">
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
