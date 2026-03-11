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
  Store, 
  Package, 
  Settings as SettingsIcon,
  ShieldCheck,
  Save,
  Scale,
  Loader2,
  Database,
  Trash2,
  AlertTriangle
} from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { useFirestore, useDoc } from "@/firebase";
import { doc, setDoc, collection, addDoc, getDocs, deleteDoc } from "firebase/firestore";

const DEFAULT_SETTINGS = {
  adminName: 'System Administrator',
  adminEmail: 'admin@marketflow.com',
  businessName: 'MarketFlow Supermarket',
  address: '123 Supermarket Blvd, Fresh Sector',
  currency: 'NGN',
  vatRate: '15.0',
  tin: 'TIN-12345678-001',
  autoTax: true,
  smeTaxTier: 'Small',
  replenishmentBuffer: 10,
  theme: 'light',
  timezone: 'wat'
};

export default function SettingsPage() {
  const firestore = useFirestore();
  const settingsRef = firestore ? doc(firestore, 'settings', 'global') : null;
  const { data: remoteSettings, loading: remoteLoading } = useDoc<any>(settingsRef);

  const [localSettings, setLocalSettings] = useState<any>(DEFAULT_SETTINGS);
  const [mounted, setMounted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (remoteSettings) {
      setLocalSettings((prev: any) => ({ ...prev, ...remoteSettings }));
    }
  }, [remoteSettings]);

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
        variant: "destructive"
      });
    } finally {
      setSaving(false);
    }
  };

  const seedDummyData = async () => {
    if (!firestore) return;
    setSeeding(true);
    
    try {
      // 1. Seed Products
      const products = [
        { name: "Premium Basmati Rice (5kg)", category: "Groceries", price: 12500, costPrice: 9800, stock: 45, minStockLevel: 10, description: "High-quality long grain rice.", image: "https://picsum.photos/seed/rice/400/400" },
        { name: "Whole Milk 1L", category: "Beverages", price: 1200, costPrice: 850, stock: 8, minStockLevel: 15, description: "Fresh farm whole milk.", image: "https://picsum.photos/seed/milk/400/400" },
        { name: "Dishwashing Liquid", category: "Household items", price: 2100, costPrice: 1400, stock: 25, minStockLevel: 5, description: "Tough on grease, gentle on hands.", image: "https://picsum.photos/seed/soap/400/400" },
        { name: "Oatmeal Cookies", category: "Snacks", price: 1800, costPrice: 1100, stock: 12, minStockLevel: 10, description: "Healthy and crunchy oatmeal snack.", image: "https://picsum.photos/seed/cookies/400/400" },
      ];
      
      for (const p of products) {
        await addDoc(collection(firestore, 'products'), p);
      }

      // 2. Seed Staff
      const staff = [
        { name: "John Doe", email: "john@marketflow.com", role: "Manager", status: "Active", joinedDate: new Date().toISOString() },
        { name: "Jane Smith", email: "jane@marketflow.com", role: "Cashier", status: "Active", joinedDate: new Date().toISOString() },
      ];
      for (const s of staff) {
        await addDoc(collection(firestore, 'staff'), s);
      }

      // 3. Seed Expenses
      const expenses = [
        { title: "Monthly Rent", amount: 250000, category: "Utilities", date: new Date().toISOString().split('T')[0], status: "Paid", description: "Store space rental" },
        { title: "Staff Salaries", amount: 450000, category: "Salaries", date: new Date().toISOString().split('T')[0], status: "Pending", description: "Monthly payroll" },
      ];
      for (const e of expenses) {
        await addDoc(collection(firestore, 'expenses'), e);
      }

      // 4. Seed Purchases
      const purchases = [
        { supplierName: "Unilever PLC", invoiceNumber: "INV-001", items: [{ name: "Soap", quantity: 100, costPrice: 500 }], totalCost: 50000, date: new Date().toISOString().split('T')[0], status: "Received" },
      ];
      for (const pur of purchases) {
        await addDoc(collection(firestore, 'purchases'), pur);
      }

      toast({
        title: "Database Seeded",
        description: "Realistic dummy data has been added to all modules.",
      });
    } catch (e) {
      toast({
        title: "Seeding Failed",
        variant: "destructive"
      });
    } finally {
      setSeeding(false);
    }
  };

  const clearDatabase = async () => {
    if (!firestore || !confirm("Are you absolutely sure? This will delete all products, orders, expenses, and staff records.")) return;
    
    setSeeding(true);
    try {
      const collections = ['products', 'orders', 'expenses', 'staff', 'purchases'];
      for (const coll of collections) {
        const snap = await getDocs(collection(firestore, coll));
        for (const d of snap.docs) {
          await deleteDoc(doc(firestore, coll, d.id));
        }
      }
      toast({
        title: "Database Cleared",
        description: "All records have been removed from the system.",
      });
    } catch (e) {
      toast({
        title: "Clear Failed",
        variant: "destructive"
      });
    } finally {
      setSeeding(false);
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
          <h1 className="text-3xl font-headline font-bold text-primary tracking-tight">System Command Center</h1>
          <p className="text-muted-foreground font-body text-sm">Configure SME fiscal policies, replenishment buffers, and global parameters.</p>
        </div>
        {remoteLoading && <Loader2 className="h-5 w-5 animate-spin text-primary" />}
      </div>

      <div className="flex-1 overflow-hidden p-6">
        <Tabs defaultValue="fiscal" className="flex flex-col lg:flex-row gap-8 h-full">
          <TabsList className="flex flex-col h-auto bg-transparent border-none p-0 lg:w-72 space-y-1 shrink-0">
            {[
              { id: 'fiscal', label: 'Fiscal Compliance', icon: Scale },
              { id: 'inventory', label: 'Stock Strategy', icon: Package },
              { id: 'business', label: 'Business Identity', icon: Store },
              { id: 'system', label: 'System Interface', icon: SettingsIcon },
              { id: 'developer', label: 'Database Tools', icon: Database },
            ].map((item) => (
              <TabsTrigger 
                key={item.id}
                value={item.id} 
                className="w-full justify-start gap-3 px-4 py-3 h-auto data-[state=active]:bg-primary data-[state=active]:text-white font-bold transition-all text-left rounded-lg"
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <div className="flex-1 overflow-y-auto pr-2 pb-24 space-y-6">
            {/* SME Fiscal Compliance */}
            <TabsContent value="fiscal" className="m-0 space-y-6">
              <Card className="border-none shadow-sm bg-white">
                <CardHeader>
                  <CardTitle className="text-xl">SME Fiscal Logic</CardTitle>
                  <CardDescription>Define your supermarket's tax tiering based on current SME law thresholds.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">SME Tax Tier</Label>
                      <Select 
                        value={localSettings.smeTaxTier} 
                        onValueChange={(val) => updateSetting('smeTaxTier', val)}
                      >
                        <SelectTrigger className="bg-muted/30 border-none h-11 font-bold">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Small">Small SME (Turnover &lt; 25M)</SelectItem>
                          <SelectItem value="Medium">Medium SME (25M - 100M)</SelectItem>
                          <SelectItem value="Large">Large SME (Turnover &gt; 100M)</SelectItem>
                        </SelectContent>
                      </Select>
                      <p className="text-[10px] text-muted-foreground">Adjusts CIT and VAT calculation logic across analytics.</p>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Tax ID (TIN)</Label>
                      <Input 
                        value={localSettings.tin} 
                        onChange={(e) => updateSetting('tin', e.target.value)}
                        className="bg-muted/30 border-none h-11 font-mono uppercase"
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-primary/5 rounded-xl border border-primary/10">
                    <div className="space-y-0.5">
                      <Label className="font-bold">Auto-Apply SME Exemptions</Label>
                      <p className="text-xs text-muted-foreground">Automatically zero tax for small SME tier turnover.</p>
                    </div>
                    <Switch 
                      checked={localSettings.autoTax} 
                      onCheckedChange={(val) => updateSetting('autoTax', val)}
                    />
                  </div>
                </CardContent>
                <CardFooter className="bg-muted/20 border-t p-4 flex justify-end">
                  <Button className="gap-2 font-bold" onClick={() => handleSave('Fiscal')} disabled={saving}>
                    {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} Commit Fiscal Logic
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            {/* Replenishment Strategy */}
            <TabsContent value="inventory" className="m-0 space-y-6">
              <Card className="border-none shadow-sm bg-white">
                <CardHeader>
                  <CardTitle className="text-xl">Replenishment Logic</CardTitle>
                  <CardDescription>Configure how the system identifies critical stock levels and replenishment needs.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Default Replenishment Buffer (%)</Label>
                      <Input 
                        type="number"
                        value={localSettings.replenishmentBuffer} 
                        onChange={(e) => updateSetting('replenishmentBuffer', Number(e.target.value))}
                        className="bg-muted/30 border-none h-11 font-bold"
                      />
                      <p className="text-[10px] text-muted-foreground italic">Extra stock level to maintain above minimum for volatile SKUs.</p>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-red-50 text-red-700 rounded-xl border border-red-100">
                      <div className="space-y-0.5">
                        <Label className="font-bold">Critical Stock Alerts</Label>
                        <p className="text-xs text-red-600/70">Push notifications to Admin when SKU falls below threshold + buffer.</p>
                      </div>
                      <Switch checked />
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="bg-muted/20 border-t p-4 flex justify-end">
                  <Button className="gap-2 font-bold" onClick={() => handleSave('Inventory')} disabled={saving}>
                    <Save className="h-4 w-4" /> Save Strategy
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            {/* Business Info */}
            <TabsContent value="business" className="m-0 space-y-6">
              <Card className="border-none shadow-sm bg-white">
                <CardHeader>
                  <CardTitle className="text-xl">Branding & Locales</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Business Trading Name</Label>
                      <Input 
                        value={localSettings.businessName} 
                        onChange={(e) => updateSetting('businessName', e.target.value)}
                        className="bg-muted/30 border-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Currency</Label>
                      <Select value={localSettings.currency} onValueChange={(val) => updateSetting('currency', val)}>
                        <SelectTrigger className="bg-muted/30 border-none"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="NGN">Naira (₦)</SelectItem>
                          <SelectItem value="USD">Dollar ($)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="bg-muted/20 border-t p-4 flex justify-end">
                  <Button onClick={() => handleSave('Business')} className="font-bold">Commit Identity</Button>
                </CardFooter>
              </Card>
            </TabsContent>

            {/* System Interface */}
            <TabsContent value="system" className="m-0 space-y-6">
              <Card className="border-none shadow-sm bg-white">
                <CardHeader>
                  <CardTitle className="text-xl">UI Preferences</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between p-4 border rounded-xl">
                    <div className="space-y-0.5">
                      <Label className="font-bold">Dark Mode Interface</Label>
                      <p className="text-xs text-muted-foreground">Enable high-contrast dark theme for low-light environments.</p>
                    </div>
                    <Switch 
                      checked={localSettings.theme === 'dark'} 
                      onCheckedChange={(checked) => updateSetting('theme', checked ? 'dark' : 'light')} 
                    />
                  </div>
                </CardContent>
                <CardFooter className="bg-muted/20 border-t p-4 flex justify-end">
                  <Button onClick={() => handleSave('System')} className="font-bold">Update Interface</Button>
                </CardFooter>
              </Card>
            </TabsContent>

            {/* Developer Tools */}
            <TabsContent value="developer" className="m-0 space-y-6">
              <Card className="border-none shadow-sm bg-white">
                <CardHeader>
                  <CardTitle className="text-xl text-destructive flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5" /> Data Maintenance Tools
                  </CardTitle>
                  <CardDescription>Utilities for database seeding and management during testing phase.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-muted/30 rounded-xl border border-dashed flex flex-col md:flex-row items-center justify-between gap-4">
                    <div>
                      <p className="font-bold">Seed Sample Data</p>
                      <p className="text-xs text-muted-foreground">Populate all modules with realistic supermarket records.</p>
                    </div>
                    <Button onClick={seedDummyData} disabled={seeding} className="gap-2 font-bold min-w-[160px]">
                      {seeding ? <Loader2 className="h-4 w-4 animate-spin" /> : <Database className="h-4 w-4" />} Seed Database
                    </Button>
                  </div>

                  <div className="p-4 bg-destructive/5 rounded-xl border border-destructive/20 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div>
                      <p className="font-bold text-destructive">Wipe All Records</p>
                      <p className="text-xs text-destructive/70">Permanently delete all products, orders, expenses, and staff.</p>
                    </div>
                    <Button variant="destructive" onClick={clearDatabase} disabled={seeding} className="gap-2 font-bold min-w-[160px]">
                      {seeding ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />} Clear All Data
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
