
"use client"

import { useSession } from "@/lib/store";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { 
  LayoutDashboard, 
  Package, 
  ClipboardList, 
  Settings, 
  Store,
  BarChart3,
  Users,
  LogOut,
  Bell,
  Receipt,
  Truck,
  ShieldAlert
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { 
  Sidebar, 
  SidebarContent, 
  SidebarFooter, 
  SidebarHeader, 
  SidebarMenu, 
  SidebarMenuButton, 
  SidebarMenuItem, 
  SidebarProvider, 
  SidebarInset,
  SidebarTrigger,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarSeparator
} from "@/components/ui/sidebar";
import { useFirestore, useCollection, useDoc } from "@/firebase";
import { collection, doc } from "firebase/firestore";
import { Product, Order, Expense } from "@/lib/types";
import { toast } from "@/hooks/use-toast";

const DISMISSED_COUNT_KEY = 'marketflow_dismissed_notifications';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { logout } = useSession();
  const router = useRouter();
  const firestore = useFirestore();

  const productsQuery = useMemo(() => firestore ? collection(firestore, 'products') : null, [firestore]);
  const ordersQuery = useMemo(() => firestore ? collection(firestore, 'orders') : null, [firestore]);
  const expensesQuery = useMemo(() => firestore ? collection(firestore, 'expenses') : null, [firestore]);
  const settingsRef = useMemo(() => firestore ? doc(firestore, 'settings', 'global') : null, [firestore]);

  const { data: products } = useCollection<Product>(productsQuery);
  const { data: orders } = useCollection<Order>(ordersQuery);
  const { data: expenses } = useCollection<Expense>(expensesQuery);
  const { data: settings } = useDoc<any>(settingsRef);

  const [dismissedCount, setDismissedCount] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem(DISMISSED_COUNT_KEY);
    if (saved) setDismissedCount(parseInt(saved));
  }, []);

  useEffect(() => {
    if (settings?.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings?.theme]);

  const alertCount = useMemo(() => {
    if (!products || !orders || !expenses) return 0;
    
    const lowStock = products.filter(p => p.stock <= (p.minStockLevel || 10)).length;
    const pendingOrders = orders.filter(o => o.status === 'Pending').length;
    const pendingExpenses = expenses.filter(e => e.status === 'Pending').length;
    
    const totalCurrentAlerts = lowStock + pendingOrders + pendingExpenses;
    return Math.max(0, totalCurrentAlerts - dismissedCount);
  }, [products, orders, expenses, dismissedCount]);

  const navigation = [
    { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Products', href: '/dashboard/products', icon: Package },
    { name: 'Orders', href: '/dashboard/orders', icon: ClipboardList },
    { name: 'Procurement', href: '/dashboard/procurement', icon: Truck },
    { name: 'Expenses', href: '/dashboard/expenses', icon: Receipt },
    { name: 'Analytics', href: '/dashboard/analytics', icon: BarChart3 },
    { name: 'Staff', href: '/dashboard/staff', icon: Users },
  ];

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  const handleClearNotifications = () => {
    if (alertCount > 0) {
      const newDismissedCount = dismissedCount + alertCount;
      setDismissedCount(newDismissedCount);
      localStorage.setItem(DISMISSED_COUNT_KEY, newDismissedCount.toString());
      toast({
        title: "Notifications Acknowledged",
        description: "Dashboard alert view has been cleared.",
      });
    }
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-muted/40 w-full animate-in fade-in duration-500">
        <Sidebar>
          <SidebarHeader className="h-16 flex items-center px-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-primary p-1.5 rounded-lg group-hover:rotate-12 transition-transform shadow-md">
                <Store className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-lg font-headline font-bold text-primary tracking-tight">
                {settings?.businessName || 'MarketFlow'}
              </span>
            </Link>
          </SidebarHeader>
          <SidebarSeparator />
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground opacity-60">Control Center</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {navigation.map((item) => (
                    <SidebarMenuItem key={item.name}>
                      <SidebarMenuButton asChild tooltip={item.name} className="hover:bg-primary/5 hover:text-primary transition-all">
                        <Link href={item.href}>
                          <item.icon />
                          <span className="font-semibold">{item.name}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter className="border-t bg-muted/10">
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild className="hover:bg-primary/5 hover:text-primary transition-all">
                  <Link href="/dashboard/settings">
                    <Settings />
                    <span className="font-semibold">Settings</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton onClick={handleLogout} className="text-destructive hover:text-destructive hover:bg-destructive/5 transition-all">
                  <LogOut />
                  <span className="font-semibold">Logout</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset className="flex flex-col">
          <header className="h-16 flex items-center justify-between px-6 border-b bg-background shadow-sm relative z-50">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="hover:bg-muted transition-colors" />
              <Separator orientation="vertical" className="h-4" />
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-bold text-primary">Admin Portal</h2>
                <Badge variant="outline" className="text-[9px] uppercase tracking-tighter bg-primary/5 text-primary border-primary/10">v4.3 Fiscal</Badge>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                size="icon" 
                className="relative hover:bg-muted transition-all active:scale-95"
                onClick={handleClearNotifications}
              >
                <Bell className="h-5 w-5" />
                {alertCount > 0 && (
                  <span className="absolute top-2 right-2 h-4 w-4 bg-destructive text-[9px] text-white rounded-full border-2 border-background flex items-center justify-center font-black animate-pulse shadow-lg">
                    {alertCount}
                  </span>
                )}
              </Button>
              <div className="flex items-center gap-3 border-l pl-4 hover:opacity-80 transition-opacity cursor-pointer">
                <div className="flex flex-col items-end">
                  <span className="text-sm font-black text-foreground tracking-tight">{settings?.adminName || 'System Admin'}</span>
                  <span className="text-[10px] text-primary font-bold uppercase tracking-widest">{settings?.businessName || 'MarketFlow'}</span>
                </div>
                <div className="h-9 w-9 rounded-xl bg-primary/10 border-2 border-primary/20 flex items-center justify-center text-primary font-black shadow-inner">
                  {(settings?.adminName || 'A')[0]}
                </div>
              </div>
            </div>
          </header>
          <main className="p-0 h-[calc(100vh-64px)] overflow-hidden bg-muted/20">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
