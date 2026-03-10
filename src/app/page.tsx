
"use client"

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Store, 
  ShieldCheck, 
  Users, 
  ShoppingBag, 
  BarChart3, 
  Package, 
  Receipt, 
  TrendingUp,
  CheckCircle2,
  HelpCircle,
  ArrowRight
} from "lucide-react";
import Link from "next/link";

export default function RootLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useSession();
  const router = useRouter();

  const handleLogin = (role: 'Admin' | 'Staff' | 'Customer') => {
    login(role);
    // Redirect to dashboard for management roles, or stay on root for customers (though storefront is removed)
    router.push(role === 'Customer' ? '/' : '/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* 1. Header / Top Bar */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg">
              <Store className="h-6 w-6 text-primary-foreground" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-headline font-bold tracking-tight text-primary">MarketFlow</span>
              <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest leading-none">Management System</span>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <Link href="#" className="hover:text-primary transition-colors">About</Link>
            <Link href="#" className="hover:text-primary transition-colors">Contact</Link>
            <Link href="#" className="hover:text-primary transition-colors">Help</Link>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="text-xs font-bold gap-2">
              <HelpCircle className="h-4 w-4" /> Need Help?
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col">
        {/* 2 & 3. Hero Section (Split Layout) */}
        <section className="container mx-auto px-4 py-12 lg:py-24 grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Side: Info */}
          <div className="space-y-8 animate-in fade-in slide-in-from-left-4 duration-700">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-7xl font-headline font-bold tracking-tight text-primary leading-tight">
                Supermarket <br />
                <span className="text-foreground">Admin Dashboard</span>
              </h1>
              <p className="text-xl text-muted-foreground font-body max-w-lg leading-relaxed">
                Track sales, manage inventory, and view financial reports — all in one place with our intelligent retail management system.
              </p>
            </div>

            <div className="space-y-4 pt-4">
              {[
                { text: "Manage products & inventory with real-time stock tracking", icon: Package },
                { text: "Track multi-channel sales and operational expenses", icon: Receipt },
                { text: "Generate comprehensive financial & tax reports", icon: BarChart3 },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-foreground font-medium">
                  <div className="bg-primary/10 p-1 rounded-full text-primary">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  {item.text}
                </div>
              ))}
            </div>

            <div className="pt-8">
              <div className="flex items-center gap-4 text-xs font-bold text-muted-foreground uppercase tracking-widest">
                <span>Trusted by Modern Retailers</span>
                <div className="h-px flex-1 bg-border" />
              </div>
            </div>
          </div>

          {/* Right Side: Login Form */}
          <div className="flex justify-center lg:justify-end animate-in fade-in slide-in-from-right-4 duration-700">
            <Card className="w-full max-w-md shadow-2xl border-none ring-1 ring-border bg-white/50 backdrop-blur-xl">
              <CardHeader className="space-y-1 text-center lg:text-left">
                <CardTitle className="text-3xl font-headline font-bold">Sign In</CardTitle>
                <CardDescription className="text-base">
                  Enter your credentials to access the management portal.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email address</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="admin@marketflow.com"
                      className="h-12 border-muted-foreground/20 focus:ring-primary"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="password">Password</Label>
                      <Link href="#" className="text-xs font-bold text-primary hover:underline">
                        Forgot password?
                      </Link>
                    </div>
                    <Input 
                      id="password" 
                      type="password"
                      placeholder="••••••••"
                      className="h-12 border-muted-foreground/20 focus:ring-primary"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                </div>

                <Button className="w-full h-12 text-lg font-bold shadow-lg" onClick={() => handleLogin('Admin')}>
                  Login to Dashboard <ArrowRight className="ml-2 h-5 w-5" />
                </Button>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-muted/50"></span>
                  </div>
                  <div className="relative flex justify-center text-[10px] uppercase font-bold tracking-widest">
                    <span className="bg-card px-2 text-muted-foreground">Demo Role Shortcuts</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <Button variant="outline" size="sm" onClick={() => handleLogin('Admin')} className="flex-col h-20 gap-2 border-primary/20 hover:bg-primary/5 hover:text-primary transition-all">
                    <ShieldCheck className="h-5 w-5" />
                    <span className="text-[10px] font-bold uppercase tracking-tighter">Admin</span>
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleLogin('Staff')} className="flex-col h-20 gap-2 border-secondary/20 hover:bg-secondary/5 hover:text-secondary transition-all">
                    <Users className="h-5 w-5" />
                    <span className="text-[10px] font-bold uppercase tracking-tighter">Staff</span>
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleLogin('Customer')} className="flex-col h-20 gap-2 hover:bg-muted/5 transition-all">
                    <ShoppingBag className="h-5 w-5" />
                    <span className="text-[10px] font-bold uppercase tracking-tighter">Customer</span>
                  </Button>
                </div>
              </CardContent>
              <CardFooter className="flex flex-col border-t bg-muted/30 p-4 rounded-b-xl">
                <p className="text-sm text-center text-muted-foreground font-medium">
                  Don't have an account?{" "}
                  <Link href="#" className="text-primary font-bold hover:underline">
                    Contact System Provider
                  </Link>
                </p>
              </CardFooter>
            </Card>
          </div>
        </section>

        {/* 4. Feature Highlights */}
        <section className="bg-muted/30 py-24 border-y">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl font-headline font-bold text-primary">Everything you need to grow</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                MarketFlow provides a unified platform to manage every aspect of your modern supermarket operations with confidence.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { title: "Sales Analytics", desc: "Real-time data visualization of revenue, profit, and customer growth trends.", icon: BarChart3, color: "bg-blue-50 text-blue-600" },
                { title: "Inventory", desc: "Automated low-stock alerts and easy-to-use restocking management tools.", icon: Package, color: "bg-green-50 text-green-600" },
                { title: "Expense Tracking", desc: "Monitor operational costs including utilities, salaries, and logistics.", icon: TrendingUp, color: "bg-orange-50 text-orange-600" },
                { title: "Tax Reports", desc: "Audit-ready VAT collection reports and estimated tax calculations in one click.", icon: Receipt, color: "bg-purple-50 text-purple-600" },
              ].map((feature, i) => (
                <div key={i} className="bg-background p-8 rounded-2xl border hover:shadow-xl transition-all duration-300 group">
                  <div className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <feature.icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* 5. Footer */}
      <footer className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-2 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2">
                <Store className="h-5 w-5 text-primary" />
                <span className="text-lg font-headline font-bold text-primary">MarketFlow</span>
              </div>
              <p className="text-sm text-muted-foreground">© 2026 Supermarket Admin System. All rights reserved.</p>
            </div>
            
            <div className="flex items-center gap-8 text-sm font-bold text-muted-foreground uppercase tracking-widest">
              <Link href="#" className="hover:text-primary">Support</Link>
              <Link href="#" className="hover:text-primary">Terms</Link>
              <Link href="#" className="hover:text-primary">Privacy</Link>
            </div>

            <div className="flex items-center gap-3">
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">System v4.2.0-STABLE</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
