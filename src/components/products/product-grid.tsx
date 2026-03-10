"use client"

import Image from "next/image";
import { Product } from "@/lib/types";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/lib/store";
import { toast } from "@/hooks/use-toast";

interface ProductGridProps {
  products: Product[];
}

export function ProductGrid({ products }: ProductGridProps) {
  const { addToCart } = useCart();

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your shopping cart.`,
    });
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <Card key={product.id} className="overflow-hidden group hover:shadow-lg transition-shadow">
          <div className="relative aspect-square overflow-hidden bg-muted">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              data-ai-hint="supermarket product"
            />
            {product.stock < 10 && (
              <Badge variant="destructive" className="absolute top-2 right-2">
                Low Stock
              </Badge>
            )}
          </div>
          <CardContent className="p-4">
            <div className="text-xs font-semibold text-secondary mb-1 uppercase tracking-wider">
              {product.category}
            </div>
            <h3 className="font-headline font-semibold text-lg line-clamp-1">{product.name}</h3>
            <p className="text-sm text-muted-foreground line-clamp-2 mt-2 h-10">
              {product.description}
            </p>
          </CardContent>
          <CardFooter className="p-4 pt-0 flex items-center justify-between">
            <span className="text-xl font-bold font-headline text-primary">${product.price.toFixed(2)}</span>
            <Button size="sm" onClick={() => handleAddToCart(product)} className="gap-2">
              <ShoppingCart className="h-4 w-4" />
              Add
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}