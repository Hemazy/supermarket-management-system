
"use client"

import { useSession } from "@/lib/store";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { 
  LayoutDashboard, 
  Package, 
  ClipboardList, 
  Settings, 
  Boxes,
  BarChart3,
  Users,
  LogOut,
  Bell,
  Receipt,
  Truck,
  LayoutGrid,
  Menu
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
  useSidebar,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent
} from "@/components/ui/sidebar";

function CustomSidebarTrigger() {
  const { toggleSidebar } = useSidebar();
  
  return (
    <Button 
      variant="ghost" 
      size="icon" 
      onClick={toggleSidebar}
      className="h-9 w-9 rounded-xl hover:bg-primary/5 hover:text-primary transition-all shadow-sm border bg-background"
    >
      <Menu className="h-5 w-5" />
      <span className="sr-only">Toggle Sidebar</span>
    </Button>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { logout } = useSession();
  const router = useRouter();

  const navigation = [
    { name: 'Overview', href: '/dashboard', icon: LayoutGrid },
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

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-muted/40 w-full animate-in fade-in duration-500">
        <Sidebar variant="inset" collapsible="icon">
          <SidebarHeader className="h-16 flex items-center px-4">
            <Link href="/" className="flex items-center gap-3 group px-2">
              <div className="bg-primary p-2 rounded-xl group-hover:rotate-6 transition-all duration-300 shadow-lg shadow-primary/20">
                <Boxes className="h-5 w-5 text-primary-foreground" />
              </div>
              <div className="flex flex-col group-data-[collapsible=icon]:hidden">
                <span className="text-sm font-headline font-black text-primary tracking-tight leading-none">
                  MarketFlow
                </span>
                <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest mt-1">
                  Management
                </span>
              </div>
            </Link>
          </SidebarHeader>
          <SidebarContent className="px-2">
            <SidebarGroup>
              <SidebarGroupLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60 px-4 mb-2">Operations</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu className="gap-1">
                  {navigation.map((item) => (
                    <SidebarMenuItem key={item.name}>
                      <SidebarMenuButton asChild tooltip={item.name} className="h-10 px-4 hover:bg-primary/5 hover:text-primary transition-all rounded-lg">
                        <Link href={item.href}>
                          <item.icon className="h-4 w-4" />
                          <span className="font-bold text-xs">{item.name}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter className="p-4 bg-muted/30 rounded-b-2xl">
            <SidebarMenu className="gap-1">
              <SidebarMenuItem>
                <SidebarMenuButton asChild className="h-10 px-4 hover:bg-primary/5 hover:text-primary transition-all rounded-lg">
                  <Link href="/dashboard/settings">
                    <Settings className="h-4 w-4" />
                    <span className="font-bold text-xs">Settings</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton onClick={handleLogout} className="h-10 px-4 text-destructive hover:text-destructive hover:bg-destructive/5 transition-all rounded-lg">
                  <LogOut className="h-4 w-4" />
                  <span className="font-bold text-xs">Logout</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset className="flex flex-col">
          <header className="h-16 flex items-center justify-between px-6 border-b bg-background/80 backdrop-blur-md sticky top-0 z-50">
            <div className="flex items-center gap-4">
              <CustomSidebarTrigger />
              <Separator orientation="vertical" className="h-4" />
              <div className="flex items-center gap-2">
                <h2 className="text-xs font-black text-primary uppercase tracking-wider">Admin Portal</h2>
                <Badge variant="secondary" className="text-[9px] uppercase tracking-tighter font-black">v4.3.0</Badge>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                size="icon" 
                className="relative hover:bg-muted transition-all rounded-xl"
              >
                <Bell className="h-5 w-5" />
              </Button>
              <div className="flex items-center gap-3 border-l pl-4">
                <div className="flex flex-col items-end group-data-[collapsible=icon]:hidden">
                  <span className="text-xs font-black text-foreground tracking-tight">System Admin</span>
                  <span className="text-[9px] text-muted-foreground font-bold uppercase tracking-widest">Admin Role</span>
                </div>
                <div className="h-9 w-9 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-black shadow-lg shadow-primary/20">
                  A
                </div>
              </div>
            </div>
          </header>
          <main className="p-0 flex-1 overflow-hidden bg-muted/20">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
