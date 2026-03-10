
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
  Languages,
  Clock,
  Save,
  Moon,
  Sun,
  Camera,
  CheckCircle2,
  Phone,
  History,
  LayoutTemplate,
  Loader2
} from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { useSession } from "@/lib/store";
import { useFirestore, useDoc } from "@/firebase";
import { doc, setDoc } from "firebase/firestore";
import { Checkbox } from "@/components/ui/checkbox";

const DEFAULT_SETTINGS = {
  adminName: 'System Administrator',
  adminEmail: 'admin@marketflow.com',
  adminPhone: '+234 800 000 0000',
  businessName: 'MarketFlow Supermarket',
  address: '123 Supermarket Blvd, Fresh Sector',
  contactEmail: 'contact@marketflow.com',
  currency: 'NGN',
  vatRate: '15.0',
  tin: 'TIN-12345678-001',
  autoTax: true,
  profitMode: 'net',
  reportingPeriod: 'monthly',
  lowStockThreshold: '10',
  reorderQuantity: '50',
  emailAlerts: true,
  systemAlerts: true,
  stockNotifications: true,
  salesAlerts: true,
  theme: 'light',
  language: 'en',
  timezone: 'wat',
  paymentMethods: ['Cash', 'Card', 'Transfer'],
  defaultOrderStatus: 'Pending'
};

