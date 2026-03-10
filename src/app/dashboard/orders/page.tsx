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
  Calculator
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { MOCK_ORDERS } from "@/lib/mock-data";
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
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [paymentFilter, setPaymentFilter] = useState<string>("all");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const filteredOrders = useMemo(() => {
    return MOCK_ORDERS.filter(order => {
      const matchesSearch = 
        order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.items.some(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesStatus = statusFilter === "all" || order.status === statusFilter;
      const matchesPayment = paymentFilter === "all" || order.paymentMethod === paymentFilter;
      
      return matchesSearch && matchesStatus && matchesPayment;
    });
  }, [searchQuery, statusFilter, paymentFilter]);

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

  const updateStatus = (orderId: string, newStatus: OrderStatus) => {
    toast({
      title: "Status Updated",
      description: `Order ${orderId} is now ${newStatus}.`,
    });
  };

  return (
    <div className="space-y-6 p-6 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold text-primary">Sales Management</h1>
          <p className="text-muted-foreground font-body">Detailed tracking and financial audit of supermarket sales.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" /> Export CSV
          </Button>
          <Button variant="default" className="gap-2">
            <Printer className="h-4 w-4" /> Print Daily Report
          </Button>
        </div>
      </div>

      {/* Quick Stats Summary */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-primary/5 border-primary/10">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-2 bg-primary/10 rounded-full text-primary">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Total Sales</p>
              <p className="text-xl font-bold font-headline">${stats.revenue.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-secondary/5 border-secondary/10">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-2 bg-secondary/10 rounded-full text-secondary">
              <Percent className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">VAT Collected</p>
              <p className="text-xl font-bold font-headline">${stats.tax.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-blue-50 border-blue-100">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-2 bg-blue-100 rounded-full text-blue-600">
              <Calculator className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Avg. Transaction</p>
              <p className="text-xl font-bold font-headline">${stats.average.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-muted/50 border-muted">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-2 bg-muted rounded-full text-muted-foreground">
              <ReceiptIcon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Transactions</p>
              <p className="text-xl font-bold font-headline">{stats.count}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center gap-4 bg-card p-4 rounded-lg border shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search by ID, customer or product..." 
            className="pl-10 h-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[140px] h-10">
              <Filter className="h-3 w-3 mr-2 opacity-50" />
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
            <SelectTrigger className="w-[140px] h-10">
              <CreditCard className="h-3 w-3 mr-2 opacity-50" />
              <SelectValue placeholder="Payment" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Methods</SelectItem>
              <SelectItem value="Cash">Cash</SelectItem>
              <SelectItem value="Card">Card</SelectItem>
              <SelectItem value="Transfer">Transfer</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="outline" size="icon" className="h-10 w-10">
            <CalendarIcon className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="rounded-md border bg-background overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead className="font-bold">Order ID</TableHead>
              <TableHead className="font-bold">Customer</TableHead>
              <TableHead className="font-bold">Date</TableHead>
              <TableHead className="font-bold">Total (Inc. VAT)</TableHead>
              <TableHead className="font-bold text-center">Payment</TableHead>
              <TableHead className="font-bold">Status</TableHead>
              <TableHead className="text-right font-bold">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order) => (
                <TableRow key={order.id} className="hover:bg-muted/30 transition-colors group">
                  <TableCell className="font-mono text-[10px] text-muted-foreground group-hover:text-primary font-bold">{order.id}</TableCell>
                  <TableCell className="font-medium">{order.customerName}</TableCell>
                  <TableCell className="text-xs whitespace-nowrap">
                    {mounted ? new Date(order.createdAt).toLocaleDateString() : '...'}
                    <span className="block text-muted-foreground opacity-50">
                      {mounted ? new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '...'}
                    </span>
                  </TableCell>
                  <TableCell className="font-bold text-primary">
                    ${order.totalAmount.toFixed(2)}
                  </TableCell>
                  <TableCell className="text-center">
                    <div className="flex flex-col items-center gap-1">
                      <div className="p-1 rounded bg-muted">
                        {getPaymentIcon(order.paymentMethod)}
                      </div>
                      <span className="text-[10px] text-muted-foreground">{order.paymentMethod || 'Manual'}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={cn("font-medium", getStatusColor(order.status))}>
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="outline" size="sm" className="h-8 w-8 p-0" onClick={() => handleViewDetails(order)}>
                        <Eye className="h-4 w-4" />
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Update Status</DropdownMenuLabel>
                          <DropdownMenuItem onClick={() => updateStatus(order.id, 'Completed')}>
                            <CheckCircle2 className="h-4 w-4 mr-2 text-green-600" /> Mark Completed
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => updateStatus(order.id, 'Cancelled')}>
                            <XCircle className="h-4 w-4 mr-2 text-destructive" /> Cancel Order
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem onClick={() => { setSelectedOrder(order); setIsDetailsOpen(true); setTimeout(handlePrint, 100); }}>
                            <Printer className="h-4 w-4 mr-2" /> Quick Print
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

      {/* Sale Details / Authentic Receipt View */}
      <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
        <DialogContent className="sm:max-w-[400px] p-0 overflow-hidden border-none shadow-2xl">
          <DialogHeader className="p-6 bg-primary text-primary-foreground">
            <DialogTitle className="text-xl">Transaction Record</DialogTitle>
            <DialogDescription className="text-primary-foreground/70 font-mono">
              Ref: {selectedOrder?.id}
            </DialogDescription>
          </DialogHeader>
          
          {selectedOrder && (
            <div className="bg-white text-black p-8 font-mono text-xs uppercase" id="receipt-print">
              <div className="text-center mb-6 space-y-1">
                <h3 className="text-2xl font-bold tracking-tighter">MARKETFLOW</h3>
                <p className="text-[10px]">123 Supermarket Blvd, Fresh Sector</p>
                <p className="text-[10px]">VAT Reg: 123-456-789</p>
              </div>

              <div className="border-t border-b border-dashed py-2 mb-4 space-y-1">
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
                  <span>{new Date(selectedOrder.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Time:</span>
                  <span>{new Date(selectedOrder.createdAt).toLocaleTimeString()}</span>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                {selectedOrder.items.map((item, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between font-bold">
                      <span>{item.name}</span>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-[10px] text-gray-600">
                      <span>{item.quantity} X ${item.price.toFixed(2)}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-dashed pt-4 space-y-1">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${selectedOrder.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>VAT (15.0%)</span>
                  <span>${selectedOrder.vat.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold pt-2 mt-2 border-t border-black">
                  <span>Total</span>
                  <span>${selectedOrder.totalAmount.toFixed(2)}</span>
                </div>
              </div>

              <div className="mt-8 text-center space-y-2">
                <div className="inline-block border-2 border-black px-4 py-1 font-bold">
                  {selectedOrder.paymentMethod || 'CASH'}
                </div>
                <p className="pt-4 text-[9px] normal-case leading-tight text-gray-500">
                  Thank you for shopping at MarketFlow!<br />
                  Keep this receipt for your records.<br />
                  Returns accepted within 7 days.
                </p>
              </div>
            </div>
          )}

          <DialogFooter className="p-4 bg-muted/30 border-t flex flex-row gap-2">
            <Button variant="outline" className="flex-1 gap-2" onClick={handlePrint}>
              <Printer className="h-4 w-4" /> Print Receipt
            </Button>
            <Button className="flex-1" onClick={() => setIsDetailsOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
