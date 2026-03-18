"use client"

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { 
  Boxes, 
  Package, 
  Receipt, 
  BarChart3, 
  CheckCircle2,
  HelpCircle,
  ArrowRight,
  Loader2
} from "lucide-react";
import Link from "next/link";
import { toast } from "@/hooks/use-toast";

export default function RootLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useSession();
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    setIsSubmitting(true);
    try {
      await login(email, password);
      toast({
        title: "Access Granted",
        description: "Welcome back to MarketFlow Control Center.",
      });
      router.push('/dashboard');
    } catch (error: any) {
      toast({
        title: "Login Failed",
        description: "An error occurred during entry.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-primary selection:text-white">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 animate-in fade-in slide-in-from-top duration-500">
        <div className="container mx-auto px-4 flex h-16 items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="bg-primary p-2 rounded-xl group-hover:rotate-12 transition-all duration-300 shadow-lg shadow-primary/20">
              <Boxes className="h-6 w-6 text-primary-foreground" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-headline font-black tracking-tighter text-primary">MarketFlow</span>
              <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest leading-none">Management</span>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-bold text-muted-foreground">
            <Link href="#" className="hover:text-primary transition-colors">Platform</Link>
            <Link href="#" className="hover:text-primary transition-colors">Resources</Link>
            <Link href="#" className="hover:text-primary transition-colors">Pricing</Link>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="text-xs font-bold gap-2 hover:bg-primary/5">
              <HelpCircle className="h-4 w-4" /> Support
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col">
        <section className="container mx-auto px-4 py-20 lg:py-32 grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 animate-in fade-in slide-in-from-left-8 duration-700">
            <div className="space-y-6">
              <Badge className="px-4 py-1 text-[10px] font-black uppercase tracking-widest shadow-sm">Enterprise v4.3</Badge>
              <h1 className="text-6xl lg:text-8xl font-headline font-black tracking-tighter text-primary leading-[0.9]">
                Retail <br />
                <span className="text-foreground">Command.</span>
              </h1>
              <p className="text-xl text-muted-foreground font-body max-w-lg leading-relaxed font-medium">
                Integrated digital infrastructure for modern supermarkets. Orchestrate inventory, fiscal compliance, and POS operations with precision.
              </p>
            </div>

            <div className="space-y-4 pt-4">
              {[
                { text: "Real-time Multi-SKU Inventory Control", icon: Package },
                { text: "Automated SME Fiscal Audit Engines", icon: Receipt },
                { text: "Integrated Wholesale Procurement Flow", icon: BarChart3 },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-foreground font-bold hover:translate-x-2 transition-transform duration-300">
                  <div className="bg-secondary/10 p-1.5 rounded-full text-secondary">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <span className="text-sm tracking-tight">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center lg:justify-end animate-in fade-in slide-in-from-right-8 duration-700">
            <Card className="w-full max-w-md shadow-2xl border-none ring-1 ring-border bg-white overflow-hidden rounded-3xl">
              <CardHeader className="space-y-1 p-8 pb-4">
                <CardTitle className="text-3xl font-headline font-black tracking-tighter">Sign In</CardTitle>
                <CardDescription className="text-base font-medium">
                  Access the management command center.
                </CardDescription>
              </CardHeader>
              <form onSubmit={handleLogin}>
                <CardContent className="space-y-6 p-8 pt-4">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Work Email</Label>
                      <Input 
                        id="email" 
                        type="email" 
                        placeholder="admin@marketflow.com"
                        className="h-12 border-muted-foreground/20 focus:ring-primary transition-all rounded-xl"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="password" className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Access Key</Label>
                        <Link href="#" className="text-[10px] font-black text-primary uppercase hover:underline">
                          Reset
                        </Link>
                      </div>
                      <Input 
                        id="password" 
                        type="password"
                        placeholder="••••••••"
                        className="h-12 border-muted-foreground/20 focus:ring-primary transition-all rounded-xl"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <Button type="submit" className="w-full h-14 text-lg font-black shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all rounded-xl" disabled={isSubmitting}>
                    {isSubmitting ? <Loader2 className="h-5 w-5 animate-spin" /> : <>Access Dashboard <ArrowRight className="ml-2 h-5 w-5" /></>}
                  </Button>
                </CardContent>
              </form>
              <CardFooter className="flex flex-col border-t bg-muted/30 p-6">
                <p className="text-[10px] text-center text-muted-foreground font-black uppercase tracking-widest">
                  Secure Enterprise Environment
                </p>
              </CardFooter>
            </Card>
          </div>
        </section>
      </main>

      <footer className="py-12 bg-background border-t">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-3">
              <Boxes className="h-5 w-5 text-primary" />
              <span className="text-sm font-headline font-black text-primary uppercase tracking-tighter">MarketFlow © 2025</span>
            </div>
            <div className="flex items-center gap-8 text-[10px] font-black text-muted-foreground uppercase tracking-widest">
              <Link href="#" className="hover:text-primary transition-colors">Status</Link>
              <Link href="#" className="hover:text-primary transition-colors">Legal</Link>
              <Link href="#" className="hover:text-primary transition-colors">Support</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
