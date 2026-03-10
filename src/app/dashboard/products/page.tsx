"use client"

import { useState, useEffect } from "react";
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
import { Button } from "@/components/ui/button";
import { Edit2, Trash2, Search, PlusCircle, AlertTriangle, ArrowUpCircle, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { MOCK_PRODUCTS } from "@/lib/mock-data";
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

export default function ProductsPage() {
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [restockProduct, setRestockProduct] = useState<Product | null>(null);
  const [restockAmount, setRestockAmount] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  const filteredProducts = MOCK_PRODUCTS.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleRestock = () => {
    if (!restockProduct || !restockAmount) return;
    
    toast({
      title: "Inventory Restocked",
      description: `Added ${restockAmount} units to ${restockProduct.name}.`,
    });
    setRestockProduct(null);
    setRestockAmount("");
  };

  if (!mounted) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-8 p-6 pb-20 overflow-y-auto h-full">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold text-primary">Inventory Management</h1>
          <p className="text-muted-foreground font-body">Manage product catalog, tracking stock levels and cost pricing.</p>
        </div>
        <ProductDialog />
      </div>

      <div className="flex flex-col md:flex-row items-center gap-4 bg-card p-4 rounded-lg border">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search products by name or category..." 
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <Button variant="outline" className="flex-1">Export Inventory</Button>
          <Button variant="outline" className="flex-1">Filter</Button>
        </div>
      </div>

      <div className="rounded-md border bg-background overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead className="w-[80px]">Image</TableHead>
              <TableHead>Product Details</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Pricing (Cost / Sell)</TableHead>
              <TableHead>Stock Level</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredProducts.map((product) => {
              const isLowStock = product.stock <= product.minStockLevel;
              return (
                <TableRow key={product.id} className="hover:bg-muted/30 transition-colors">
                  <TableCell>
                    <div className="relative h-12 w-12 rounded-lg border overflow-hidden bg-muted">
                      <Image src={product.image} alt={product.name} fill className="object-cover" />
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-bold">{product.name}</span>
                      <span className="text-xs text-muted-foreground font-mono">{product.id}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="font-normal">{product.category}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold text-primary">${product.price.toFixed(2)}</span>
                      <span className="text-[10px] text-muted-foreground">Cost: ${product.costPrice.toFixed(2)}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className={isLowStock ? "text-destructive font-bold" : "font-medium"}>
                        {product.stock} units
                      </span>
                      <span className="text-[10px] text-muted-foreground">Min: {product.minStockLevel}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    {isLowStock ? (
                      <Badge variant="destructive" className="gap-1">
                        <AlertTriangle className="h-3 w-3" /> Low Stock
                      </Badge>
                    ) : (
                      <Badge variant="secondary">Active</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="h-8 gap-1"
                            onClick={() => setRestockProduct(product)}
                          >
                            <ArrowUpCircle className="h-3.5 w-3.5" /> Restock
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Restock Product</DialogTitle>
                            <DialogDescription>Increase stock levels for {product.name}.</DialogDescription>
                          </DialogHeader>
                          <div className="py-4 space-y-4">
                            <div className="flex justify-between text-sm">
                              <span>Current Stock:</span>
                              <span className="font-bold">{product.stock} units</span>
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="restock">Amount to Add</Label>
                              <Input 
                                id="restock" 
                                type="number" 
                                placeholder="0" 
                                value={restockAmount}
                                onChange={(e) => setRestockAmount(e.target.value)}
                              />
                            </div>
                          </div>
                          <DialogFooter>
                            <Button variant="outline" onClick={() => setRestockProduct(null)}>Cancel</Button>
                            <Button onClick={handleRestock}>Update Stock</Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>

                      <ProductDialog 
                        product={product} 
                        trigger={
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Edit2 className="h-4 w-4" />
                          </Button>
                        } 
                      />
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
