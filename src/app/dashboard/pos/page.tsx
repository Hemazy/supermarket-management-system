"use client"

import { useState, useRef, useEffect, useMemo } from "react";
import { MOCK_PRODUCTS } from "@/lib/mock-data";
import { Product, OrderItem, PaymentMethod, Order } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Search, 
  Plus, 
  Minus, 
  Trash2, 
  Scan, 
  CreditCard, 
  Banknote, 
  ArrowRight,
  Printer,
  CheckCircle2,
  X,
  MonitorSmartphone
} from "lucide-react";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogFooter,
  DialogDescription
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { toast } from "@/hooks/use-toast";
import Image from "next/image";

const VAT_RATE = 0.15; // 15% VAT

export default function POSPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Cash');
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);
  const scanInputRef = useRef<HTMLInputElement>(null);

  const filteredProducts = MOCK_PRODUCTS.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.id.includes(searchQuery)
  );

  const subtotal = useMemo(() => 
    cart.reduce((acc, item) => acc + (item.price * item.quantity), 0)
  , [cart]);

  const vat = useMemo(() => subtotal * VAT_RATE, [subtotal]);
  const total = useMemo(() => subtotal + vat, [subtotal, vat]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.productId === product.id);
      if (existing) {
        return prev.map(item => 
          item.productId === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { 
        productId: product.id, 
        name: product.name, 
        price: product.price, 
        quantity: 1 
      }];
    });
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.productId === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.productId !== productId));
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast({
        title: "Empty Cart",
        description: "Add some items before checking out.",
        variant: "destructive"
      });
      return;
    }
    setIsCheckoutOpen(true);
  };

  const processPayment = () => {
    const order: Order = {
      id: `POS-${Date.now().toString().slice(-6)}`,
      customerName: "Walk-in Customer",
      items: [...cart],
      subtotal,
      vat,
      totalAmount: total,
      status: 'Completed',
      paymentMethod,
      createdAt: new Date().toISOString()
    };
    
    setCompletedOrder(order);
    setCart([]);
    setIsCheckoutOpen(false);
    setIsReceiptOpen(true);
    
    toast({
      title: "Success",
      description: "Payment processed successfully.",
    });
  };

  const printReceipt = () => {
    window.print();
  };

  return (
    <div className="flex h-full bg-background">
      {/* Left side: Product Selection */}
      <div className="flex-1 flex flex-col border-r">
        <div className="p-4 border-b bg-card space-y-4">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                ref={scanInputRef}
                placeholder="Search product or scan barcode..." 
                className="pl-10 h-12 text-lg"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button variant="outline" size="icon" className="h-12 w-12" onClick={() => scanInputRef.current?.focus()}>
              <Scan className="h-6 w-6" />
            </Button>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            <Badge variant="secondary" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">All</Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">Groceries</Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">Beverages</Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">Snacks</Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">Household</Badge>
          </div>
        </div>

        <ScrollArea className="flex-1 p-4">
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredProducts.map(product => (
              <Card 
                key={product.id} 
                className="cursor-pointer hover:border-primary transition-colors overflow-hidden group"
                onClick={() => addToCart(product)}
              >
                <div className="relative aspect-square bg-muted">
                  <Image src={product.image} alt={product.name} fill className="object-cover group-hover:scale-105 transition-transform" />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Plus className="h-8 w-8 text-white" />
                  </div>
                </div>
                <CardContent className="p-3">
                  <h3 className="font-bold text-sm line-clamp-1">{product.name}</h3>
                  <p className="text-primary font-bold text-lg">${product.price.toFixed(2)}</p>
                  <p className="text-xs text-muted-foreground">Stock: {product.stock}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Right side: Cart & Checkout */}
      <div className="w-[400px] flex flex-col bg-card shadow-xl">
        <div className="p-4 border-b flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            Current Order
          </CardTitle>
          <Badge variant="outline">{cart.length} items</Badge>
        </div>

        <ScrollArea className="flex-1 p-4">
          {cart.length > 0 ? (
            <div className="space-y-4">
              {cart.map(item => (
                <div key={item.productId} className="flex gap-3 pb-4 border-b last:border-0">
                  <div className="flex-1">
                    <h4 className="font-medium text-sm">{item.name}</h4>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2">
                        <Button 
                          variant="outline" 
                          size="icon" 
                          className="h-7 w-7"
                          onClick={() => updateQuantity(item.productId, -1)}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                        <Button 
                          variant="outline" 
                          size="icon" 
                          className="h-7 w-7"
                          onClick={() => updateQuantity(item.productId, 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      <span className="font-bold text-sm">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-7 w-7 text-destructive hover:text-destructive hover:bg-destructive/10"
                    onClick={() => removeFromCart(item.productId)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-muted-foreground opacity-50 space-y-2">
              <MonitorSmartphone className="h-12 w-12" />
              <p>Cart is empty</p>
            </div>
          )}
        </ScrollArea>

        <div className="p-4 border-t bg-muted/20 space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">VAT (15%)</span>
            <span>${vat.toFixed(2)}</span>
          </div>
          <Separator />
          <div className="flex justify-between items-center py-2">
            <span className="text-lg font-bold">Total</span>
            <span className="text-2xl font-bold text-primary">${total.toFixed(2)}</span>
          </div>
          <Button 
            className="w-full h-16 text-xl font-bold gap-2" 
            size="lg"
            onClick={handleCheckout}
            disabled={cart.length === 0}
          >
            Pay Now <ArrowRight className="h-6 w-6" />
          </Button>
        </div>
      </div>

      {/* Checkout Dialog */}
      <Dialog open={isCheckoutOpen} onOpenChange={setIsCheckoutOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">Select Payment</DialogTitle>
            <DialogDescription>Choose a payment method to complete the transaction.</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-3 gap-4 py-6">
            <Button 
              variant={paymentMethod === 'Cash' ? 'default' : 'outline'} 
              className="flex-col h-24 gap-2"
              onClick={() => setPaymentMethod('Cash')}
            >
              <Banknote className="h-8 w-8" />
              Cash
            </Button>
            <Button 
              variant={paymentMethod === 'Card' ? 'default' : 'outline'} 
              className="flex-col h-24 gap-2"
              onClick={() => setPaymentMethod('Card')}
            >
              <CreditCard className="h-8 w-8" />
              Card
            </Button>
            <Button 
              variant={paymentMethod === 'Transfer' ? 'default' : 'outline'} 
              className="flex-col h-24 gap-2"
              onClick={() => setPaymentMethod('Transfer')}
            >
              <MonitorSmartphone className="h-8 w-8" />
              Transfer
            </Button>
          </div>
          <div className="bg-muted p-4 rounded-lg space-y-2">
            <div className="flex justify-between text-lg font-bold">
              <span>Amount Due</span>
              <span className="text-primary">${total.toFixed(2)}</span>
            </div>
          </div>
          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={() => setIsCheckoutOpen(false)}>Cancel</Button>
            <Button onClick={processPayment} className="flex-1 gap-2">
              Complete Payment <CheckCircle2 className="h-4 w-4" />
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Receipt View */}
      <Dialog open={isReceiptOpen} onOpenChange={setIsReceiptOpen}>
        <DialogContent className="sm:max-w-[400px] p-0 overflow-hidden">
          <div className="bg-primary p-6 text-primary-foreground text-center">
            <CheckCircle2 className="h-12 w-12 mx-auto mb-2" />
            <h2 className="text-2xl font-bold">Payment Success</h2>
            <p className="opacity-80">Order {completedOrder?.id}</p>
          </div>
          
          <div className="p-8 space-y-6" id="receipt-content">
            <div className="text-center space-y-1">
              <h3 className="text-xl font-bold font-headline">MARKETFLOW</h3>
              <p className="text-xs text-muted-foreground">123 Supermarket Ave, Fresh City</p>
              <p className="text-xs text-muted-foreground">Tel: +1 234 567 890</p>
            </div>

            <div className="space-y-2 border-t border-b py-4">
              {completedOrder?.items.map(item => (
                <div key={item.productId} className="flex justify-between text-sm">
                  <span>{item.name} x {item.quantity}</span>
                  <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>${completedOrder?.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">VAT (15%)</span>
                <span>${completedOrder?.vat.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold text-lg pt-2 border-t">
                <span>TOTAL</span>
                <span className="text-primary">${completedOrder?.totalAmount.toFixed(2)}</span>
              </div>
            </div>

            <div className="text-xs text-center text-muted-foreground space-y-1">
              <p>Payment Mode: {completedOrder?.paymentMethod}</p>
              <p>{new Date(completedOrder?.createdAt || "").toLocaleString()}</p>
              <p className="pt-4 font-bold text-foreground">Thank you for shopping!</p>
            </div>
          </div>

          <DialogFooter className="p-6 bg-muted/30">
            <Button variant="outline" className="w-full gap-2" onClick={printReceipt}>
              <Printer className="h-4 w-4" /> Print Receipt
            </Button>
            <Button className="w-full" onClick={() => setIsReceiptOpen(false)}>
              New Transaction
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
