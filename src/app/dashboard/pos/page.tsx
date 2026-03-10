"use client"

import { useState, useRef, useEffect, useMemo } from "react";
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
  MonitorSmartphone,
  Loader2,
  ShoppingCart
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
import { useCollection, useFirestore } from "@/firebase";
import { collection, addDoc, doc, updateDoc, increment } from "firebase/firestore";

const VAT_RATE = 0.15; // 15% VAT

export default function POSPage() {
  const firestore = useFirestore();
  const productsQuery = useMemo(() => firestore ? collection(firestore, 'products') : null, [firestore]);
  const { data: products, loading } = useCollection<Product>(productsQuery);

  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Cash');
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const scanInputRef = useRef<HTMLInputElement>(null);

  const filteredProducts = useMemo(() => {
    if (!products) return [];
    return products.filter(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.id?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [products, searchQuery]);

  const subtotal = useMemo(() => 
    cart.reduce((acc, item) => acc + (item.price * item.quantity), 0)
  , [cart]);

  const vat = useMemo(() => subtotal * VAT_RATE, [subtotal]);
  const total = useMemo(() => subtotal + vat, [subtotal, vat]);

  const addToCart = (product: Product) => {
    if (product.stock <= 0) {
      toast({
        title: "Out of Stock",
        description: `${product.name} is currently unavailable.`,
        variant: "destructive"
      });
      return;
    }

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

  const processPayment = async () => {
    if (!firestore || isProcessing) return;
    
    setIsProcessing(true);
    const orderData: any = {
      customerName: "Walk-in Customer",
      items: [...cart],
      subtotal,
      vat,
      totalAmount: total,
      status: 'Completed',
      paymentMethod,
      createdAt: new Date().toISOString()
    };
    
    try {
      // 1. Save order
      const orderRef = await addDoc(collection(firestore, 'orders'), orderData);
      
      // 2. Update inventory (optimistic in UI, background in firestore)
      cart.forEach(item => {
        const productRef = doc(firestore, 'products', item.productId);
        updateDoc(productRef, {
          stock: increment(-item.quantity)
        });
      });

      setCompletedOrder({ ...orderData, id: orderRef.id });
      setCart([]);
      setIsCheckoutOpen(false);
      setIsReceiptOpen(true);
      
      toast({
        title: "Transaction Successful",
        description: `Order ${orderRef.id} has been finalized.`,
      });
    } catch (e) {
      toast({
        title: "Payment Error",
        description: "Failed to process transaction. Check connectivity.",
        variant: "destructive"
      });
    } finally {
      setIsProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="flex h-full bg-background animate-in fade-in duration-500">
      {/* Left side: Product Selection */}
      <div className="flex-1 flex flex-col border-r">
        <div className="p-4 border-b bg-card space-y-4">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                ref={scanInputRef}
                placeholder="Search catalog or scan SKU..." 
                className="pl-10 h-12 text-lg focus:ring-primary transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button variant="outline" size="icon" className="h-12 w-12 hover:bg-muted" onClick={() => scanInputRef.current?.focus()}>
              <Scan className="h-6 w-6" />
            </Button>
          </div>
        </div>

        <ScrollArea className="flex-1 p-6">
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <Card 
                key={product.id} 
                className={`cursor-pointer transition-all duration-300 overflow-hidden group border-none shadow-sm hover:shadow-md hover:translate-y-[-4px] ${product.stock <= 0 ? 'opacity-50 grayscale' : ''}`}
                onClick={() => addToCart(product)}
              >
                <div className="relative aspect-square bg-muted">
                  {product.image ? (
                    <Image src={product.image} alt={product.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center text-muted-foreground">
                      <ShoppingCart className="h-8 w-8 opacity-20" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Plus className="h-10 w-10 text-primary animate-bounce" />
                  </div>
                  {product.stock <= 0 && (
                    <Badge variant="destructive" className="absolute top-2 right-2">OUT OF STOCK</Badge>
                  )}
                </div>
                <CardContent className="p-4">
                  <h3 className="font-bold text-sm line-clamp-1 group-hover:text-primary transition-colors">{product.name}</h3>
                  <p className="text-primary font-black text-xl">₦{product.price.toLocaleString()}</p>
                  <p className="text-[10px] text-muted-foreground uppercase font-bold mt-1">Stock: {product.stock}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Right side: Cart & Checkout */}
      <div className="w-[420px] flex flex-col bg-card shadow-2xl relative z-10 border-l animate-in slide-in-from-right duration-700">
        <div className="p-6 border-b flex items-center justify-between bg-primary/5">
          <CardTitle className="flex items-center gap-3 text-primary">
            <ShoppingCart className="h-5 w-5" /> Active Session
          </CardTitle>
          <Badge className="bg-primary text-white font-bold">{cart.length} SKUs</Badge>
        </div>

        <ScrollArea className="flex-1 p-6">
          {cart.length > 0 ? (
            <div className="space-y-6">
              {cart.map(item => (
                <div key={item.productId} className="flex gap-4 pb-6 border-b border-dashed last:border-0 group animate-in slide-in-from-left duration-300">
                  <div className="flex-1 space-y-1">
                    <h4 className="font-bold text-sm group-hover:text-primary transition-colors">{item.name}</h4>
                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center gap-1.5">
                        <Button variant="outline" size="icon" className="h-8 w-8 rounded-lg" onClick={() => updateQuantity(item.productId, -1)}>
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="text-sm font-black w-6 text-center">{item.quantity}</span>
                        <Button variant="outline" size="icon" className="h-8 w-8 rounded-lg" onClick={() => updateQuantity(item.productId, 1)}>
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      <span className="font-black text-sm">₦{(item.price * item.quantity).toLocaleString()}</span>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:bg-destructive/10" onClick={() => removeFromCart(item.productId)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-muted-foreground opacity-30 space-y-4">
              <MonitorSmartphone className="h-24 w-24" />
              <p className="font-bold uppercase tracking-widest text-xs">Ready for input...</p>
            </div>
          )}
        </ScrollArea>

        <div className="p-6 border-t bg-muted/20 space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold uppercase text-muted-foreground">
              <span>Subtotal</span>
              <span>₦{subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-xs font-bold uppercase text-muted-foreground">
              <span>VAT (15%)</span>
              <span>₦{vat.toLocaleString()}</span>
            </div>
          </div>
          <Separator className="bg-primary/10" />
          <div className="flex justify-between items-center py-2">
            <span className="text-lg font-black text-primary uppercase">Grand Total</span>
            <span className="text-3xl font-black text-primary">₦{total.toLocaleString()}</span>
          </div>
          <Button 
            className="w-full h-20 text-2xl font-black gap-3 shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all" 
            size="lg"
            onClick={() => setIsCheckoutOpen(true)}
            disabled={cart.length === 0}
          >
            Finalize Payment <ArrowRight className="h-8 w-8" />
          </Button>
        </div>
      </div>

      {/* Checkout Dialog */}
      <Dialog open={isCheckoutOpen} onOpenChange={setIsCheckoutOpen}>
        <DialogContent className="sm:max-w-[425px] animate-in zoom-in-95 duration-300 rounded-xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black text-primary">Settlement Method</DialogTitle>
            <DialogDescription>Select the preferred customer payment channel.</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-3 gap-4 py-8">
            {[
              { id: 'Cash', icon: Banknote },
              { id: 'Card', icon: CreditCard },
              { id: 'Transfer', icon: MonitorSmartphone },
            ].map((method) => (
              <Button 
                key={method.id}
                variant={paymentMethod === method.id ? 'default' : 'outline'} 
                className={`flex-col h-28 gap-3 font-bold border-2 transition-all ${paymentMethod === method.id ? 'border-primary shadow-lg scale-105' : 'hover:border-primary/50'}`}
                onClick={() => setPaymentMethod(method.id as PaymentMethod)}
              >
                <method.icon className="h-10 w-10" />
                {method.id}
              </Button>
            ))}
          </div>
          <div className="bg-primary/5 p-6 rounded-2xl border-2 border-dashed border-primary/20">
            <div className="flex justify-between items-center">
              <span className="text-sm font-bold text-muted-foreground uppercase">Amount Payable</span>
              <span className="text-3xl font-black text-primary">₦{total.toLocaleString()}</span>
            </div>
          </div>
          <DialogFooter className="mt-6 flex gap-2">
            <Button variant="outline" className="flex-1 font-bold" onClick={() => setIsCheckoutOpen(false)}>Back</Button>
            <Button onClick={processPayment} disabled={isProcessing} className="flex-[2] font-black h-12 text-lg shadow-md">
              {isProcessing ? <Loader2 className="h-5 w-5 animate-spin mr-2" /> : <CheckCircle2 className="h-5 w-5 mr-2" />}
              Complete Order
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Receipt View */}
      <Dialog open={isReceiptOpen} onOpenChange={setIsReceiptOpen}>
        <DialogContent className="sm:max-w-[400px] p-0 overflow-hidden border-none shadow-2xl rounded-2xl animate-in zoom-in-95 duration-500">
          <div className="bg-primary p-8 text-primary-foreground text-center space-y-2">
            <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2 animate-bounce">
              <CheckCircle2 className="h-10 w-10" />
            </div>
            <h2 className="text-3xl font-black font-headline">SALE COMPLETED</h2>
            <p className="opacity-70 font-mono text-xs uppercase tracking-widest">REF: {completedOrder?.id}</p>
          </div>
          
          <div className="p-8 space-y-6 font-mono text-xs uppercase bg-white text-black" id="receipt-content">
            <div className="text-center space-y-1">
              <h3 className="text-2xl font-black tracking-tighter">MARKETFLOW</h3>
              <p className="text-[10px] opacity-60">123 Supermarket Ave, Fresh City</p>
            </div>

            <div className="space-y-3 border-t border-b border-dashed py-6">
              {completedOrder?.items.map((item, idx) => (
                <div key={idx} className="flex justify-between gap-4 font-bold">
                  <span className="flex-1 truncate">{item.name} x {item.quantity}</span>
                  <span>₦{(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>

            <div className="space-y-1 pt-2">
              <div className="flex justify-between opacity-70">
                <span>Subtotal</span>
                <span>₦{completedOrder?.subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between opacity-70">
                <span>VAT (15%)</span>
                <span>₦{completedOrder?.vat.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-xl font-black pt-4 border-t border-black mt-2">
                <span>TOTAL</span>
                <span>₦{completedOrder?.totalAmount.toLocaleString()}</span>
              </div>
            </div>

            <div className="text-center space-y-4 pt-6">
              <div className="inline-block border-2 border-black px-6 py-2 font-black text-sm">
                PAID VIA {completedOrder?.paymentMethod}
              </div>
              <p className="text-[10px] opacity-40 normal-case italic">
                Thank you for choosing MarketFlow.<br />
                {new Date(completedOrder?.createdAt || "").toLocaleString()}
              </p>
            </div>
          </div>

          <DialogFooter className="p-6 bg-muted/30 border-t flex flex-row gap-3">
            <Button variant="outline" className="flex-1 font-bold h-12" onClick={() => window.print()}>
              <Printer className="h-4 w-4 mr-2" /> Print
            </Button>
            <Button className="flex-1 font-black h-12" onClick={() => setIsReceiptOpen(false)}>
              New Transaction
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
