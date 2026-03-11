"use client"

import { useState, useMemo, useEffect } from "react";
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
import { 
  Eye, 
  CheckCircle2, 
  XCircle, 
  Search, 
  Filter, 
  Printer, 
  Calendar as CalendarIcon,
  Download,
  MoreVertical,
  CreditCard,
  Banknote,
  Smartphone,
  Receipt as ReceiptIcon,
  TrendingUp,
  Percent,
  Calculator,
  Loader2
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Order, OrderStatus, PaymentMethod } from "@/lib/types";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogFooter,
  DialogDescription
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format, isWithinInterval, startOfDay, endOfDay } from "date-fns";
import { useCollection, useFirestore } from "@/firebase";
import { collection, doc, updateDoc } from "firebase/firestore";

const getStatusColor = (status: OrderStatus) => {
  switch (status) {
    case 'Pending': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
    case 'Processing': return 'bg-blue-100 text-blue-700 border-blue-200';
    case 'Delivered': return 'bg-green-100 text-green-700 border-green-200';
    case 'Completed': return 'bg-green-100 text-green-700 border-green-200';
    case 'Cancelled': return 'bg-red-100 text-red-700 border-red-200';
    default: return 'bg-gray-100 text-gray-700 border-gray-200';
  }
};

const getPaymentIcon = (method?: PaymentMethod) => {
  switch (method) {
    case 'Cash': return <Banknote className="h-3 w-3" />;
    case 'Card': return <CreditCard className="h-3 w-3" />;
    case 'Transfer': return <Smartphone className="h-3 w-3" />;
    default: return null;
  }
};

