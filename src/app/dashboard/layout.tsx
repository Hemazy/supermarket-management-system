"use client"

import { useSession } from "@/lib/store";
import { useRouter } from "next/navigation";
import { useEffect, useMemo } from "react";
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
  MonitorSmartphone,
  Receipt
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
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
import { MOCK_PRODUCTS, MOCK_ORDERS, MOCK_EXPENSES } from "@/lib/mock-data";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, logout, isAuthenticated } = useSession();
  const router = useRouter();

  useEffect(() => {
    // Note: in a real app, check auth here. 
  }, [isAuthenticated, router]);

  const alertCount = useMemo(() => {
    const lowStock = MOCK_PRODUCTS.filter(p => p.stock <= p.minStockLevel).length;
    const pendingOrders = MOCK_ORDERS.filter(o => o.status === 'Pending').length;
    const pendingExpenses = MOCK_EXPENSES.filter(e => e.status === 'Pending').length;
    return lowStock + pendingOrders + pendingExpenses;
  }, []);

  const navigation = [
    { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
    { name: 'POS System', href: '/dashboard/pos', icon: MonitorSmartphone },
    { name: 'Products', href: '/dashboard/products', icon: Package },
    { name: 'Orders', href: '/dashboard/orders', icon: ClipboardList },
    { name: 'Expenses', href: '/dashboard/expenses', icon: Receipt },
    { name: 'Analytics', href: '/dashboard/analytics', icon: BarChart3 },
    { name: 'Staff', href: '/dashboard/staff', icon: Users, hidden: user?.role !== 'Admin' },
  ];

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-muted/40 w-full">
        <Sidebar>
          <SidebarHeader className="h-16 flex items-center px-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-primary p-1 rounded">
                <Store className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-lg font-headline font-bold text-primary">MarketFlow</span>
            </Link>
          </SidebarHeader>
          <SidebarSeparator />
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Management</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {navigation.filter(item => !item.hidden).map((item) => (
                    <SidebarMenuItem key={item.name}>
                      <SidebarMenuButton asChild tooltip={item.name}>
                        <Link href={item.href}>
                          <item.icon />
                          <span>{item.name}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/dashboard/settings">
                    <Settings />
                    <span>Settings</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton onClick={logout} className="text-destructive hover:text-destructive">
                  <LogOut />
                  <span>Logout</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset className="flex flex-col">
          <header className="h-16 flex items-center justify-between px-6 border-b bg-background">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <Separator orientation="vertical" className="h-4" />
              <h2 className="text-sm font-medium text-muted-foreground">Admin Portal / {user?.role}</h2>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                {alertCount > 0 && (
                  <span className="absolute top-2 right-2 h-4 w-4 bg-destructive text-[10px] text-white rounded-full border-2 border-background flex items-center justify-center font-bold">
                    {alertCount}
                  </span>
                )}
              </Button>
              <div className="flex items-center gap-2 border-l pl-4">
                <div className="flex flex-col items-end">
                  <span className="text-sm font-semibold">{user?.name}</span>
                  <span className="text-xs text-muted-foreground">{user?.role}</span>
                </div>
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                  {user?.name?.[0]}
                </div>
              </div>
            </div>
          </header>
          <main className="p-0 h-[calc(100vh-64px)] overflow-hidden">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
