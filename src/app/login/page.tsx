"use client"

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Store, ShieldCheck, Users, ShoppingBag } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useSession();
  const router = useRouter();

  const handleLogin = (role: 'Admin' | 'Staff' | 'Customer') => {
    login(role);
    router.push(role === 'Customer' ? '/' : '/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/40 p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="bg-primary p-2 rounded-lg">
              <Store className="h-8 w-8 text-primary-foreground" />
            </div>
            <span className="text-3xl font-headline font-bold text-primary">MarketFlow</span>
          </div>
          <h2 className="text-2xl font-bold font-headline">Welcome Back</h2>
          <p className="text-muted-foreground font-body">Login to manage your supermarket</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Sign In</CardTitle>
            <CardDescription>Enter your credentials or choose a quick login role</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email address</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="m@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input 
                id="password" 
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button className="w-full" onClick={() => handleLogin('Customer')}>
              Sign In
            </Button>
            
            <div className="relative w-full">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t"></span>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">Demo Role Access</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 w-full">
              <Button variant="outline" size="sm" onClick={() => handleLogin('Admin')} className="flex-col h-16 gap-1">
                <ShieldCheck className="h-4 w-4" />
                <span className="text-[10px]">Admin</span>
              </Button>
              <Button variant="outline" size="sm" onClick={() => handleLogin('Staff')} className="flex-col h-16 gap-1">
                <Users className="h-4 w-4" />
                <span className="text-[10px]">Staff</span>
              </Button>
              <Button variant="outline" size="sm" onClick={() => handleLogin('Customer')} className="flex-col h-16 gap-1">
                <ShoppingBag className="h-4 w-4" />
                <span className="text-[10px]">Customer</span>
              </Button>
            </div>
          </CardFooter>
        </Card>
        
        <p className="text-center text-sm text-muted-foreground">
          Don't have an account?{" "}
          <Link href="/signup" className="text-primary font-semibold hover:underline">
            Create account
          </Link>
        </p>
      </div>
    </div>
  );
}