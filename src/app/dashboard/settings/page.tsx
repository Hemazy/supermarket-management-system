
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
  LayoutTemplate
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
  businessName: 'MarketFlow Premium Supermarket',
  address: '123 Supermarket Blvd, Lagos, Nigeria',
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
  const { data: remoteSettings, loading: settingsLoading } = useDoc<any>(settingsRef);

  const [localSettings, setLocalSettings] = useState<any>(DEFAULT_SETTINGS);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (remoteSettings) {
      setLocalSettings({ ...DEFAULT_SETTINGS, ...remoteSettings });
    }
  }, [remoteSettings]);

  const handleSave = async (section: string) => {
    if (!firestore || !settingsRef) return;

    try {
      await setDoc(settingsRef, localSettings, { merge: true });
      toast({
        title: "Settings Updated",
        description: `Your ${section} preferences have been synchronized.`,
      });
    } catch (error) {
      toast({
        title: "Update Failed",
        description: "Could not save settings.",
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
        <p className="text-muted-foreground font-body">Complete control over your supermarket's digital operations.</p>
      </div>

      <div className="flex-1 overflow-hidden p-6">
        <Tabs defaultValue="profile" className="flex flex-col lg:flex-row gap-8 h-full">
          <TabsList className="flex flex-col h-auto bg-transparent border-none p-0 lg:w-64 space-y-1">
            {[
              { id: 'profile', label: '1. Profile Settings', icon: User },
              { id: 'business', label: '2. Business Info', icon: Store },
              { id: 'tax', label: '3. Tax Settings', icon: Receipt },
              { id: 'financial', label: '4. Financial Settings', icon: Wallet },
              { id: 'inventory', label: '5. Inventory Settings', icon: Package },
              { id: 'orders', label: '6. Order Settings', icon: ClipboardList },
              { id: 'notifications', label: '7. Notifications', icon: Bell },
              { id: 'users', label: '8. User & Roles', icon: Users },
              { id: 'system', label: '9. System Preferences', icon: SettingsIcon },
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

          <div className="flex-1 overflow-y-auto pr-2 pb-24 space-y-6">
            {/* 1. Profile Settings */}
            <TabsContent value="profile" className="m-0 space-y-6">
              <Card className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle>Profile Information</CardTitle>
                  <CardDescription>Manage your identity and administrator credentials.</CardDescription>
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
                      <h3 className="font-bold text-lg">{localSettings.adminName || user?.name}</h3>
                      <p className="text-sm text-muted-foreground">{localSettings.adminEmail || user?.email}</p>
                      <Badge className="bg-primary/5 text-primary border-primary/10">Active Session</Badge>
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Full Admin Name</Label>
                      <Input 
                        value={localSettings.adminName} 
                        onChange={(e) => updateSetting('adminName', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Admin Email Address</Label>
                      <Input 
                        value={localSettings.adminEmail} 
                        onChange={(e) => updateSetting('adminEmail', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Phone Number</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input 
                          className="pl-10"
                          value={localSettings.adminPhone} 
                          onChange={(e) => updateSetting('adminPhone', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4 pt-2">
                    <h3 className="font-bold flex items-center gap-2 text-primary"><ShieldCheck className="h-4 w-4" /> Password Security</h3>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label>New Password</Label>
                        <Input type="password" placeholder="Leave blank to keep current" />
                      </div>
                      <div className="space-y-2">
                        <Label>Confirm Password</Label>
                        <Input type="password" placeholder="Confirm new password" />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4">
                    <h3 className="font-bold flex items-center gap-2 text-muted-foreground mb-4"><History className="h-4 w-4" /> Login History</h3>
                    <div className="text-xs space-y-2 p-3 bg-muted/30 rounded-lg">
                      <div className="flex justify-between">
                        <span>Lagos, Nigeria • Current Session</span>
                        <span className="text-muted-foreground">Just now</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Lagos, Nigeria • Chrome / Windows</span>
                        <span className="text-muted-foreground">2 hours ago</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="bg-muted/30 border-t p-4">
                  <Button className="ml-auto gap-2" onClick={() => handleSave('Profile')}>
                    <Save className="h-4 w-4" /> Save Profile
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            {/* 2. Business Info */}
            <TabsContent value="business" className="m-0 space-y-6">
              <Card className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle>Business Identity</CardTitle>
                  <CardDescription>Configure branding and contact details for the supermarket.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-6">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label>Supermarket Name</Label>
                        <Input 
                          value={localSettings.businessName} 
                          onChange={(e) => updateSetting('businessName', e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Default Currency</Label>
                        <Select 
                          value={localSettings.currency} 
                          onValueChange={(val) => updateSetting('currency', val)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="NGN">Naira (₦)</SelectItem>
                            <SelectItem value="USD">USD ($)</SelectItem>
                            <SelectItem value="EUR">EUR (€)</SelectItem>
                            <SelectItem value="GBP">GBP (£)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Primary Business Address</Label>
                      <Input 
                        value={localSettings.address} 
                        onChange={(e) => updateSetting('address', e.target.value)}
                      />
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label>Business Support Email</Label>
                        <Input 
                          value={localSettings.contactEmail} 
                          onChange={(e) => updateSetting('contactEmail', e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Business Logo (URL)</Label>
                        <Input placeholder="https://..." />
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="bg-muted/30 border-t p-4">
                  <Button className="ml-auto gap-2" onClick={() => handleSave('Business')}>
                    <Save className="h-4 w-4" /> Save Business Info
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            {/* 3. Tax Settings */}
            <TabsContent value="tax" className="m-0 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Tax & Compliance</CardTitle>
                  <CardDescription>Regulatory tax rates and identification management.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label>VAT Rate (%)</Label>
                      <Input 
                        type="number" 
                        value={localSettings.vatRate} 
                        onChange={(e) => updateSetting('vatRate', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Tax Identification Number (TIN)</Label>
                      <Input 
                        value={localSettings.tin} 
                        onChange={(e) => updateSetting('tin', e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Automatic Tax Calculation</Label>
                      <p className="text-xs text-muted-foreground">Always include VAT on POS receipts automatically.</p>
                    </div>
                    <Switch 
                      checked={localSettings.autoTax} 
                      onCheckedChange={(val) => updateSetting('autoTax', val)}
                    />
                  </div>
                  <Separator />
                  <div className="space-y-4">
                    <Label className="text-xs font-bold uppercase">Export Format for Tax Audits</Label>
                    <div className="flex gap-4">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="csv" defaultChecked />
                        <label htmlFor="csv" className="text-sm">CSV Spreadsheet</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="pdf" defaultChecked />
                        <label htmlFor="pdf" className="text-sm">PDF Official Report</label>
                      </div>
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
              <Card>
                <CardHeader>
                  <CardTitle>Financial & Reporting</CardTitle>
                  <CardDescription>Configure how profit and revenue are calculated and formatted.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Profit Calculation Mode</Label>
                      <Select 
                        value={localSettings.profitMode} 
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
                    <div className="space-y-2">
                      <Label>Default Reporting Period</Label>
                      <Select 
                        value={localSettings.reportingPeriod} 
                        onValueChange={(val) => updateSetting('reportingPeriod', val)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="daily">Daily Performance</SelectItem>
                          <SelectItem value="weekly">Weekly Rollup</SelectItem>
                          <SelectItem value="monthly">Monthly Audit</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Default Expense Categories (CSV)</Label>
                    <Input defaultValue="Salaries, Utilities, Delivery, Marketing, Others" />
                  </div>
                </CardContent>
                <CardFooter className="bg-muted/30 border-t p-4">
                  <Button className="ml-auto gap-2" onClick={() => handleSave('Financial')}>
                    <Save className="h-4 w-4" /> Update Finance Defaults
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            {/* 5. Inventory Settings */}
            <TabsContent value="inventory" className="m-0 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Inventory Controls</CardTitle>
                  <CardDescription>Global thresholds and restocking defaults.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Global Low-Stock Threshold</Label>
                      <Input 
                        type="number" 
                        value={localSettings.lowStockThreshold} 
                        onChange={(e) => updateSetting('lowStockThreshold', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Default Reorder Quantity</Label>
                      <Input 
                        type="number" 
                        value={localSettings.reorderQuantity} 
                        onChange={(e) => updateSetting('reorderQuantity', e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Default Product Categories (CSV)</Label>
                    <Input defaultValue="Groceries, Beverages, Snacks, Household items, Electronics" />
                  </div>
                </CardContent>
                <CardFooter className="bg-muted/30 border-t p-4">
                  <Button className="ml-auto gap-2" onClick={() => handleSave('Inventory')}>
                    <Save className="h-4 w-4" /> Save Inventory Parameters
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            {/* 6. Order Settings */}
            <TabsContent value="orders" className="m-0 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Order Fulfillment</CardTitle>
                  <CardDescription>Configure payment methods and order lifecycle defaults.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Default Initial Order Status</Label>
                      <Select 
                        value={localSettings.defaultOrderStatus} 
                        onValueChange={(val) => updateSetting('defaultOrderStatus', val)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Pending">Pending</SelectItem>
                          <SelectItem value="Processing">Processing</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Label className="text-xs font-bold uppercase">Accepted Payment Methods</Label>
                    <div className="flex flex-wrap gap-6">
                      {['Cash', 'Card', 'Bank Transfer', 'Mobile Wallet'].map((method) => (
                        <div key={method} className="flex items-center space-x-2">
                          <Checkbox id={method} defaultChecked={localSettings.paymentMethods?.includes(method)} />
                          <label htmlFor={method} className="text-sm">{method}</label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <Label className="text-xs font-bold uppercase flex items-center gap-2"><LayoutTemplate className="h-4 w-4" /> Receipt Template</Label>
                    <div className="grid grid-cols-3 gap-4">
                      {['Classic', 'Modern', 'Thermal'].map(t => (
                        <div key={t} className={`p-4 border rounded-xl text-center cursor-pointer transition-all ${t === 'Thermal' ? 'border-primary ring-2 ring-primary/20 bg-primary/5' : 'hover:bg-muted'}`}>
                          <p className="font-bold text-xs">{t}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="bg-muted/30 border-t p-4">
                  <Button className="ml-auto gap-2" onClick={() => handleSave('Orders')}>
                    <Save className="h-4 w-4" /> Save Order Rules
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            {/* 7. Notifications */}
            <TabsContent value="notifications" className="m-0 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>System Notifications</CardTitle>
                  <CardDescription>Control how the system alerts you of important events.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    {[
                      { id: 'emailAlerts', label: 'Email Notifications', desc: 'Send daily summaries to admin email.' },
                      { id: 'systemAlerts', label: 'In-App System Alerts', desc: 'Show toast notifications for live events.' },
                      { id: 'stockNotifications', label: 'Low-Stock Alerts', desc: 'Warn when items hit minimum threshold.' },
                      { id: 'salesAlerts', label: 'Sales Threshold Alerts', desc: 'Alert when daily revenue target is met.' },
                    ].map((n) => (
                      <div key={n.id} className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label>{n.label}</Label>
                          <p className="text-xs text-muted-foreground">{n.desc}</p>
                        </div>
                        <Switch 
                          checked={localSettings[n.id]} 
                          onCheckedChange={(val) => updateSetting(n.id, val)}
                        />
                      </div>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="bg-muted/30 border-t p-4">
                  <Button className="ml-auto gap-2" onClick={() => handleSave('Notifications')}>
                    <Save className="h-4 w-4" /> Save Preferences
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            {/* 8. User & Roles */}
            <TabsContent value="users" className="m-0 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>User & Role Governance</CardTitle>
                  <CardDescription>Manage who has access to the management portal.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="p-12 text-center border-2 border-dashed rounded-xl bg-muted/20">
                    <Users className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                    <h3 className="font-bold mb-2">Detailed Role Management</h3>
                    <p className="text-sm text-muted-foreground mb-6 max-w-sm mx-auto">Configure granular permissions for Accountants, Managers, and Cashiers.</p>
                    <Button asChild variant="outline" className="border-primary text-primary">
                      <a href="/dashboard/staff">Open Staff Management Center</a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* 9. System Preferences */}
            <TabsContent value="system" className="m-0 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>System Environment</CardTitle>
                  <CardDescription>Localization, theme, and data management.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2"><Languages className="h-4 w-4" /> Language</Label>
                      <Select 
                        value={localSettings.language} 
                        onValueChange={(val) => updateSetting('language', val)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="en">English (Nigeria)</SelectItem>
                          <SelectItem value="fr">French</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2"><Clock className="h-4 w-4" /> System Timezone</Label>
                      <Select 
                        value={localSettings.timezone} 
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
                        {localSettings.theme === 'dark' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />} Visual Theme
                      </Label>
                      <p className="text-xs text-muted-foreground">Toggle between Light and Dark interface modes.</p>
                    </div>
                    <div className="flex items-center gap-2 bg-muted p-1 rounded-lg">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className={`h-8 w-8 p-0 ${localSettings.theme !== 'dark' ? 'bg-white shadow-sm' : ''}`}
                        onClick={() => updateSetting('theme', 'light')}
                      >
                        <Sun className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className={`h-8 w-8 p-0 ${localSettings.theme === 'dark' ? 'bg-white shadow-sm' : ''}`}
                        onClick={() => updateSetting('theme', 'dark')}
                      >
                        <Moon className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <Separator />

                  <div className="p-4 bg-primary/5 border rounded-lg">
                    <h3 className="text-sm font-bold text-primary mb-2 flex items-center gap-2"><Save className="h-4 w-4" /> Backup Settings</h3>
                    <p className="text-xs text-muted-foreground mb-4">MarketFlow automatically backs up your Firestore data every 24 hours.</p>
                    <Button size="sm" variant="outline" className="text-[10px] font-bold uppercase tracking-widest">Trigger Manual Backup</Button>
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
