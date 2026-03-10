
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
  LogOut,
  ChevronRight,
  ExternalLink
} from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { useSession } from "@/lib/store";

export default function SettingsPage() {
  const { user } = useSession();
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState("profile");

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSave = (section: string) => {
    toast({
      title: "Settings Updated",
      description: `Your ${section} preferences have been saved successfully.`,
    });
  };

  if (!mounted) return null;

  return (
    <div className="h-full flex flex-col bg-muted/20">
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
              <Card>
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
                      <Input defaultValue={user?.name || "Alex Manager"} />
                    </div>
                    <div className="space-y-2">
                      <Label>Email Address</Label>
                      <Input defaultValue={user?.email || "alex@marketflow.com"} />
                    </div>
                    <div className="space-y-2">
                      <Label>Phone Number</Label>
                      <Input placeholder="+234 800 000 0000" />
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
                    <Button variant="outline" className="text-primary border-primary">Change Password</Button>
                  </div>

                  <Separator />

                  <div className="space-y-4 pt-2">
                    <h3 className="font-bold flex items-center gap-2"><History className="h-4 w-4 text-muted-foreground" /> Login Activity</h3>
                    <div className="space-y-2 border rounded-lg overflow-hidden">
                      {[
                        { device: 'MacBook Pro - Lagos, NG', time: 'Active now', status: 'success' },
                        { device: 'iPhone 15 - Abuja, NG', time: '2 hours ago', status: 'default' },
                      ].map((log, i) => (
                        <div key={i} className="flex items-center justify-between p-3 bg-muted/30 text-xs border-b last:border-0">
                          <span className="font-medium">{log.device}</span>
                          <span className="text-muted-foreground">{log.time}</span>
                        </div>
                      ))}
                    </div>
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
              <Card>
                <CardHeader>
                  <CardTitle>Business Identity</CardTitle>
                  <CardDescription>Company details used for invoices, receipts, and system branding.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-6">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label>Supermarket Name</Label>
                        <Input defaultValue="MarketFlow Premium Supermarket" />
                      </div>
                      <div className="space-y-2">
                        <Label>Default Currency</Label>
                        <Select defaultValue="USD">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="USD">USD ($)</SelectItem>
                            <SelectItem value="NGN">NGN (₦)</SelectItem>
                            <SelectItem value="EUR">EUR (€)</SelectItem>
                            <SelectItem value="GBP">GBP (£)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Headquarters Address</Label>
                      <Input defaultValue="123 Supermarket Blvd, Lagos State, Nigeria" />
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label>Support Email</Label>
                        <Input defaultValue="support@marketflow.com" />
                      </div>
                      <div className="space-y-2">
                        <Label>Business Phone</Label>
                        <Input defaultValue="+234 123 456 7890" />
                      </div>
                    </div>

                    <div className="space-y-4 p-4 bg-muted/20 rounded-xl border border-dashed">
                      <Label className="text-sm font-bold">Business Logo</Label>
                      <div className="flex items-center gap-4">
                        <div className="h-20 w-40 bg-white border rounded-lg flex items-center justify-center text-primary font-black italic">
                          MARKETFLOW
                        </div>
                        <Button variant="outline" size="sm">Replace Logo</Button>
                      </div>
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
              <Card>
                <CardHeader>
                  <CardTitle>Tax Configuration</CardTitle>
                  <CardDescription>Configure VAT rates and regulatory identification details.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label>VAT Rate (%)</Label>
                      <Input type="number" defaultValue="15.0" />
                      <p className="text-[10px] text-muted-foreground italic">Default rate applied to all POS transactions.</p>
                    </div>
                    <div className="space-y-2">
                      <Label>Tax Identification Number (TIN)</Label>
                      <Input defaultValue="TIN-12345678-001" />
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="text-base">Automatic Tax Calculation</Label>
                        <p className="text-sm text-muted-foreground">Automatically calculate and apply VAT to all new orders.</p>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <Separator />

                    <div className="space-y-2">
                      <Label>Default Export Format</Label>
                      <Select defaultValue="PDF">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="PDF">PDF (Audit Ready)</SelectItem>
                          <SelectItem value="CSV">CSV (Spreadsheet)</SelectItem>
                          <SelectItem value="JSON">JSON (API Export)</SelectItem>
                        </SelectContent>
                      </Select>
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
                  <CardTitle>Financial Preferences</CardTitle>
                  <CardDescription>Reporting periods and profit margin calculation logic.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Profit Calculation Mode</Label>
                      <Select defaultValue="net">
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
                      <Select defaultValue="monthly">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="daily">Daily Recap</SelectItem>
                          <SelectItem value="weekly">Weekly Cycle</SelectItem>
                          <SelectItem value="monthly">Monthly Audit</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Currency Formatting</Label>
                    <Select defaultValue="standard">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="standard">$1,234.56</SelectItem>
                        <SelectItem value="simple">$1234.5</SelectItem>
                        <SelectItem value="k-notation">$1.2k</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Separator />

                  <div className="space-y-3">
                    <Label>Default Expense Categories</Label>
                    <div className="flex flex-wrap gap-2">
                      {['Salaries', 'Utilities', 'Maintenance', 'Stock', 'Logistics'].map(cat => (
                        <Badge key={cat} variant="secondary" className="px-3 py-1">{cat}</Badge>
                      ))}
                      <Button variant="outline" size="sm" className="h-6 rounded-full border-dashed">+</Button>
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
              <Card>
                <CardHeader>
                  <CardTitle>Inventory Parameters</CardTitle>
                  <CardDescription>Global thresholds for stock replenishment and catalog defaults.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Global Low-Stock Threshold</Label>
                      <Input type="number" defaultValue="10" />
                    </div>
                    <div className="space-y-2">
                      <Label>Default Reorder Quantity</Label>
                      <Input type="number" defaultValue="50" />
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Automated Restock Notifications</Label>
                      <p className="text-xs text-muted-foreground">Alert managers immediately when stock hits threshold.</p>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <Separator />

                  <div className="space-y-3">
                    <Label>Catalog Categories</Label>
                    <div className="flex flex-wrap gap-2">
                      {['Groceries', 'Beverages', 'Household', 'Snacks', 'Pharmacy'].map(cat => (
                        <Badge key={cat} variant="outline" className="px-3 py-1 font-bold">{cat}</Badge>
                      ))}
                      <Button variant="outline" size="sm" className="h-6 border-dashed">+</Button>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="bg-muted/30 border-t p-4">
                  <Button className="ml-auto gap-2" onClick={() => handleSave('Inventory')}>
                    <Save className="h-4 w-4" /> Save Inventory Rules
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            {/* 6. Order Settings */}
            <TabsContent value="orders" className="m-0 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Order Lifecycle & Receipts</CardTitle>
                  <CardDescription>Processing rules and receipt template preferences.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Default Initial Status</Label>
                      <Select defaultValue="Pending">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Pending">Pending Audit</SelectItem>
                          <SelectItem value="Processing">Immediate Processing</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Receipt Style</Label>
                      <Select defaultValue="thermal">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="thermal">Thermal (Compact)</SelectItem>
                          <SelectItem value="a4">Standard A4 (Detailed)</SelectItem>
                          <SelectItem value="digital">Digital Only (Eco)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label>Accepted Payment Methods</Label>
                    <div className="grid gap-3">
                      {['Cash', 'Credit Card', 'Mobile Transfer', 'Store Credit'].map(method => (
                        <div key={method} className="flex items-center justify-between p-3 border rounded-lg">
                          <span className="text-sm font-medium">{method}</span>
                          <Switch defaultChecked />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Delivery Partner Options</Label>
                    <Select defaultValue="hybrid">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="inhouse">In-House Only</SelectItem>
                        <SelectItem value="thirdparty">Third-Party Partners</SelectItem>
                        <SelectItem value="hybrid">Hybrid (Both)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
                <CardFooter className="bg-muted/30 border-t p-4">
                  <Button className="ml-auto gap-2" onClick={() => handleSave('Orders')}>
                    <Save className="h-4 w-4" /> Update Order Logic
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            {/* 7. Notifications */}
            <TabsContent value="notifications" className="m-0 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Alert Preferences</CardTitle>
                  <CardDescription>Choose how you want to be notified of critical system events.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    {[
                      { title: 'Email Alerts', desc: 'Receive daily financial recaps via email.', icon: Bell },
                      { title: 'In-App Notifications', desc: 'Real-time alerts for system events.', icon: Bell },
                      { title: 'Low Stock Alerts', desc: 'Notify when inventory items hit thresholds.', icon: Package },
                      { title: 'Daily Revenue Target', desc: 'Notify when daily sales goal is reached.', icon: Wallet },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between gap-4">
                        <div className="space-y-0.5">
                          <Label className="font-bold">{item.title}</Label>
                          <p className="text-xs text-muted-foreground">{item.desc}</p>
                        </div>
                        <Switch defaultChecked />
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

            {/* 8. User & Role Management */}
            <TabsContent value="users" className="m-0 space-y-6">
              <Card className="border-primary/20 bg-primary/5">
                <CardHeader>
                  <CardTitle className="text-primary flex items-center gap-2">
                    <Users className="h-6 w-6" /> User Management
                  </CardTitle>
                  <CardDescription className="text-primary/70">
                    Personnel provisioning and advanced role assignments.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm font-medium">
                    This section is managed through the central Staff Portal.
                  </p>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="p-4 bg-white border rounded-xl space-y-2">
                      <h4 className="font-bold text-sm">Active Staff</h4>
                      <p className="text-2xl font-black">12</p>
                    </div>
                    <div className="p-4 bg-white border rounded-xl space-y-2">
                      <h4 className="font-bold text-sm">Role Definitions</h4>
                      <p className="text-2xl font-black">4</p>
                    </div>
                  </div>
                  <Link href="/dashboard/staff">
                    <Button className="w-full gap-2 font-bold" variant="default">
                      Go to Staff Management <ExternalLink className="h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </TabsContent>

            {/* 9. System Preferences */}
            <TabsContent value="system" className="m-0 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>System Environment</CardTitle>
                  <CardDescription>Global app behavior, localization, and data management.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2"><Languages className="h-4 w-4" /> Interface Language</Label>
                      <Select defaultValue="en">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="en">English (Default)</SelectItem>
                          <SelectItem value="fr">French</SelectItem>
                          <SelectItem value="es">Spanish</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2"><Clock className="h-4 w-4" /> System Timezone</Label>
                      <Select defaultValue="wat">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="wat">West Africa Time (GMT+1)</SelectItem>
                          <SelectItem value="utc">UTC / GMT</SelectItem>
                          <SelectItem value="est">Eastern Standard Time</SelectItem>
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
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 bg-white shadow-sm"><Sun className="h-4 w-4" /></Button>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0"><Moon className="h-4 w-4" /></Button>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4 pt-2">
                    <h3 className="font-bold flex items-center gap-2 text-destructive"><Database className="h-4 w-4" /> Data Management</h3>
                    <div className="p-4 bg-destructive/5 border border-destructive/20 rounded-xl space-y-4">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-sm font-bold">Manual Backup</p>
                          <p className="text-[10px] text-muted-foreground">Download a complete snapshot of your data.</p>
                        </div>
                        <Button variant="outline" size="sm">Download Backup</Button>
                      </div>
                      <Separator className="bg-destructive/10" />
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-sm font-bold text-destructive">Factory Reset</p>
                          <p className="text-[10px] text-muted-foreground">Wipe all inventory and transaction history.</p>
                        </div>
                        <Button variant="destructive" size="sm">Wipe Data</Button>
                      </div>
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

