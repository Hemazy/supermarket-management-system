"use client"

import { useCart } from "@/lib/store";
import { NavBar } from "@/components/layout/nav-bar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "@/hooks/use-toast";

export default function CartPage() {
  const { cartItems, removeFromCart, total, clearCart } = useCart();

  const handleCheckout = () => {
    toast({
      title: "Order Placed!",
      description: "Your order has been received and is being processed.",
    });
    clearCart();
  };

  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />
      <main className="flex-1 container mx-auto px-4 py-12">
        <h1 className="text-3xl font-headline font-bold mb-8">Your Shopping Cart</h1>

        {cartItems.length > 0 ? (
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <Card key={item.productId} className="flex overflow-hidden">
                  <div className="relative h-32 w-32 bg-muted shrink-0">
                    <Image 
                      src={`https://picsum.photos/seed/${item.productId}/200/200`} 
                      alt={item.name} 
                      fill 
                      className="object-cover"
                    />
                  </div>
                  <CardContent className="p-4 flex flex-1 justify-between items-center">
                    <div>
                      <h3 className="font-bold text-lg">{item.name}</h3>
                      <p className="text-muted-foreground text-sm">Qty: {item.quantity}</p>
                      <p className="text-primary font-bold mt-1">${item.price.toFixed(2)} ea</p>
                    </div>
                    <div className="flex flex-col items-end gap-4">
                      <span className="text-xl font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                        onClick={() => removeFromCart(item.productId)}
                      >
                        <Trash2 className="h-4 w-4 mr-2" /> Remove
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Delivery</span>
                    <span className="text-green-600 font-medium">Free</span>
                  </div>
                  <div className="border-t pt-4 flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span className="text-primary">${total.toFixed(2)}</span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full gap-2" size="lg" onClick={handleCheckout}>
                    Proceed to Checkout <ArrowRight className="h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
              <Link href="/">
                <Button variant="outline" className="w-full">Continue Shopping</Button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="text-center py-24 bg-card rounded-xl border border-dashed">
            <ShoppingBag className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-20" />
            <h2 className="text-xl font-bold font-headline mb-2">Your cart is empty</h2>
            <p className="text-muted-foreground mb-8">Looks like you haven't added anything yet.</p>
            <Link href="/">
              <Button size="lg">Start Shopping</Button>
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}