
"use client"

import { useState, useEffect, useMemo } from "react";
import { ProductDialog } from "@/components/inventory/product-dialog";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button as UIButton } from "@/components/ui/button";
import { Edit2, Trash2, Search, AlertTriangle, ArrowUpCircle, Loader2, Package, TrendingUp } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Product } from "@/lib/types";
import Image from "next/image";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogFooter,
  DialogDescription,
  DialogTrigger
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCollection, useFirestore } from "@/firebase";
import { collection, doc, updateDoc, deleteDoc } from "firebase/firestore";

export default function ProductsPage() {
  const firestore = useFirestore();
  const productsQuery = useMemo(() => firestore ? collection(firestore, 'products') : null, [firestore]);
  const { data: products, loading: productsLoading } = useCollection<Product>(productsQuery);

  const [searchQuery, setSearchQuery] = useState("");
  const [viewFilter, setViewFilter] = useState("all");
  const [restockProduct, setRestockProduct] = useState<Product | null>(null);
  const [restockAmount, setRestockAmount] = useState("");

  const filteredProducts = useMemo(() => {
    if (!products) return [];
    return products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            p.category.toLowerCase().includes(searchQuery.toLowerCase());
      
      if (viewFilter === "low-stock") {
        return matchesSearch && p.stock <= p.minStockLevel;
      }
      return matchesSearch;
    });
  }, [searchQuery, viewFilter, products]);

  const inventoryStats = useMemo(() => {
    if (!products) return { totalItems: 0, lowStockItems: 0, totalValue: 0 };
    const totalItems = products.length;
    const lowStockItems = products.filter(p => p.stock <= p.minStockLevel).length;
    const totalValue = products.reduce((acc, p) => acc + (p.stock * p.costPrice), 0);
    return { totalItems, lowStockItems, totalValue };
  }, [products]);

  const handleRestock = async () => {
    if (!restockProduct || !restockAmount || !firestore) return;
    
    const productRef = doc(firestore, 'products', restockProduct.id);
    const newStock = restockProduct.stock + Number(restockAmount);
    
    updateDoc(productRef, { stock: newStock });
    
    toast({
      title: "Inventory Restocked",
      description: `Added ${restockAmount} units to ${restockProduct.name}.`,
    });
    setRestockProduct(null);
    setRestockAmount("");
  };

  const handleDelete = async (id: string) => {
    if (!firestore) return;
    deleteDoc(doc(firestore, 'products', id));
    toast({
      title: "Product Deleted",
      description: "Item has been removed from the catalog."
    });
  };

  if (productsLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6 pb-20 overflow-y-auto h-full bg-muted/20 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="animate-in slide-in-from-left duration-700">
          <h1 className="text-3xl font-headline font-bold text-primary">Catalog & Inventory</h1>
          <p className="text-muted-foreground font-body">Manage product lifecycle, cost structures, and automated replenishment alerts.</p>
        </div>
        <ProductDialog />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { icon: Package, label: 'SKUs Tracked', value: inventoryStats.totalItems.toString(), color: 'bg-blue-50 text-blue-600' },
          { icon: AlertTriangle, label: 'Critical Alerts', value: inventoryStats.lowStockItems.toString(), color: 'bg-destructive/10 text-destructive' },
          { icon: TrendingUp, label: 'Inventory Value (Cost)', value: `₦${inventoryStats.totalValue.toLocaleString()}`, color: 'bg-green-50 text-green-600' },
        ].map((stat, idx) => (
          <Card key={idx} className="bg-white hover:translate-y-[-2px] transition-transform animate-in fade-in slide-in-from-bottom duration-500" style={{ animationDelay: `${idx * 100}ms` }}>
            <CardContent className="p-4 flex items-center gap-4">
              <div className={`p-3 ${stat.color} rounded-xl`}>
                <stat.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">{stat.label}</p>
                <p className="text-2xl font-bold font-headline">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-card p-4 rounded-xl border shadow-sm animate-in slide-in-from-bottom duration-700">
        <div className="relative flex-1 w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search SKUs, names or categories..." 
            className="pl-10 bg-muted/30 border-none transition-all focus:bg-white"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <Tabs value={viewFilter} onValueChange={setViewFilter} className="w-auto animate-in fade-in duration-700">
          <TabsList className="grid w-[240px] grid-cols-2">
            <TabsTrigger value="all">All Items</TabsTrigger>
            <TabsTrigger value="low-stock" className="data-[state=active]:bg-destructive data-[state=active]:text-white transition-all">
              Low Stock
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="rounded-xl border bg-white overflow-hidden shadow-sm animate-in fade-in duration-1000">
        <Table>
          <TableHeader className="bg-muted/30">
            <TableRow>
              <TableHead className="w-[80px]">Image</TableHead>
              <TableHead>Product Info</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Commercials</TableHead>
              <TableHead>Availability</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => {
                const isLowStock = product.stock <= product.minStockLevel;
                return (
                  <TableRow key={product.id} className="hover:bg-muted/20 transition-colors group">
                    <TableCell>
                      <div className="relative h-12 w-12 rounded-lg border overflow-hidden bg-muted group-hover:scale-110 transition-transform duration-300">
                        {product.image ? (
                          <Image src={product.image} alt={product.name} fill className="object-cover" />
                        ) : (
                          <div className="h-full w-full flex items-center justify-center bg-muted">
                            <Package className="h-4 w-4 text-muted-foreground" />
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-bold group-hover:text-primary transition-colors">{product.name}</span>
                        <span className="text-[10px] text-muted-foreground font-mono uppercase">SKU: {product.id}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="font-medium bg-muted/20">{product.category}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-1 text-sm font-bold text-primary">
                          <span className="text-[10px]">₦</span>
                          {product.price.toLocaleString(undefined, { minimumFractionDigits: 2 })} <span className="text-[10px] font-normal text-muted-foreground ml-1 uppercase">Sell</span>
                        </div>
                        <div className="text-[10px] text-muted-foreground px-1.5 py-0.5 bg-muted/50 rounded w-fit">
                          Cost: ₦{product.costPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className={isLowStock ? "text-destructive font-black" : "font-semibold"}>
                          {product.stock} units
                        </span>
                        <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                          Threshold: {product.minStockLevel}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      {isLowStock ? (
                        <div className="flex items-center gap-1.5 text-destructive animate-pulse">
                          <AlertTriangle className="h-4 w-4" />
                          <span className="text-xs font-bold uppercase">Restock</span>
                        </div>
                      ) : (
                        <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-100 border-none transition-all">Stable</Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <Dialog>
                          <DialogTrigger asChild>
                            <UIButton 
                              variant="outline" 
                              size="sm" 
                              className="h-8 gap-1 font-bold border-primary text-primary hover:bg-primary hover:text-white transition-all hover:scale-105"
                              onClick={() => setRestockProduct(product)}
                            >
                              <ArrowUpCircle className="h-3.5 w-3.5" /> Restock
                            </UIButton>
                          </DialogTrigger>
                          <DialogContent className="animate-in zoom-in-95 duration-300">
                            <DialogHeader>
                              <DialogTitle>Replenishment: {product.name}</DialogTitle>
                              <DialogDescription>Update inventory levels manually following a delivery.</DialogDescription>
                            </DialogHeader>
                            <div className="py-4 space-y-4">
                              <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
                                <div className="space-y-1">
                                  <span className="text-xs text-muted-foreground">On Hand</span>
                                  <p className="text-lg font-bold">{product.stock}</p>
                                </div>
                                <div className="space-y-1">
                                  <span className="text-xs text-muted-foreground">Min. Required</span>
                                  <p className="text-lg font-bold">{product.minStockLevel}</p>
                                </div>
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="restock">Restock Quantity</Label>
                                <Input 
                                  id="restock" 
                                  type="number" 
                                  placeholder="Enter units to add..." 
                                  value={restockAmount}
                                  onChange={(e) => setRestockAmount(e.target.value)}
                                  className="h-12 text-lg focus:ring-primary"
                                />
                              </div>
                            </div>
                            <DialogFooter>
                              <UIButton variant="outline" onClick={() => setRestockProduct(null)}>Discard</UIButton>
                              <UIButton onClick={handleRestock} className="bg-primary hover:bg-primary/90 transition-all hover:scale-105">Update Inventory</UIButton>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>

                        <ProductDialog 
                          product={product} 
                          trigger={
                            <UIButton variant="ghost" size="icon" className="h-8 w-8 hover:bg-muted transition-all hover:rotate-12">
                              <Edit2 className="h-4 w-4" />
                            </UIButton>
                          } 
                        />
                        <UIButton variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10 transition-all hover:scale-110" onClick={() => handleDelete(product.id)}>
                          <Trash2 className="h-4 w-4" />
                        </UIButton>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={7} className="h-32 text-center text-muted-foreground italic">
                  No products found matching your active filters.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
