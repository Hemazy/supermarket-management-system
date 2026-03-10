"use client"

import { useState, useEffect } from "react";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogFooter,
  DialogTrigger 
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sparkles, Loader2, Plus, Tag } from "lucide-react";
import { generateProductDescription } from "@/ai/flows/ai-product-description-generation";
import { toast } from "@/hooks/use-toast";
import { Product } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { useFirestore } from "@/firebase";
import { collection, addDoc, doc, setDoc } from "firebase/firestore";

interface ProductDialogProps {
  product?: Product;
  trigger?: React.ReactNode;
}

export function ProductDialog({ product, trigger }: ProductDialogProps) {
  const firestore = useFirestore();
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [productData, setProductData] = useState({
    name: product?.name || "",
    category: product?.category || "Groceries",
    price: product?.price ? product.price.toString() : "",
    costPrice: product?.costPrice ? product.costPrice.toString() : "",
    stock: product?.stock ? product.stock.toString() : "",
    minStockLevel: product?.minStockLevel ? product.minStockLevel.toString() : "10",
    features: "",
    description: product?.description || "",
    taglines: product?.taglines || [] as string[]
  });

  useEffect(() => {
    if (product) {
      setProductData({
        name: product.name,
        category: product.category,
        price: product.price.toString(),
        costPrice: product.costPrice.toString(),
        stock: product.stock.toString(),
        minStockLevel: product.minStockLevel.toString(),
        features: "",
        description: product.description,
        taglines: product.taglines || []
      });
    }
  }, [product]);

  const handleAiGenerate = async () => {
    if (!productData.name || !productData.features) {
      toast({
        title: "Missing Context",
        description: "Add a product name and features (comma separated) for the AI to work with.",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      const result = await generateProductDescription({
        productName: productData.name,
        category: productData.category,
        keyFeatures: productData.features.split(',').map(f => f.trim())
      });

      setProductData(prev => ({
        ...prev,
        description: result.description,
        taglines: result.taglines
      }));
      
      toast({
        title: "AI Enrichment Complete",
        description: "Product description and taglines generated successfully.",
      });
    } catch (error) {
      toast({
        title: "AI Service Offline",
        description: "We couldn't reach the AI tool. Please try again or type manually.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!firestore) return;
    
    const data = {
      name: productData.name,
      category: productData.category,
      price: Number(productData.price) || 0,
      costPrice: Number(productData.costPrice) || 0,
      stock: Number(productData.stock) || 0,
      minStockLevel: Number(productData.minStockLevel) || 10,
      description: productData.description,
      taglines: productData.taglines
    };

    if (product) {
      setDoc(doc(firestore, 'products', product.id), data, { merge: true });
    } else {
      addDoc(collection(firestore, 'products'), data);
    }

    toast({
      title: product ? "Product Updated" : "Item Added to Catalog",
      description: `${productData.name} has been synchronized with the inventory system.`,
    });
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button className="gap-2 bg-primary hover:bg-primary/90 text-white font-bold transition-all hover:scale-105 active:scale-95 shadow-lg">
            <Plus className="h-5 w-5" /> New Product SKU
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-300 rounded-xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-headline font-bold text-primary">
            {product ? `Editing: ${product.name}` : "Create Catalog Entry"}
          </DialogTitle>
        </DialogHeader>
        
        <div className="grid gap-6 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Product Name</Label>
              <Input 
                id="name" 
                placeholder="e.g. Premium Basmati Rice" 
                className="h-10 focus:ring-primary transition-all"
                value={productData.name}
                onChange={(e) => setProductData({...productData, name: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Department</Label>
              <Select 
                onValueChange={(val) => setProductData({...productData, category: val as any})}
                defaultValue={productData.category}
              >
                <SelectTrigger className="h-10 transition-all">
                  <SelectValue placeholder="Select Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Beverages">Beverages</SelectItem>
                  <SelectItem value="Snacks">Snacks</SelectItem>
                  <SelectItem value="Household items">Household items</SelectItem>
                  <SelectItem value="Groceries">Groceries</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="costPrice" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Supplier Cost (₦)</Label>
              <Input 
                id="costPrice" 
                type="number" 
                placeholder="0.00"
                className="h-10 focus:ring-primary transition-all"
                value={productData.costPrice}
                onChange={(e) => setProductData({...productData, costPrice: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="price" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Floor Price (₦)</Label>
              <Input 
                id="price" 
                type="number" 
                placeholder="0.00"
                className="h-10 focus:ring-primary transition-all"
                value={productData.price}
                onChange={(e) => setProductData({...productData, price: e.target.value})}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="stock" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Current Stock</Label>
              <Input 
                id="stock" 
                type="number" 
                placeholder="0"
                className="h-10 focus:ring-primary transition-all"
                value={productData.stock}
                onChange={(e) => setProductData({...productData, stock: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="minStock" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Low Stock Alert (Min)</Label>
              <Input 
                id="minStock" 
                type="number" 
                placeholder="10"
                className="h-10 border-destructive/20 focus:ring-primary transition-all"
                value={productData.minStockLevel}
                onChange={(e) => setProductData({...productData, minStockLevel: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-4 border rounded-xl p-4 bg-muted/20 animate-in fade-in duration-500 shadow-inner">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary animate-pulse" />
                <span className="text-sm font-bold uppercase tracking-wider">AI Marketing Suite</span>
              </div>
              <Button 
                type="button" 
                variant="outline" 
                size="sm" 
                className="h-8 gap-1 border-primary text-primary font-bold hover:bg-primary hover:text-white transition-all hover:scale-105 active:scale-95"
                onClick={handleAiGenerate}
                disabled={loading}
              >
                {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
                Generate Marketing Data
              </Button>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="features" className="text-xs font-bold">Key Selling Points (CSV)</Label>
              <Input 
                id="features" 
                placeholder="e.g. locally sourced, organic, no added sugar" 
                value={productData.features}
                onChange={(e) => setProductData({...productData, features: e.target.value})}
                className="focus:ring-primary transition-all"
              />
            </div>

            {productData.taglines.length > 0 && (
              <div className="space-y-2 animate-in slide-in-from-top-2 duration-300">
                <Label className="text-xs font-bold">Generated Taglines</Label>
                <div className="flex flex-wrap gap-2">
                  {productData.taglines.map((t, idx) => (
                    <Badge key={idx} variant="secondary" className="bg-white border-primary/20 text-primary hover:scale-110 transition-transform cursor-default">
                      <Tag className="h-3 w-3 mr-1" /> {t}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Product Description</Label>
            <Textarea 
              id="description" 
              placeholder="Detailed marketing copy for the digital storefront..." 
              rows={4}
              className="resize-none focus:ring-primary transition-all"
              value={productData.description}
              onChange={(e) => setProductData({...productData, description: e.target.value})}
            />
          </div>
        </div>

        <DialogFooter className="gap-2 border-t pt-4">
          <Button variant="outline" onClick={() => setIsOpen(false)} className="active:scale-95">Close Without Saving</Button>
          <Button onClick={handleSave} className="bg-primary hover:bg-primary/90 text-white font-bold transition-all hover:scale-105 active:scale-95 shadow-md">Commit Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
