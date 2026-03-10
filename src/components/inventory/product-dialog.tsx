"use client"

import { useState } from "react";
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
import { Sparkles, Loader2, Plus } from "lucide-react";
import { generateProductDescription } from "@/ai/flows/ai-product-description-generation";
import { toast } from "@/hooks/use-toast";

export function ProductDialog() {
  const [loading, setLoading] = useState(false);
  const [productData, setProductData] = useState({
    name: "",
    category: "Groceries",
    price: "",
    stock: "",
    features: "",
    description: ""
  });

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

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="h-4 w-4" /> Add Product
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Add New Product</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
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
                onValueChange={(val) => setProductData({...productData, category: val})}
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
              <Label htmlFor="price">Price ($)</Label>
              <Input 
                id="price" 
                type="number" 
                placeholder="0.00"
                value={productData.price}
                onChange={(e) => setProductData({...productData, price: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="stock">Initial Stock</Label>
              <Input 
                id="stock" 
                type="number" 
                placeholder="0"
                value={productData.stock}
                onChange={(e) => setProductData({...productData, stock: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="features">Key Features (comma separated)</Label>
              <Button 
                type="button" 
                variant="ghost" 
                size="sm" 
                className="h-7 text-xs gap-1 text-secondary"
                onClick={handleAiGenerate}
                disabled={loading}
              >
                {loading ? <Loader2 className="h-3 w-3 animate-spin" /> : <Sparkles className="h-3 w-3" />}
                Use AI to describe
              </Button>
            </div>
            <Input 
              id="features" 
              placeholder="fresh, organic, local, no sugar" 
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
          <Button type="submit">Save Product</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}