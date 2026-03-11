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

export default function DashboardPage() {
  const firestore = useFirestore();
  const productsQuery = useMemo(() => firestore ? collection(firestore, 'products') : null, [firestore]);
  const ordersQuery = useMemo(() => firestore ? collection(firestore, 'orders') : null, [firestore]);
  const expensesQuery = useMemo(() => firestore ? collection(firestore, 'expenses') : null, [firestore]);

  const { data: products, loading: pLoading } = useCollection<Product>(productsQuery);
  const { data: orders, loading: oLoading } = useCollection<Order>(ordersQuery);
  const { data: expenses, loading: eLoading } = useCollection<Expense>(expensesQuery);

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

    return [
      { label: 'Total Sales Today', value: totalSalesToday, change: 8.2, type: 'currency' },
      { label: 'Revenue This Month', value: totalRevenueMonth, change: 12.5, type: 'currency' },
      { label: 'Expenses', value: totalExpenses, change: -2.4, type: 'currency' },
      { label: 'Net Profit', value: netProfit, change: 15.1, type: 'currency' },
      { label: 'Replenishment Needs', value: lowStockProducts.length, change: 0, type: 'number' },
      { label: 'Total Orders', value: orders?.length || 0, change: 5.4, type: 'number' },
    ];
  }, [orders, expenses, lowStockProducts]);

  const isDatabaseEmpty = useMemo(() => {
    return !pLoading && !oLoading && !eLoading && 
           (!products || products.length === 0) && 
           (!orders || orders.length === 0) && 
           (!expenses || expenses.length === 0);
  }, [products, orders, expenses, pLoading, oLoading, eLoading]);

  const seedDemoData = async () => {
    if (!firestore) return;
    setSeeding(true);
    
    try {
      // 1. Seed Global Settings
      const settingsRef = doc(firestore, 'settings', 'global');
      await setDoc(settingsRef, {
        adminName: "Adebayo Ogunlesi",
        businessName: "MarketFlow Lekki",
        currency: "NGN",
        vatRate: "15.0",
        tin: "TIN-99228811-001",
        smeTaxTier: "Small",
        replenishmentBuffer: 15
      });

      // 2. Seed Products
      const productsData = [
        { name: "Premium Basmati Rice (5kg)", category: "Groceries", price: 12500, costPrice: 9800, stock: 45, minStockLevel: 10, description: "High-quality long grain rice.", image: "https://picsum.photos/seed/rice/400/400" },
        { name: "Whole Milk 1L", category: "Beverages", price: 1200, costPrice: 850, stock: 8, minStockLevel: 15, description: "Fresh farm whole milk.", image: "https://picsum.photos/seed/milk/400/400" },
        { name: "Dishwashing Liquid", category: "Household items", price: 2100, costPrice: 1400, stock: 25, minStockLevel: 5, description: "Tough on grease, gentle on hands.", image: "https://picsum.photos/seed/soap/400/400" },
        { name: "Oatmeal Cookies", category: "Snacks", price: 1800, costPrice: 1100, stock: 12, minStockLevel: 10, description: "Healthy and crunchy oatmeal snack.", image: "https://picsum.photos/seed/cookies/400/400" },
        { name: "Fresh Baguette", category: "Groceries", price: 850, costPrice: 400, stock: 15, minStockLevel: 20, description: "Daily baked artisanal bread.", image: "https://picsum.photos/seed/bread/400/400" },
      ];
      for (const p of productsData) {
        await addDoc(collection(firestore, 'products'), p);
      }

      // 3. Seed Staff
      const staffData = [
        { name: "Adebayo Ogunlesi", email: "adebayo@marketflow.com", role: "Admin", status: "Active", joinedDate: new Date().toISOString() },
        { name: "Chidi Okafor", email: "chidi@marketflow.com", role: "Cashier", status: "Active", joinedDate: new Date().toISOString() },
        { name: "Fatima Yusuf", email: "fatima@marketflow.com", role: "Manager", status: "Active", joinedDate: new Date().toISOString() },
      ];
      for (const s of staffData) {
        await addDoc(collection(firestore, 'staff'), s);
      }

      // 4. Seed Expenses
      const expensesData = [
        { title: "Monthly Rent", amount: 250000, category: "Utilities", date: new Date().toISOString().split('T')[0], status: "Paid", description: "Store space rental" },
        { title: "Staff Salaries", amount: 450000, category: "Salaries", date: new Date().toISOString().split('T')[0], status: "Pending", description: "Monthly payroll" },
        { title: "Packaging Supplies", amount: 45000, category: "Packaging", date: new Date().toISOString().split('T')[0], status: "Paid", description: "Biodegradable bags" },
      ];
      for (const e of expensesData) {
        await addDoc(collection(firestore, 'expenses'), e);
      }

      // 5. Seed Purchases (Procurement)
      const purchasesData = [
        { supplierName: "Unilever PLC", invoiceNumber: "INV-WH-001", items: [{ name: "Soap & Cleaners", quantity: 100, costPrice: 500 }], totalCost: 50000, date: new Date().toISOString().split('T')[0], status: "Received" },
        { supplierName: "Dangote Group", invoiceNumber: "INV-WH-002", items: [{ name: "Sugar & Salt", quantity: 200, costPrice: 350 }], totalCost: 70000, date: new Date().toISOString().split('T')[0], status: "Received" },
      ];
      for (const pur of purchasesData) {
        await addDoc(collection(firestore, 'purchases'), pur);
      }

      // 6. Seed Orders
      const ordersData = [
        { 
          customerName: "Jane Doe", 
          items: [{ name: "Premium Basmati Rice (5kg)", quantity: 1, price: 12500 }], 
          subtotal: 12500, 
          vat: 1875, 
          totalAmount: 14375, 
          status: "Completed", 
          paymentMethod: "Card", 
          createdAt: new Date().toISOString() 
        },
        { 
          customerName: "Walk-in Customer", 
          items: [{ name: "Whole Milk 1L", quantity: 2, price: 1200 }, { name: "Oatmeal Cookies", quantity: 1, price: 1800 }], 
          subtotal: 4200, 
          vat: 630, 
          totalAmount: 4830, 
          status: "Completed", 
          paymentMethod: "Cash", 
          createdAt: new Date().toISOString() 
        },
      ];
      for (const o of ordersData) {
        await addDoc(collection(firestore, 'orders'), o);
      }

      toast({
        title: "Demo Database Initialized",
        description: "Full suite of supermarket samples (Products, Staff, Expenses, Orders, Procurement) has been provisioned.",
      });
    } catch (e) {
      toast({
        title: "Initialization Error",
        description: "Could not reach Firestore. Please ensure the service is enabled in your console.",
        variant: "destructive"
      });
    } finally {
      setSeeding(false);
    }
  };

  return (
    <div className="space-y-8 p-6 pb-24 h-full overflow-y-auto bg-muted/20 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold text-primary tracking-tight">Supermarket Control Center</h1>
          <p className="text-muted-foreground font-body">Integrated inventory monitoring and operational management.</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 rounded-full border bg-background text-primary text-xs font-bold shadow-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          System Live
        </div>
      </div>

      {isDatabaseEmpty && !pLoading && (
        <Card className="bg-primary/5 border-primary/20 border-dashed border-2 shadow-none animate-in zoom-in-95 duration-700">
          <CardContent className="p-12 flex flex-col items-center text-center space-y-6">
            <div className="p-6 bg-primary/10 rounded-full text-primary">
              <Sparkles className="h-12 w-12" />
            </div>
            <div className="max-w-md space-y-2">
              <h2 className="text-2xl font-bold font-headline">Ready for the Full Experience?</h2>
              <p className="text-muted-foreground">
                Your system is connected and ready. We can instantly populate your database with realistic products, staff, and financial records for a complete tour.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button 
                onClick={seedDemoData} 
                disabled={seeding} 
                size="lg" 
                className="gap-2 font-black shadow-xl min-w-[200px]"
              >
                {seeding ? <Loader2 className="h-5 w-5 animate-spin" /> : <Database className="h-5 w-5" />}
                {seeding ? "Initializing Samples..." : "Initialize All Demo Data"}
              </Button>
              <Link href="/dashboard/products">
                <Button variant="outline" size="lg" className="font-bold">
                  Add Manually
                </Button>
              </Link>
            </div>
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
        <Card className="bg-white border-none shadow-sm hover:shadow-md transition-shadow">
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
              <div className="py-12 text-center text-muted-foreground italic border border-dashed rounded-lg">
                All inventory levels are currently stable.
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="bg-white border-none shadow-sm hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="text-lg font-bold">Recent System Events</CardTitle>
            <CardDescription>Automated replenishment triggers and compliance logs.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="py-12 text-center border-2 border-dashed rounded-xl bg-muted/20 opacity-60">
                <Sparkles className="h-8 w-8 mx-auto mb-2 text-primary" />
                <p className="text-sm font-bold text-muted-foreground">Audit and restocking logs will populate here.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
