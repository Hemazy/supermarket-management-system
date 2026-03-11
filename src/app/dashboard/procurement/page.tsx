"use client"

import { useState, useMemo } from "react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Truck, 
  Plus, 
  Search, 
  Calendar as CalendarIcon,
  Download,
  MoreVertical,
  History,
  Factory,
  PackageCheck,
  TrendingUp,
  Loader2
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { useCollection, useFirestore } from "@/firebase";
import { collection, addDoc, doc, updateDoc, increment } from "firebase/firestore";
import { Purchase, Product } from "@/lib/types";
import { format } from "date-fns";
import { toast } from "@/hooks/use-toast";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogFooter,
  DialogTrigger 
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";

export default function ProcurementPage() {
  const firestore = useFirestore();
  const purchasesQuery = useMemo(() => firestore ? collection(firestore, 'purchases') : null, [firestore]);
  const productsQuery = useMemo(() => firestore ? collection(firestore, 'products') : null, [firestore]);
  
  const { data: purchases, loading } = useCollection<Purchase>(purchasesQuery);
  const { data: products } = useCollection<Product>(productsQuery);

  const [searchQuery, setSearchQuery] = useState("");
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  // New Purchase Form State
  const [newPurchase, setNewPurchase] = useState({
    supplierName: "",
    invoiceNumber: "",
    productId: "",
    quantity: "",
    costPrice: "",
  });

  const filteredPurchases = useMemo(() => {
    if (!purchases) return [];
    return purchases.filter(p => 
      p.supplierName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.invoiceNumber?.toLowerCase().includes(searchQuery.toLowerCase())
    ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [purchases, searchQuery]);

  const totalProcured = useMemo(() => 
    filteredPurchases.reduce((acc, p) => acc + p.totalCost, 0)
  , [filteredPurchases]);

  const handleAddPurchase = async () => {
    if (!firestore || !newPurchase.productId || !newPurchase.quantity || !newPurchase.costPrice) return;

    setSaving(true);
    const selectedProduct = products?.find(p => p.id === newPurchase.productId);
    
    const purchaseData: any = {
      supplierName: newPurchase.supplierName,
      invoiceNumber: newPurchase.invoiceNumber,
      items: [{
        productId: newPurchase.productId,
        name: selectedProduct?.name || "Unknown Product",
        quantity: Number(newPurchase.quantity),
        costPrice: Number(newPurchase.costPrice)
      }],
      totalCost: Number(newPurchase.quantity) * Number(newPurchase.costPrice),
      date: new Date().toISOString().split('T')[0],
      status: 'Received'
    };

    try {
      await addDoc(collection(firestore, 'purchases'), purchaseData);
      
      // Update inventory stock
      const productRef = doc(firestore, 'products', newPurchase.productId);
      await updateDoc(productRef, {
        stock: increment(Number(newPurchase.quantity)),
        costPrice: Number(newPurchase.costPrice) // Update cost price based on latest purchase
      });

      toast({
        title: "Procurement Logged",
        description: `Successfully added ${newPurchase.quantity} units of ${selectedProduct?.name}. Inventory updated.`,
      });
      setIsAddOpen(false);
      setNewPurchase({ supplierName: "", invoiceNumber: "", productId: "", quantity: "", costPrice: "" });
    } catch (e) {
      toast({
        title: "Error",
        description: "Failed to record purchase. Check permissions.",
        variant: "destructive"
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="flex h-full items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;

  return (
    <div className="space-y-6 p-6 pb-24 overflow-y-auto h-full bg-muted/20 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold text-primary flex items-center gap-2">
            <Truck className="h-8 w-8" /> Wholesale Procurement
          </h1>
          <p className="text-muted-foreground font-body">Manage wholesale purchases directly from manufacturers and regional suppliers.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 bg-white">
            <Download className="h-4 w-4" /> Export Ledger
          </Button>
          <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2 font-bold shadow-lg">
                <Plus className="h-5 w-5" /> Log Wholesale Purchase
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Wholesale Procurement Record</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label>Supplier / Manufacturer Name</Label>
                  <Input 
                    placeholder="e.g. Dangote Refineries, Unilever PLC" 
                    value={newPurchase.supplierName}
                    onChange={(e) => setNewPurchase({...newPurchase, supplierName: e.target.value})}
                  />
                </div>
                <div className="grid gap-2">
                  <Label>Invoice Number</Label>
                  <Input 
                    placeholder="INV-2025-001" 
                    value={newPurchase.invoiceNumber}
                    onChange={(e) => setNewPurchase({...newPurchase, invoiceNumber: e.target.value})}
                  />
                </div>
                <div className="grid gap-2">
                  <Label>Select Product</Label>
                  <Select onValueChange={(val) => setNewPurchase({...newPurchase, productId: val})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select product to replenish" />
                    </SelectTrigger>
                    <SelectContent>
                      {products?.map(p => (
                        <SelectItem key={p.id} value={p.id}>{p.name} (Current: {p.stock})</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label>Quantity (Units)</Label>
                    <Input 
                      type="number" 
                      value={newPurchase.quantity}
                      onChange={(e) => setNewPurchase({...newPurchase, quantity: e.target.value})}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label>Unit Cost Price (₦)</Label>
                    <Input 
                      type="number" 
                      value={newPurchase.costPrice}
                      onChange={(e) => setNewPurchase({...newPurchase, costPrice: e.target.value})}
                    />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddOpen(false)}>Cancel</Button>
                <Button onClick={handleAddPurchase} disabled={saving}>
                  {saving ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <PackageCheck className="h-4 w-4 mr-2" />}
                  Confirm Delivery
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="bg-white border-none shadow-sm">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
              <Factory className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Total Procured Value</p>
              <p className="text-2xl font-black">₦{totalProcured.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white border-none shadow-sm">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-green-50 text-green-600 rounded-xl">
              <History className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Active Suppliers</p>
              <p className="text-2xl font-black">{new Set(filteredPurchases.map(p => p.supplierName)).size}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white border-none shadow-sm">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-primary/10 text-primary rounded-xl">
              <TrendingUp className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Units Received (MTD)</p>
              <p className="text-2xl font-black">
                {filteredPurchases.reduce((acc, p) => acc + p.items.reduce((iAcc, item) => iAcc + item.quantity, 0), 0)}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex items-center gap-4 bg-white p-4 rounded-xl border shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search by supplier or invoice..." 
            className="pl-10 h-10 border-none bg-muted/30"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="rounded-xl border bg-white overflow-hidden shadow-sm">
        <Table>
          <TableHeader className="bg-muted/30">
            <TableRow>
              <TableHead className="font-bold">Supplier / Manufacturer</TableHead>
              <TableHead className="font-bold">Invoice #</TableHead>
              <TableHead className="font-bold">Item Details</TableHead>
              <TableHead className="font-bold">Date</TableHead>
              <TableHead className="font-bold">Total Cost</TableHead>
              <TableHead className="font-bold">Status</TableHead>
              <TableHead className="text-right font-bold">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredPurchases.length > 0 ? (
              filteredPurchases.map((purchase) => (
                <TableRow key={purchase.id} className="hover:bg-muted/10 transition-colors">
                  <TableCell className="font-bold">{purchase.supplierName}</TableCell>
                  <TableCell className="font-mono text-xs">{purchase.invoiceNumber || 'N/A'}</TableCell>
                  <TableCell>
                    {purchase.items.map((item, idx) => (
                      <div key={idx} className="text-xs">
                        <span className="font-bold">{item.name}</span> x {item.quantity} 
                        <span className="text-muted-foreground ml-1">(₦{item.costPrice})</span>
                      </div>
                    ))}
                  </TableCell>
                  <TableCell className="text-xs">{format(new Date(purchase.date), "dd MMM yyyy")}</TableCell>
                  <TableCell className="font-black text-primary">₦{purchase.totalCost.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge className="bg-green-100 text-green-700 hover:bg-green-100">{purchase.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={7} className="h-32 text-center text-muted-foreground italic">
                  No procurement records found. Log your first wholesale delivery above.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