export default function OrdersPage() {
  const firestore = useFirestore();
  const ordersQuery = useMemo(() => firestore ? collection(firestore, 'orders') : null, [firestore]);
  const { data: orders, loading } = useCollection<Order>(ordersQuery);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [paymentFilter, setPaymentFilter] = useState<string>("all");
  const [date, setDate] = useState<{ from: Date | undefined; to: Date | undefined }>({
    from: undefined,
    to: undefined,
  });
  
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const filteredOrders = useMemo(() => {
    if (!orders) return [];
    return orders.filter(order => {
      const orderDate = new Date(order.createdAt);
      
      const matchesSearch = 
        order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.items.some(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesStatus = statusFilter === "all" || order.status === statusFilter;
      const matchesPayment = paymentFilter === "all" || order.paymentMethod === paymentFilter;
      
      const matchesDate = !date.from || !date.to || isWithinInterval(orderDate, { 
        start: startOfDay(date.from), 
        end: endOfDay(date.to) 
      });
      
      return matchesSearch && matchesStatus && matchesPayment && matchesDate;
    }).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [searchQuery, statusFilter, paymentFilter, date, orders]);

  const stats = useMemo(() => {
    const totalRevenue = filteredOrders.reduce((sum, o) => sum + o.totalAmount, 0);
    const totalTax = filteredOrders.reduce((sum, o) => sum + o.vat, 0);
    const avgOrder = filteredOrders.length > 0 ? totalRevenue / filteredOrders.length : 0;
    
    return {
      revenue: totalRevenue,
      tax: totalTax,
      count: filteredOrders.length,
      average: avgOrder
    };
  }, [filteredOrders]);

  const handleViewDetails = (order: Order) => {
    setSelectedOrder(order);
    setIsDetailsOpen(true);
  };

  const handlePrint = () => {
    window.print();
  };

  const updateStatus = async (orderId: string, newStatus: OrderStatus) => {
    if (!firestore) return;
    try {
      await updateDoc(doc(firestore, 'orders', orderId), { status: newStatus });
      toast({
        title: "Status Updated",
        description: `Order ${orderId} is now ${newStatus}.`,
      });
    } catch (e) {
      toast({
        title: "Error",
        description: "Failed to update order status.",
        variant: "destructive"
      });
    }
  };

  if (loading) {
    return <div className="flex h-full items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }

  return (
    <div className="space-y-6 p-6 pb-20 overflow-y-auto h-full bg-muted/20 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="animate-in slide-in-from-left duration-700">
          <h1 className="text-3xl font-headline font-bold text-primary">Order Management</h1>
          <p className="text-muted-foreground font-body">Track, filter, and audit all supermarket transactions and order statuses.</p>
        </div>
        <div className="flex gap-2 animate-in slide-in-from-right duration-700">
          <Button variant="outline" className="gap-2 bg-white hover:scale-105 transition-transform" onClick={() => toast({ title: "Export Started", description: "CSV report is being generated." })}>
            <Download className="h-4 w-4" /> Export CSV
          </Button>
          <Button variant="default" className="gap-2 font-bold hover:scale-105 transition-transform" onClick={handlePrint}>
            <Printer className="h-4 w-4" /> Daily Summary
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: TrendingUp, label: 'Total Value', value: `₦${stats.revenue.toLocaleString(undefined, { minimumFractionDigits: 2 })}`, color: 'text-primary', bg: 'bg-primary/10' },
          { icon: Percent, label: 'VAT Collected', value: `₦${stats.tax.toLocaleString(undefined, { minimumFractionDigits: 2 })}`, color: 'text-secondary', bg: 'bg-secondary/10' },
          { icon: Calculator, label: 'Avg. Ticket', value: `₦${stats.average.toLocaleString(undefined, { minimumFractionDigits: 2 })}`, color: 'text-blue-600', bg: 'bg-blue-50' },
          { icon: ReceiptIcon, label: 'Orders Count', value: stats.count.toString(), color: 'text-muted-foreground', bg: 'bg-muted' },
        ].map((stat, idx) => (
          <Card key={idx} className="bg-white border-none shadow-sm hover:translate-y-[-2px] transition-transform animate-in fade-in slide-in-from-bottom duration-500" style={{ animationDelay: `${idx * 100}ms` }}>
            <CardContent className="p-4 flex items-center gap-4">
              <div className={`p-3 ${stat.bg} rounded-xl ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">{stat.label}</p>
                <p className="text-2xl font-black font-headline">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center gap-4 bg-card p-4 rounded-xl border shadow-sm animate-in slide-in-from-bottom duration-700">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search by ID, customer or product..." 
            className="pl-10 h-10 bg-muted/30 border-none transition-all focus:bg-white"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className={cn("h-10 justify-start text-left font-normal bg-white transition-all hover:border-primary", !date.from && "text-muted-foreground")}>
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date.from ? (
                  date.to ? (
                    <>
                      {format(date.from, "LLL dd, y")} - {format(date.to, "LLL dd, y")}
                    </>
                  ) : (
                    format(date.from, "LLL dd, y")
                  )
                ) : (
                  <span>Filter by Date</span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0 animate-in zoom-in-95 duration-200" align="end">
              <Calendar
                initialFocus
                mode="range"
                defaultMonth={date?.from}
                selected={{ from: date.from, to: date.to }}
                onSelect={(range: any) => setDate({ from: range?.from, to: range?.to })}
                numberOfMonths={2}
              />
            </PopoverContent>
          </Popover>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[140px] h-10 bg-white">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
              <SelectItem value="Processing">Processing</SelectItem>
              <SelectItem value="Completed">Completed</SelectItem>
              <SelectItem value="Delivered">Delivered</SelectItem>
              <SelectItem value="Cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>

          <Select value={paymentFilter} onValueChange={setPaymentFilter}>
            <SelectTrigger className="w-[140px] h-10 bg-white">
              <SelectValue placeholder="Payment" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Methods</SelectItem>
              <SelectItem value="Cash">Cash</SelectItem>
              <SelectItem value="Card">Card</SelectItem>
              <SelectItem value="Transfer">Transfer</SelectItem>
            </SelectContent>
          </Select>

          <Button 
            variant="ghost" 
            size="sm" 
            className="h-10 text-xs font-bold text-destructive hover:bg-destructive/10 transition-colors"
            onClick={() => {
              setSearchQuery("");
              setStatusFilter("all");
              setPaymentFilter("all");
              setDate({ from: undefined, to: undefined });
            }}
          >
            Clear Filters
          </Button>
        </div>
      </div>

      <div className="rounded-xl border bg-white overflow-hidden shadow-sm animate-in fade-in duration-1000">
        <Table>
          <TableHeader className="bg-muted/30">
            <TableRow>
              <TableHead className="font-bold">Order Reference</TableHead>
              <TableHead className="font-bold">Customer</TableHead>
              <TableHead className="font-bold text-center">Payment</TableHead>
              <TableHead className="font-bold">Financials</TableHead>
              <TableHead className="font-bold">Date & Time</TableHead>
              <TableHead className="font-bold">Status</TableHead>
              <TableHead className="text-right font-bold">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order) => (
                <TableRow key={order.id} className="hover:bg-muted/10 transition-colors group">
                  <TableCell className="font-mono text-[11px] font-black text-primary uppercase group-hover:scale-105 transition-transform">
                    {order.id.slice(0, 8)}...
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-bold group-hover:text-primary transition-colors">{order.customerName}</span>
                      <span className="text-[10px] text-muted-foreground">ID: {order.customerId || 'WALK-IN'}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col items-center gap-1">
                      <div className="p-1.5 rounded-lg bg-muted/50 group-hover:bg-white transition-colors">
                        {getPaymentIcon(order.paymentMethod)}
                      </div>
                      <span className="text-[9px] font-bold text-muted-foreground uppercase">{order.paymentMethod || 'CASH'}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-black text-foreground">₦{order.totalAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                      <span className="text-[10px] text-muted-foreground">VAT: ₦{order.vat.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-xs font-medium">
                      {mounted ? format(new Date(order.createdAt), "dd MMM yyyy") : '...'}
                      <span className="block text-[10px] text-muted-foreground opacity-60">
                        {mounted ? format(new Date(order.createdAt), "hh:mm a") : '...'}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={cn("font-bold text-[10px] py-0 h-5 uppercase tracking-tighter transition-all", getStatusColor(order.status))}>
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <Button variant="outline" size="sm" className="h-8 w-8 p-0 hover:scale-110" onClick={() => handleViewDetails(order)}>
                        <Eye className="h-4 w-4" />
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:rotate-90 transition-transform">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="animate-in zoom-in-95 duration-200">
                          <DropdownMenuLabel className="text-[10px] uppercase text-muted-foreground">Update Lifecycle</DropdownMenuLabel>
                          <DropdownMenuItem onClick={() => updateStatus(order.id, 'Completed')} className="font-bold">
                            <CheckCircle2 className="h-4 w-4 mr-2 text-green-600" /> Complete Order
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => updateStatus(order.id, 'Processing')} className="font-bold">
                            <TrendingUp className="h-4 w-4 mr-2 text-blue-600" /> Set Processing
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => updateStatus(order.id, 'Cancelled')} className="text-destructive font-bold">
                            <XCircle className="h-4 w-4 mr-2" /> Cancel Record
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem onClick={() => handleViewDetails(order)}>
                            <Printer className="h-4 w-4 mr-2" /> Print Receipt
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={7} className="h-32 text-center text-muted-foreground italic">
                  No transaction records found matching your filters.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
        <DialogContent className="sm:max-w-[400px] p-0 overflow-hidden border-none shadow-2xl rounded-xl animate-in zoom-in-95 duration-300">
          <DialogHeader className="p-6 bg-primary text-primary-foreground">
            <div className="flex items-center justify-between">
              <div>
                <DialogTitle className="text-xl font-headline font-bold">Transaction Record</DialogTitle>
                <DialogDescription className="text-primary-foreground/70 font-mono text-[10px] uppercase">
                  Order ID: {selectedOrder?.id.slice(0, 12)}
                </DialogDescription>
              </div>
              <div className="bg-white/20 p-2 rounded-xl">
                <ReceiptIcon className="h-6 w-6" />
              </div>
            </div>
          </DialogHeader>
          
          {selectedOrder && (
            <div className="bg-white text-black p-8 font-mono text-xs uppercase" id="receipt-print">
              <div className="text-center mb-6 space-y-1">
                <h3 className="text-2xl font-bold tracking-tighter">MARKETFLOW</h3>
                <p className="text-[10px]">123 Supermarket Blvd, Fresh Sector</p>
                <p className="text-[10px]">VAT Reg: 123-456-789</p>
              </div>

              <div className="border-t border-b border-dashed py-3 mb-4 space-y-1 text-[10px]">
                <div className="flex justify-between">
                  <span>Cashier:</span>
                  <span>System Auto</span>
                </div>
                <div className="flex justify-between">
                  <span>Customer:</span>
                  <span className="truncate max-w-[150px]">{selectedOrder.customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span>Date:</span>
                  <span>{format(new Date(selectedOrder.createdAt), "dd/MM/yyyy")}</span>
                </div>
                <div className="flex justify-between">
                  <span>Time:</span>
                  <span>{format(new Date(selectedOrder.createdAt), "hh:mm:ss a")}</span>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                {selectedOrder.items.map((item, idx) => (
                  <div key={idx} className="space-y-1 animate-in fade-in slide-in-from-left-2 duration-300" style={{ animationDelay: `${idx * 50}ms` }}>
                    <div className="flex justify-between font-bold">
                      <span className="max-w-[200px] truncate">{item.name}</span>
                      <span>₦{(item.price * item.quantity).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-[10px] text-gray-500 italic">
                      <span>{item.quantity} X ₦{item.price.toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-dashed pt-4 space-y-1">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₦{selectedOrder.subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>VAT (15.0%)</span>
                  <span>₦{selectedOrder.vat.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-lg font-bold pt-2 mt-2 border-t border-black">
                  <span>Total</span>
                  <span>₦{selectedOrder.totalAmount.toLocaleString()}</span>
                </div>
              </div>

              <div className="mt-8 text-center space-y-2">
                <div className="inline-block border-2 border-black px-4 py-1 font-bold">
                  {selectedOrder.paymentMethod || 'CASH'}
                </div>
                <p className="pt-4 text-[9px] normal-case leading-tight text-gray-400 font-sans">
                  Thank you for shopping at MarketFlow!<br />
                  Keep this receipt for your records.<br />
                  Returns accepted within 7 days with receipt.
                </p>
              </div>
            </div>
          )}

          <DialogFooter className="p-4 bg-muted/30 border-t flex flex-row gap-2">
            <Button variant="outline" className="flex-1 gap-2 font-bold transition-all hover:scale-105" onClick={handlePrint}>
              <Printer className="h-4 w-4" /> Print
            </Button>
            <Button className="flex-1 font-bold transition-all hover:scale-105" onClick={() => setIsDetailsOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
