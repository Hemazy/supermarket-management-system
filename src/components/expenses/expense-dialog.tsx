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
import { Plus, Loader2, Wallet } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { Expense, ExpenseCategory } from "@/lib/types";
import { EXPENSE_CATEGORIES } from "@/lib/mock-data";

interface ExpenseDialogProps {
  expense?: Expense;
  trigger?: React.ReactNode;
}

export function ExpenseDialog({ expense, trigger }: ExpenseDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: expense?.title || "",
    category: expense?.category || "Others" as ExpenseCategory,
    amount: expense?.amount.toString() || "",
    date: expense?.date || new Date().toISOString().split('T')[0],
    description: expense?.description || "",
    status: expense?.status || "Paid" as const
  });

  useEffect(() => {
    if (expense) {
      setFormData({
        title: expense.title,
        category: expense.category,
        amount: expense.amount.toString(),
        date: expense.date,
        description: expense.description || "",
        status: expense.status
      });
    }
  }, [expense]);

  const handleSave = () => {
    if (!formData.title || !formData.amount) {
      toast({
        title: "Validation Error",
        description: "Please provide a title and amount.",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    setTimeout(() => {
      toast({
        title: expense ? "Expense Updated" : "Expense Recorded",
        description: `${formData.title} for ₦${Number(formData.amount).toLocaleString()} has been logged.`,
      });
      setLoading(false);
      setIsOpen(false);
    }, 500);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button className="gap-2 font-bold transition-all hover:scale-105 active:scale-95">
            <Plus className="h-5 w-5" /> Record Expense
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] animate-in zoom-in-95 duration-300">
        <DialogHeader>
          <DialogTitle className="text-2xl font-headline font-bold text-primary flex items-center gap-2">
            <Wallet className="h-6 w-6 animate-pulse" />
            {expense ? "Edit Expense Record" : "New Operational Cost"}
          </DialogTitle>
        </DialogHeader>
        
        <div className="grid gap-6 py-4">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Title / Purpose</Label>
            <Input 
              id="title" 
              placeholder="e.g. Electricity Bill - March" 
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              className="focus:ring-primary"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="category" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Category</Label>
              <Select 
                onValueChange={(val) => setFormData({...formData, category: val as ExpenseCategory})}
                defaultValue={formData.category}
              >
                <SelectTrigger className="focus:ring-primary">
                  <SelectValue placeholder="Select Category" />
                </SelectTrigger>
                <SelectContent>
                  {EXPENSE_CATEGORIES.map(cat => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="status" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Payment Status</Label>
              <Select 
                onValueChange={(val) => setFormData({...formData, status: val as 'Paid' | 'Pending'})}
                defaultValue={formData.status}
              >
                <SelectTrigger className="focus:ring-primary">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Paid">Paid</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="amount" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Amount (₦)</Label>
              <Input 
                id="amount" 
                type="number" 
                placeholder="0.00"
                value={formData.amount}
                onChange={(e) => setFormData({...formData, amount: e.target.value})}
                className="focus:ring-primary"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="date" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Date</Label>
              <Input 
                id="date" 
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
                className="focus:ring-primary"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Additional Details</Label>
            <Textarea 
              id="description" 
              placeholder="Supplier name, invoice number, or specific notes..." 
              className="resize-none focus:ring-primary"
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
          <Button onClick={handleSave} disabled={loading} className="font-bold transition-all hover:scale-105">
            {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
            {expense ? "Update Record" : "Save Expense"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