export default function SettingsPage() {
  const { user } = useSession();
  const firestore = useFirestore();
  const settingsRef = firestore ? doc(firestore, 'settings', 'global') : null;
  const { data: remoteSettings, loading: remoteLoading } = useDoc<any>(settingsRef);

  const [localSettings, setLocalSettings] = useState<any>(DEFAULT_SETTINGS);
  const [mounted, setMounted] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (remoteSettings) {
      setLocalSettings((prev: any) => ({ ...prev, ...remoteSettings }));
    }
  }, [remoteSettings]);

  // Handle Theme Application
  useEffect(() => {
    if (localSettings.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [localSettings.theme]);

  const handleSave = async (section: string) => {
    if (!firestore || !settingsRef) return;

    setSaving(true);
    try {
      await setDoc(settingsRef, localSettings, { merge: true });
      toast({
        title: "Settings Synchronized",
        description: `Your ${section} preferences have been saved to the cloud.`,
      });
    } catch (error) {
      toast({
        title: "Cloud Sync Failed",
        description: "Could not persist settings. Check your connection.",
        variant: "destructive"
      });
    } finally {
      setSaving(false);
    }
  };

  const updateSetting = (key: string, value: any) => {
    setLocalSettings((prev: any) => ({ ...prev, [key]: value }));
  };

  if (!mounted) return null;

  return (
    <div className="h-full flex flex-col bg-muted/20 animate-in fade-in duration-500">
      <div className="p-6 border-b bg-background flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-headline font-bold text-primary">System Command Center</h1>
          <p className="text-muted-foreground font-body text-sm">Configure global parameters, branding, and fiscal policies.</p>
        </div>
        {remoteLoading && <Loader2 className="h-5 w-5 animate-spin text-primary" />}
      </div>

      <div className="flex-1 overflow-hidden p-6">
        <Tabs defaultValue="profile" className="flex flex-col lg:flex-row gap-8 h-full">
          <TabsList className="flex flex-col h-auto bg-transparent border-none p-0 lg:w-72 space-y-1 overflow-y-auto shrink-0">
            {[
              { id: 'profile', label: 'Admin Identity', icon: User },
              { id: 'business', label: 'Business Branding', icon: Store },
              { id: 'tax', label: 'Tax & Compliance', icon: Receipt },
              { id: 'financial', label: 'Fiscal Logic', icon: Wallet },
              { id: 'inventory', label: 'Stock Thresholds', icon: Package },
              { id: 'orders', label: 'Order Lifecycle', icon: ClipboardList },
              { id: 'notifications', label: 'Alert Center', icon: Bell },
              { id: 'system', label: 'Interface & Locales', icon: SettingsIcon },
            ].map((item) => (
              <TabsTrigger 
                key={item.id}
                value={item.id} 
                className="w-full justify-start gap-3 px-4 py-3 h-auto data-[state=active]:bg-primary data-[state=active]:text-white font-bold transition-all text-left border border-transparent hover:bg-primary/5 rounded-lg"
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <div className="flex-1 overflow-y-auto pr-2 pb-24 space-y-6">
            {/* 1. Profile Settings */}
            <TabsContent value="profile" className="m-0 space-y-6 animate-in slide-in-from-bottom-4 duration-500">
              <Card className="border-none shadow-sm bg-white">
                <CardHeader>
                  <CardTitle className="text-xl">Administrative Profile</CardTitle>
                  <CardDescription>Manage your primary administrator credentials and profile visibility.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center gap-6 pb-6 border-b">
                    <div className="relative">
                      <div className="h-24 w-24 rounded-2xl bg-primary/10 flex items-center justify-center text-4xl font-black text-primary border-2 border-primary/20 shadow-inner">
                        {localSettings.adminName?.[0] || 'A'}
                      </div>
                      <Button size="icon" variant="secondary" className="absolute -bottom-2 -right-2 rounded-xl h-8 w-8 shadow-lg border-2 border-white">
                        <Camera className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-bold text-xl">{localSettings.adminName}</h3>
                      <p className="text-sm text-muted-foreground">{localSettings.adminEmail}</p>
                      <div className="flex gap-2 mt-2">
                        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Verified Admin</Badge>
                        <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">Full Access</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase tracking-wider">Display Name</Label>
                      <Input 
                        value={localSettings.adminName} 
                        onChange={(e) => updateSetting('adminName', e.target.value)}
                        className="bg-muted/30 border-none h-11"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase tracking-wider">Contact Email</Label>
                      <Input 
                        value={localSettings.adminEmail} 
                        onChange={(e) => updateSetting('adminEmail', e.target.value)}
                        className="bg-muted/30 border-none h-11"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase tracking-wider">Phone Line</Label>
                      <Input 
                        value={localSettings.adminPhone} 
                        onChange={(e) => updateSetting('adminPhone', e.target.value)}
                        className="bg-muted/30 border-none h-11"
                      />
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="bg-muted/20 border-t p-4 flex justify-end">
                  <Button className="gap-2 font-bold" onClick={() => handleSave('Profile')} disabled={saving}>
                    {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} Save Profile
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            {/* 2. Business Info */}
            <TabsContent value="business" className="m-0 space-y-6 animate-in slide-in-from-bottom-4 duration-500">
              <Card className="border-none shadow-sm bg-white">
                <CardHeader>
                  <CardTitle className="text-xl">Supermarket Branding</CardTitle>
                  <CardDescription>Configure the public identity of your supermarket for receipts and portal headers.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-6">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase tracking-wider">Trading Name</Label>
                        <Input 
                          value={localSettings.businessName} 
                          onChange={(e) => updateSetting('businessName', e.target.value)}
                          className="bg-muted/30 border-none h-11 font-bold text-primary"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase tracking-wider">Portal Currency</Label>
                        <Select 
                          value={localSettings.currency} 
                          onValueChange={(val) => updateSetting('currency', val)}
                        >
                          <SelectTrigger className="bg-muted/30 border-none h-11 font-bold">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="NGN">Naira (₦)</SelectItem>
                            <SelectItem value="USD">US Dollar ($)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase tracking-wider">HQ Address</Label>
                      <Input 
                        value={localSettings.address} 
                        onChange={(e) => updateSetting('address', e.target.value)}
                        className="bg-muted/30 border-none h-11"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase tracking-wider">Business Logo URL</Label>
                      <Input 
                        placeholder="https://your-domain.com/logo.png" 
                        className="bg-muted/30 border-none h-11"
                      />
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="bg-muted/20 border-t p-4 flex justify-end">
                  <Button className="gap-2 font-bold" onClick={() => handleSave('Business')} disabled={saving}>
                    {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} Commit Branding
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            {/* 3. Tax Settings */}
            <TabsContent value="tax" className="m-0 space-y-6 animate-in slide-in-from-bottom-4 duration-500">
              <Card className="border-none shadow-sm bg-white">
                <CardHeader>
                  <CardTitle className="text-xl">Taxation Policy</CardTitle>
                  <CardDescription>Define VAT rates and compliance identifiers for automated tax auditing.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase tracking-wider">Standard VAT Rate (%)</Label>
                      <Input 
                        type="number" 
                        value={localSettings.vatRate} 
                        onChange={(e) => updateSetting('vatRate', e.target.value)}
                        className="bg-muted/30 border-none h-11 font-bold"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase tracking-wider">Tax ID (TIN)</Label>
                      <Input 
                        value={localSettings.tin} 
                        onChange={(e) => updateSetting('tin', e.target.value)}
                        className="bg-muted/30 border-none h-11 font-mono uppercase"
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-primary/5 rounded-xl border border-primary/10">
                    <div className="space-y-0.5">
                      <Label className="font-bold">Automated Tax Calculation</Label>
                      <p className="text-xs text-muted-foreground">Force VAT calculation on all POS and Order items by default.</p>
                    </div>
                    <Switch 
                      checked={localSettings.autoTax} 
                      onCheckedChange={(val) => updateSetting('autoTax', val)}
                    />
                  </div>
                </CardContent>
                <CardFooter className="bg-muted/20 border-t p-4 flex justify-end">
                  <Button className="gap-2 font-bold" onClick={() => handleSave('Tax')} disabled={saving}>
                    {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} Save Tax Logic
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            {/* 9. System Preferences (Theme Toggle) */}
            <TabsContent value="system" className="m-0 space-y-6 animate-in slide-in-from-bottom-4 duration-500">
              <Card className="border-none shadow-sm bg-white">
                <CardHeader>
                  <CardTitle className="text-xl">Interface Preferences</CardTitle>
                  <CardDescription>Customize the visual behavior and localization of the MarketFlow portal.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between p-4 bg-muted/20 rounded-xl">
                    <div className="space-y-0.5">
                      <Label className="flex items-center gap-2 font-bold">
                        {localSettings.theme === 'dark' ? <Moon className="h-4 w-4 text-primary" /> : <Sun className="h-4 w-4 text-yellow-500" />} 
                        Portal Visual Theme
                      </Label>
                      <p className="text-xs text-muted-foreground">Toggle between high-contrast Light and Dark modes.</p>
                    </div>
                    <div className="flex items-center gap-1 bg-white p-1 rounded-xl shadow-inner border">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className={`px-4 h-9 gap-2 transition-all rounded-lg ${localSettings.theme !== 'dark' ? 'bg-primary text-white hover:bg-primary shadow-md' : 'text-muted-foreground hover:bg-muted'}`}
                        onClick={() => updateSetting('theme', 'light')}
                      >
                        <Sun className="h-4 w-4" /> Light
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className={`px-4 h-9 gap-2 transition-all rounded-lg ${localSettings.theme === 'dark' ? 'bg-primary text-white hover:bg-primary shadow-md' : 'text-muted-foreground hover:bg-muted'}`}
                        onClick={() => updateSetting('theme', 'dark')}
                      >
                        <Moon className="h-4 w-4" /> Dark
                      </Button>
                    </div>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase tracking-wider">System Timezone</Label>
                      <Select 
                        value={localSettings.timezone} 
                        onValueChange={(val) => updateSetting('timezone', val)}
                      >
                        <SelectTrigger className="bg-muted/30 border-none h-11">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="wat">West Africa Time (GMT+1)</SelectItem>
                          <SelectItem value="utc">UTC / GMT</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase tracking-wider">Primary Language</Label>
                      <Select value="en">
                        <SelectTrigger className="bg-muted/30 border-none h-11" disabled>
                          <SelectValue placeholder="English (Nigeria)" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="en">English (Nigeria)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="bg-muted/20 border-t p-4 flex justify-end">
                  <Button className="gap-2 font-bold" onClick={() => handleSave('System')} disabled={saving}>
                    {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} Apply Preferences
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
