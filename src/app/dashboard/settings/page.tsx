"use client"

import { useState, useEffect } from "react";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { 
  User, 
  Store, 
  Receipt, 
  Wallet, 
  Package, 
  ClipboardList, 
  Bell, 
  Users, 
  Settings as SettingsIcon,
  ShieldCheck,
  History,
  Languages,
  Clock,
  Database,
  Save,
  Moon,
  Sun,
  Camera,
  ExternalLink
} from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { useSession } from "@/lib/store";
import { useFirestore, useDoc } from "@/firebase";
import { doc, setDoc } from "firebase/firestore";

export default function SettingsPage() {
  const { user } = useSession();
  const firestore = useFirestore();
  const settingsRef = firestore ? doc(firestore, 'settings', 'global') : null;
  const { data: remoteSettings, loading: settingsLoading } = useDoc<any>(settingsRef);

  const [localSettings, setLocalSettings] = useState<any>({});
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (remoteSettings) {
      setLocalSettings(remoteSettings);
    }
  }, [remoteSettings]);

  const handleSave = async (section: string) => {
    if (!firestore || !settingsRef) return;

    try {
      await setDoc(settingsRef, localSettings, { merge: true });
      toast({
        title: "Settings Updated",
        description: `Your ${section} preferences have been synchronized with the cloud.`,
      });
    } catch (error) {
      toast({
        title: "Update Failed",
        description: "Could not save settings to the database.",
        variant: "destructive"
      });
    }
  };

  const updateSetting = (key: string, value: any) => {
    setLocalSettings(prev => ({ ...prev, [key]: value }));
  };

  if (!mounted || settingsLoading) return null;

  return (
    <div className="h-full flex flex-col bg-muted/20 animate-in fade-in duration-500">
      <div className="p-6 border-b bg-background">
        <h1 className="text-3xl font-headline font-bold text-primary">System Settings</h1>
        <p className="text-muted-foreground font-body">Configure your supermarket's operational parameters and personal preferences.</p>
      </div>

      <div className="flex-1 overflow-hidden p-6">
        <Tabs defaultValue="profile" className="flex flex-col lg:flex-row gap-8 h-full">
          <TabsList className="flex flex-col h-auto bg-transparent border-none p-0 lg:w-64 space-y-1">
            {[
              { id: 'profile', label: 'Profile Settings', icon: User },
              { id: 'business', label: 'Business Info', icon: Store },
              { id: 'tax', label: 'Tax Settings', icon: Receipt },
              { id: 'financial', label: 'Financial Settings', icon: Wallet },
              { id: 'inventory', label: 'Inventory Settings', icon: Package },
              { id: 'orders', label: 'Order Settings', icon: ClipboardList },
              { id: 'notifications', label: 'Notifications', icon: Bell },
              { id: 'users', label: 'User & Role Management', icon: Users },
              { id: 'system', label: 'System Preferences', icon: SettingsIcon },
            ].map((item) => (
              <TabsTrigger 
                key={item.id}
                value={item.id} 
                className="w-full justify-start gap-3 px-4 py-3 h-auto data-[state=active]:bg-primary data-[state=active]:text-white font-bold transition-all text-left border border-transparent data-[state=active]:border-primary"
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <div className="flex-1 overflow-y-auto pr-2 pb-24">
            {/* 1. Profile Settings */}
            <TabsContent value="profile" className="m-0 space-y-6">
              <Card className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle>Profile Information</CardTitle>
                  <CardDescription>Manage your personal administrator details and security.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center gap-6 pb-6 border-b">
                    <div className="relative">
                      <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center text-3xl font-black text-primary border-4 border-background shadow-xl">
                        {user?.name?.[0] || 'A'}
                      </div>
                      <Button size="icon" variant="secondary" className="absolute -bottom-1 -right-1 rounded-full h-8 w-8 shadow-md">
                        <Camera className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-bold text-lg">{user?.name || 'Administrator'}</h3>
                      <p className="text-sm text-muted-foreground">{user?.email || 'admin@marketflow.com'}</p>
                      <Badge variant="secondary" className="bg-primary/5 text-primary border-primary/10">Master Admin</Badge>
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Full Name</Label>
                      <Input 
                        value={localSettings.adminName || user?.name || ""} 
                        onChange={(e) => updateSetting('adminName', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Email Address</Label>
                      <Input 
                        value={localSettings.adminEmail || user?.email || ""} 
                        onChange={(e) => updateSetting('adminEmail', e.target.value)}
                      />
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4 pt-2">
                    <h3 className="font-bold flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary" /> Security</h3>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label>New Password</Label>
                        <Input type="password" placeholder="••••••••" />
                      </div>
                      <div className="space-y-2">
                        <Label>Confirm Password</Label>
                        <Input type="password" placeholder="••••••••" />
                      </div>
                    </div>
                    <Button variant="outline" className="text-primary border-primary hover:bg-primary hover:text-white transition-all">Change Password</Button>
                  </div>
                </CardContent>
                <CardFooter className="bg-muted/30 border-t p-4">
                  <Button className="ml-auto gap-2" onClick={() => handleSave('Profile')}>
                    <Save className="h-4 w-4" /> Save Profile Changes
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            {/* 2. Business Info */}
            <TabsContent value="business" className="m-0 space-y-6">
              <Card className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle>Business Identity</CardTitle>
                  <CardDescription>Company details used for invoices, receipts, and system branding.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-6">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label>Supermarket Name</Label>
                        <Input 
                          value={localSettings.businessName || "MarketFlow Premium Supermarket"} 
                          onChange={(e) => updateSetting('businessName', e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Default Currency</Label>
                        <Select 
                          value={localSettings.currency || "NGN"} 
                          onValueChange={(val) => updateSetting('currency', val)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="USD">USD ($)</SelectItem>
                            <SelectItem value="NGN">NGN (₦)</SelectItem>
                            <SelectItem value="EUR">EUR (€)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Headquarters Address</Label>
                      <Input 
                        value={localSettings.address || "123 Supermarket Blvd, Lagos State, Nigeria"} 
                        onChange={(e) => updateSetting('address', e.target.value)}
                      />
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="bg-muted/30 border-t p-4">
                  <Button className="ml-auto gap-2" onClick={() => handleSave('Business')}>
                    <Save className="h-4 w-4" /> Update Business Info
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            {/* 3. Tax Settings */}
            <TabsContent value="tax" className="m-0 space-y-6">
              <Card className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle>Tax Configuration</CardTitle>
                  <CardDescription>Configure VAT rates and regulatory identification details.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label>VAT Rate (%)</Label>
                      <Input 
                        type="number" 
                        value={localSettings.vatRate || "15.0"} 
                        onChange={(e) => updateSetting('vatRate', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Tax Identification Number (TIN)</Label>
                      <Input 
                        value={localSettings.tin || "TIN-12345678-001"} 
                        onChange={(e) => updateSetting('tin', e.target.value)}
                      />
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="bg-muted/30 border-t p-4">
                  <Button className="ml-auto gap-2" onClick={() => handleSave('Tax')}>
                    <Save className="h-4 w-4" /> Save Tax Rules
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            {/* 4. Financial Settings */}
            <TabsContent value="financial" className="m-0 space-y-6">
              <Card className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle>Financial Preferences</CardTitle>
                  <CardDescription>Reporting periods and profit margin calculation logic.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Profit Calculation Mode</Label>
                      <Select 
                        value={localSettings.profitMode || "net"} 
                        onValueChange={(val) => updateSetting('profitMode', val)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="gross">Gross Profit (Rev - COGS)</SelectItem>
                          <SelectItem value="net">Net Profit (Gross - OpEx)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="bg-muted/30 border-t p-4">
                  <Button className="ml-auto gap-2" onClick={() => handleSave('Financial')}>
                    <Save className="h-4 w-4" /> Update Financial Rules
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            {/* 5. Inventory Settings */}
            <TabsContent value="inventory" className="m-0 space-y-6">
              <Card className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle>Inventory Parameters</CardTitle>
                  <CardDescription>Global thresholds for stock replenishment and catalog defaults.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Global Low-Stock Threshold</Label>
                      <Input 
                        type="number" 
                        value={localSettings.lowStockThreshold || "10"} 
                        onChange={(e) => updateSetting('lowStockThreshold', e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Automated Restock Notifications</Label>
                      <p className="text-xs text-muted-foreground">Alert managers immediately when stock hits threshold.</p>
                    </div>
                    <Switch 
                      checked={localSettings.restockNotifications ?? true} 
                      onCheckedChange={(val) => updateSetting('restockNotifications', val)}
                    />
                  </div>
                </CardContent>
                <CardFooter className="bg-muted/30 border-t p-4">
                  <Button className="ml-auto gap-2" onClick={() => handleSave('Inventory')}>
                    <Save className="h-4 w-4" /> Save Inventory Rules
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            {/* 9. System Preferences */}
            <TabsContent value="system" className="m-0 space-y-6">
              <Card className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle>System Environment</CardTitle>
                  <CardDescription>Global app behavior, localization, and data management.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2"><Languages className="h-4 w-4" /> Interface Language</Label>
                      <Select 
                        value={localSettings.language || "en"} 
                        onValueChange={(val) => updateSetting('language', val)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="en">English (Default)</SelectItem>
                          <SelectItem value="fr">French</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2"><Clock className="h-4 w-4" /> System Timezone</Label>
                      <Select 
                        value={localSettings.timezone || "wat"} 
                        onValueChange={(val) => updateSetting('timezone', val)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="wat">West Africa Time (GMT+1)</SelectItem>
                          <SelectItem value="utc">UTC / GMT</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="flex items-center gap-2">
                        <Moon className="h-4 w-4" /> Appearance
                      </Label>
                      <p className="text-xs text-muted-foreground">Toggle between light and dark visual themes.</p>
                    </div>
                    <div className="flex items-center gap-2 bg-muted p-1 rounded-lg">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className={`h-8 w-8 p-0 ${(localSettings.theme !== 'dark') ? 'bg-white shadow-sm' : ''}`}
                        onClick={() => updateSetting('theme', 'light')}
                      >
                        <Sun className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className={`h-8 w-8 p-0 ${(localSettings.theme === 'dark') ? 'bg-white shadow-sm' : ''}`}
                        onClick={() => updateSetting('theme', 'dark')}
                      >
                        <Moon className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="bg-muted/30 border-t p-4">
                  <Button className="ml-auto gap-2" onClick={() => handleSave('System')}>
                    <Save className="h-4 w-4" /> Save System Preferences
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
