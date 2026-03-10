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
import { Sparkles, Loader2, Plus, Edit2 } from "lucide-react";
import { generateProductDescription } from "@/ai/flows/ai-product-description-generation";
import { toast } from "@/hooks/use-toast";
import { Product } from "@/lib/types";

interface ProductDialogProps {
  product?: Product;
  trigger?: React.ReactNode;
}

export function ProductDialog({ product, trigger }: ProductDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [productData, setProductData] = useState({
    name: product?.name || "",
    category: product?.category || "Groceries",
    price: product?.price.toString() || "",
    costPrice: product?.costPrice.toString() || "",
    stock: product?.stock.toString() || "",
    minStockLevel: product?.minStockLevel.toString() || "10",
    features: "",
    description: product?.description || ""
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
        description: product.description
      });
    }
  }, [product]);

  const handleAiGenerate = async () => {
    if (!productData.name || !productData.features) {
      toast({
        title: "Missing Information",
        description: "Please provide a product name and some key features first.",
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
        description: result.description
      }));
      
      toast({
        title: "Description Generated",
        description: "AI has successfully generated a product description.",
      });
    } catch (error) {
      toast({
        title: "AI error",
        description: "Failed to generate description. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = () => {
    toast({
      title: product ? "Product Updated" : "Product Created",
      description: `${productData.name} has been saved successfully.`,
    });
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button className="gap-2">
            <Plus className="h-4 w-4" /> Add Product
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{product ? "Edit Product" : "Add New Product"}</DialogTitle>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Product Name</Label>
              <Input 
                id="name" 
                placeholder="e.g. Organic Milk" 
                value={productData.name}
                onChange={(e) => setProductData({...productData, name: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select 
                onValueChange={(val) => setProductData({...productData, category: val as any})}
                defaultValue={productData.category}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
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
              <Label htmlFor="costPrice">Cost Price ($)</Label>
              <Input 
                id="costPrice" 
                type="number" 
                placeholder="0.00"
                value={productData.costPrice}
                onChange={(e) => setProductData({...productData, costPrice: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="price">Retail Price ($)</Label>
              <Input 
                id="price" 
                type="number" 
                placeholder="0.00"
                value={productData.price}
                onChange={(e) => setProductData({...productData, price: e.target.value})}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="stock">Current Stock</Label>
              <Input 
                id="stock" 
                type="number" 
                placeholder="0"
                value={productData.stock}
                onChange={(e) => setProductData({...productData, stock: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="minStock">Min. Stock Alert Level</Label>
              <Input 
                id="minStock" 
                type="number" 
                placeholder="10"
                value={productData.minStockLevel}
                onChange={(e) => setProductData({...productData, minStockLevel: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="features">Key Features (for AI generation)</Label>
              <Button 
                type="button" 
                variant="ghost" 
                size="sm" 
                className="h-7 text-xs gap-1 text-primary"
                onClick={handleAiGenerate}
                disabled={loading}
              >
                {loading ? <Loader2 className="h-3 w-3 animate-spin" /> : <Sparkles className="h-3 w-3" />}
                Draft Description
              </Button>
            </div>
            <Input 
              id="features" 
              placeholder="e.g. fresh, organic, local, BPA-free" 
              value={productData.features}
              onChange={(e) => setProductData({...productData, features: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Product Description</Label>
            <Textarea 
              id="description" 
              placeholder="Describe the product..." 
              rows={4}
              value={productData.description}
              onChange={(e) => setProductData({...productData, description: e.target.value})}
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
          <Button onClick={handleSave}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
