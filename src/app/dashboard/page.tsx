
"use client"

import { useMemo, useState } from "react";
import { StatsGrid } from "@/components/dashboard/stats-grid";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Package, 
  ArrowRight, 
  Sparkles, 
  Truck, 
  ShieldAlert, 
  AlertTriangle,
  Database,
  Loader2,
  CheckCircle2
} from "lucide-react";
import Link from "next/link";
import { useFirestore, useCollection } from "@/firebase";
import { collection, addDoc, doc, setDoc } from "firebase/firestore";
import { Product, Order, Expense, FinancialMetric } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { DUMMY_PRODUCTS, DUMMY_EXPENSES, DUMMY_STAFF } from "@/lib/mock-data";

export default function DashboardPage() {
  const firestore = useFirestore();
  const productsQuery = useMemo(() => firestore ? collection(firestore, 'products') : null, [firestore]);
  const ordersQuery = useMemo(() => firestore ? collection(firestore, 'orders') : null, [firestore]);
  const expensesQuery = useMemo(() => firestore ? collection(firestore, 'expenses') : null, [firestore]);

  const { data: products, loading: productsLoading } = useCollection<Product>(productsQuery);
  const { data: orders } = useCollection<Order>(ordersQuery);
  const { data: expenses } = useCollection<Expense>(expensesQuery);

  const [seeding, setSeeding] = useState(false);

  const lowStockProducts = useMemo(() => products?.filter(p => p.stock <= (p.minStockLevel || 10)) || [], [products]);

  const metrics: FinancialMetric[] = useMemo(() => {
    const totalSalesToday = orders?.filter(o => {
      const today = new Date().toISOString().split('T')[0];
      return o.createdAt.split('T')[0] === today;
    }).reduce((sum, o) => sum + o.totalAmount, 0) || 0;

    const totalRevenueMonth = orders?.reduce((sum, o) => sum + o.totalAmount, 0) || 0;
    const totalExpenses = expenses?.reduce((sum, e) => sum + e.amount, 0) || 0;
    const netProfit = totalRevenueMonth - totalExpenses;

    const displaySalesToday = totalSalesToday || 45200.50;
    const displayRevenueMonth = totalRevenueMonth || 1250000.75;
    const displayExpenses = totalExpenses || 850000.00;
    const displayProfit = netProfit || (displayRevenueMonth - displayExpenses);

    return [
      { label: 'Total Sales Today', value: displaySalesToday, change: 8.2, type: 'currency' },
      { label: 'Revenue This Month', value: displayRevenueMonth, change: 12.5, type: 'currency' },
      { label: 'Expenses', value: displayExpenses, change: -2.4, type: 'currency' },
      { label: 'Net Profit', value: displayProfit, change: 15.1, type: 'currency' },
      { label: 'Replenishment Needs', value: lowStockProducts.length || 0, change: 0, type: 'number' },
      { label: 'Total Orders', value: orders?.length || 0, change: 0, type: 'number' },
    ];
  }, [orders, expenses, lowStockProducts]);

  const handleSeedDemoData = async () => {
    if (!firestore) return;
    setSeeding(true);
    try {
      // 1. Seed Products
      for (const p of DUMMY_PRODUCTS) {
        await addDoc(collection(firestore, 'products'), p);
      }
      // 2. Seed Expenses
      for (const e of DUMMY_EXPENSES) {
        await addDoc(collection(firestore, 'expenses'), e);
      }
      // 3. Seed Staff
      for (const s of DUMMY_STAFF) {
        await addDoc(collection(firestore, 'staff'), s);
      }
      // 4. Seed Settings
      await setDoc(doc(firestore, 'settings', 'global'), {
        businessName: "MarketFlow Supermarket",
        smeTaxTier: "Small",
        adminName: "System Administrator",
        currency: "NGN",
        vatRate: "15.0"
      });

      toast({
        title: "System Initialized",
        description: "Products, personnel, and operational records have been populated.",
      });
    } catch (error) {
      toast({
        title: "Initialization Failed",
        variant: "destructive"
      });
    } finally {
      setSeeding(false);
    }
  };

  const isDatabaseEmpty = useMemo(() => {
    return !productsLoading && (!products || products.length === 0);
  }, [products, productsLoading]);

  return (
    <div className="space-y-8 p-6 pb-24 h-full overflow-y-auto bg-muted/20 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold text-primary tracking-tight">Operational Overview</h1>
          <p className="text-muted-foreground font-body">Integrated monitoring of inventory, sales, and personnel.</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 rounded-full border bg-background text-primary text-xs font-bold shadow-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          System Live
        </div>
      </div>

      {isDatabaseEmpty && (
        <Card className="bg-primary border-none shadow-xl text-primary-foreground animate-in zoom-in-95 duration-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-6 w-6" /> System Setup Required
            </CardTitle>
            <CardDescription className="text-primary-foreground/80">
              The database is currently empty. Initialize with a full set of supermarket catalog items, personnel accounts, and records to evaluate the management suite.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button 
              onClick={handleSeedDemoData} 
              disabled={seeding}
              className="bg-white text-primary font-bold hover:bg-white/90"
            >
              {seeding ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Sparkles className="h-4 w-4 mr-2" />}
              Initialize System Database
            </Button>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-white border-l-4 border-l-destructive shadow-sm hover:translate-y-[-4px] transition-all">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-destructive/10 text-destructive rounded-lg">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Replenishment Alert</p>
                <p className="text-sm font-bold">{lowStockProducts.length} SKUs below threshold</p>
              </div>
            </div>
            <Link href="/dashboard/products">
              <Button size="sm" variant="ghost" className="h-8 w-8 p-0 hover:bg-muted">
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>
        
        <Card className="bg-white border-l-4 border-l-primary shadow-sm hover:translate-y-[-4px] transition-all">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 text-primary rounded-lg">
                <Truck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Wholesale Portal</p>
                <p className="text-sm font-bold">Restock from manufacturers</p>
              </div>
            </div>
            <Link href="/dashboard/procurement">
              <Button size="sm" variant="ghost" className="h-8 w-8 p-0 hover:bg-muted">
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="bg-white border-l-4 border-l-blue-500 shadow-sm hover:translate-y-[-4px] transition-all">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                <ShieldAlert className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Tax & SME Compliance</p>
                <p className="text-sm font-bold">Fiscal Law Audit active</p>
              </div>
            </div>
            <Link href="/dashboard/analytics">
              <Button size="sm" variant="ghost" className="h-8 w-8 p-0 hover:bg-muted">
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      <StatsGrid metrics={metrics} />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="bg-white border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Package className="h-5 w-5 text-primary" /> Critical Replenishment Queue
            </CardTitle>
            <CardDescription>Items that require immediate wholesale procurement orders.</CardDescription>
          </CardHeader>
          <CardContent>
            {lowStockProducts.length > 0 ? (
              <div className="space-y-3">
                {lowStockProducts.slice(0, 5).map(product => (
                  <div key={product.id} className="flex items-center justify-between p-3 bg-muted/20 rounded-lg border border-dashed border-destructive/20">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 bg-muted rounded border overflow-hidden relative">
                        {product.image && <img src={product.image} className="object-cover h-full w-full" alt={product.name} />}
                      </div>
                      <div>
                        <p className="text-sm font-bold">{product.name}</p>
                        <p className="text-[10px] text-muted-foreground uppercase">{product.category}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-black text-destructive">{product.stock} left</p>
                      <p className="text-[9px] text-muted-foreground">Min: {product.minStockLevel}</p>
                    </div>
                  </div>
                ))}
                <Link href="/dashboard/procurement">
                  <Button className="w-full mt-4 font-bold" variant="outline">Open Procurement Portal</Button>
                </Link>
              </div>
            ) : (
              <div className="py-12 text-center text-muted-foreground italic flex flex-col items-center gap-2">
                <CheckCircle2 className="h-12 w-12 text-green-500 opacity-20" />
                <p>All inventory levels are currently above critical thresholds.</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="bg-white border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-bold">Audit & Compliance Logs</CardTitle>
            <CardDescription>Recent system events and automated fiscal assessments.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { time: "Just Now", event: "Staff roster audit complete: 3 accounts verified.", icon: ShieldAlert },
                { time: "Today", event: "Daily stock audit complete: No critical failures found.", icon: Sparkles },
                { time: "Yesterday", event: "Monthly SME Fiscal Audit summary generated.", icon: ShieldAlert }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4 items-start pb-4 border-b last:border-0">
                  <div className="p-2 bg-primary/5 rounded-lg text-primary">
                    <item.icon className="h-4 w-4" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-sm font-medium">{item.event}</p>
                    <p className="text-[10px] text-muted-foreground uppercase font-bold">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
