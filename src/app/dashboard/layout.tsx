"use client"

import { useSession } from "@/lib/store";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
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
  SidebarGroupContent
} from "@/components/sidebar"; // Updated import to matching folder if present, or keeping relative

// Note: Re-importing sidebar correctly based on project structure
import { 
  Sidebar as SidebarUI,
  SidebarContent as SidebarContentUI,
  SidebarHeader as SidebarHeaderUI,
  SidebarMenu as SidebarMenuUI,
  SidebarMenuItem as SidebarMenuItemUI,
  SidebarMenuButton as SidebarMenuButtonUI,
  SidebarProvider as SidebarProviderUI,
  SidebarInset as SidebarInsetUI,
  SidebarTrigger as SidebarTriggerUI
} from "@/components/ui/sidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, logout, isAuthenticated } = useSession();
  const router = useRouter();

  useEffect(() => {
    // Note: in a real app, check auth here. 
  }, [isAuthenticated, router]);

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
    <SidebarProviderUI>
      <div className="flex min-h-screen bg-muted/40 w-full">
        <SidebarUI>
          <SidebarHeaderUI className="h-16 flex items-center px-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-primary p-1 rounded">
                <Store className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-lg font-headline font-bold text-primary">MarketFlow</span>
            </Link>
          </SidebarHeaderUI>
          <Separator />
          <SidebarContentUI>
            <SidebarGroup>
              <SidebarGroupLabel>Management</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenuUI>
                  {navigation.filter(item => !item.hidden).map((item) => (
                    <SidebarMenuItemUI key={item.name}>
                      <SidebarMenuButtonUI asChild tooltip={item.name}>
                        <Link href={item.href}>
                          <item.icon />
                          <span>{item.name}</span>
                        </Link>
                      </SidebarMenuButtonUI>
                    </SidebarMenuItemUI>
                  ))}
                </SidebarMenuUI>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContentUI>
          <SidebarFooter>
            <SidebarMenuUI>
              <SidebarMenuItemUI>
                <SidebarMenuButtonUI asChild>
                  <Link href="/dashboard/settings">
                    <Settings />
                    <span>Settings</span>
                  </Link>
                </SidebarMenuButtonUI>
              </SidebarMenuItemUI>
              <SidebarMenuItemUI>
                <SidebarMenuButtonUI onClick={logout} className="text-destructive hover:text-destructive">
                  <LogOut />
                  <span>Logout</span>
                </SidebarMenuButtonUI>
              </SidebarMenuItemUI>
            </SidebarMenuUI>
          </SidebarFooter>
        </SidebarUI>

        <SidebarInsetUI className="flex flex-col">
          <header className="h-16 flex items-center justify-between px-6 border-b bg-background">
            <div className="flex items-center gap-4">
              <SidebarTriggerUI />
              <Separator orientation="vertical" className="h-4" />
              <h2 className="text-sm font-medium text-muted-foreground">Admin Portal / {user?.role}</h2>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-2 right-2 h-2 w-2 bg-secondary rounded-full border-2 border-background"></span>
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
        </SidebarInsetUI>
      </div>
    </SidebarProviderUI>
  );
}
