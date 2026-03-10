"use client"

import { useState } from "react";
import { NavBar } from "@/components/layout/nav-bar";
import { ProductGrid } from "@/components/products/product-grid";
import { MOCK_PRODUCTS } from "@/lib/mock-data";
import { ProductCategory } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const CATEGORIES: ProductCategory[] = ['Beverages', 'Snacks', 'Household items', 'Groceries'];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = MOCK_PRODUCTS.filter(product => {
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />
      
      {/* Hero Section */}
      <section className="relative w-full h-[400px] flex items-center justify-center overflow-hidden">
        <Image 
          src={PlaceHolderImages[4].imageUrl}
          alt="MarketFlow Supermarket"
          fill
          className="object-cover brightness-[0.4]"
          priority
        />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-headline font-bold mb-4">Freshness Delivered</h1>
          <p className="text-lg md:text-xl font-body max-w-2xl mx-auto opacity-90">
            Shop your daily essentials from the comfort of your home with MarketFlow.
          </p>
        </div>
      </section>

      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div className="flex flex-wrap gap-2">
            <Button 
              variant={activeCategory === 'All' ? 'default' : 'outline'}
              onClick={() => setActiveCategory('All')}
            >
              All Products
            </Button>
            {CATEGORIES.map(cat => (
              <Button 
                key={cat}
                variant={activeCategory === cat ? 'default' : 'outline'}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </Button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search products..." 
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <ProductGrid products={filteredProducts} />
        ) : (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">No products found matching your selection.</p>
          </div>
        )}
      </main>

      <footer className="border-t py-12 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="text-xl font-headline font-bold text-primary">MarketFlow</span>
          </div>
          <p className="text-muted-foreground max-w-xs mx-auto text-sm">
            Providing high-quality groceries and household items since 2024.
          </p>
          <div className="mt-8 pt-8 border-t text-xs text-muted-foreground">
            © 2024 MarketFlow System. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}