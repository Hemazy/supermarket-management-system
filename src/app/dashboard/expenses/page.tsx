"use client"

import { useState, useMemo, useEffect } from "react";
import { ExpenseDialog } from "@/components/expenses/expense-dialog";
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
  Search, 
  Filter, 
  Download, 
  Wallet, 
  Calendar as CalendarIcon,
  MoreVertical,
  Edit2,
  Trash2,
  ArrowRight,
  AlertCircle,
  TrendingUp,
  Loader2
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { EXPENSE_CATEGORIES } from "@/lib/mock-data";
import { Expense } from "@/lib/types";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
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
import { Progress } from "@/components/ui/progress";
import { useCollection, useFirestore } from "@/firebase";
import { collection, doc, deleteDoc, updateDoc } from "firebase/firestore";

export default function ExpensesPage() {
  const firestore = useFirestore();
  const expensesQuery = useMemo(() => firestore ? collection(firestore, 'expenses') : null, [firestore]);
  const { data: expenses, loading } = useCollection<Expense>(expensesQuery);

  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const MONTHLY_BUDGET = 1500000;

  useEffect(() => {
    setMounted(true);
  }, []);

  const filteredExpenses = useMemo(() => {
    if (!expenses) return [];
    return expenses.filter(exp => {
      const matchesSearch = exp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            exp.description?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = categoryFilter === "all" || exp.category === categoryFilter;
      const matchesStatus = statusFilter === "all" || exp.status === statusFilter;
      return matchesSearch && matchesCategory && matchesStatus;
    }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [searchQuery, categoryFilter, statusFilter, expenses]);

  const totalExpense = useMemo(() => {
    return filteredExpenses.reduce((sum, exp) => sum + exp.amount, 0);
  }, [filteredExpenses]);

  const budgetUsagePercent = useMemo(() => {
    return Math.min(100, (totalExpense / MONTHLY_BUDGET) * 100);
  }, [totalExpense]);

  const handleDelete = async (id: string) => {
    if (!firestore) return;
    try {
      await deleteDoc(doc(firestore, 'expenses', id));
      toast({
        title: "Record Deleted",
        description: "Expense record has been voided.",
      });
    } catch (e) {
      toast({
        title: "Error",
        variant: "destructive",
        description: "Could not delete record."
      });
    }
  };

  const toggleStatus = async (expense: Expense) => {
    if (!firestore) return;
    const newStatus = expense.status === 'Paid' ? 'Pending' : 'Paid';
    try {
      await updateDoc(doc(firestore, 'expenses', expense.id), { status: newStatus });
      toast({
        title: "Status Updated",
        description: `Expense set to ${newStatus}.`,
      });
    } catch (e) {
      toast({
        title: "Error",
        variant: "destructive",
        description: "Update failed."
      });
    }
  };

  if (!mounted || loading) return <div className="flex h-full items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;

  return (
    <div className="space-y-6 p-6 pb-24 overflow-y-auto h-full bg-muted/20 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="animate-in slide-in-from-left duration-700">
          <h1 className="text-3xl font-headline font-bold text-primary">Expense Management</h1>
          <p className="text-muted-foreground font-body">Track, categorize and audit operational costs to optimize margins.</p>
        </div>
        <div className="flex gap-2 animate-in slide-in-from-right duration-700">
          <Button variant="outline" className="gap-2 bg-white hover:scale-105 transition-all shadow-sm">
            <Download className="h-4 w-4" /> Export Report
          </Button>
          <ExpenseDialog />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="bg-white border-none shadow-sm relative overflow-hidden animate-in zoom-in-95 duration-700 hover:shadow-md transition-all">
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="space-y-1">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Monthly Consumption</p>
                <p className="text-3xl font-black font-headline">₦{totalExpense.toLocaleString()}<span className="text-sm font-normal text-muted-foreground"> / ₦{MONTHLY_BUDGET.toLocaleString()}</span></p>
              </div>
              <div className={`p-2 rounded-lg ${budgetUsagePercent > 85 ? 'bg-destructive/10 text-destructive animate-pulse' : 'bg-green-100 text-green-600'}`}>
                {budgetUsagePercent > 85 ? <AlertCircle className="h-5 w-5" /> : <TrendingUp className="h-5 w-5" />}
              </div>
            </div>
            <div className="space-y-2">
              <Progress value={budgetUsagePercent} className={`h-2 ${budgetUsagePercent > 85 ? 'bg-destructive/20' : ''}`} />
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-tighter">
                <span className={budgetUsagePercent > 85 ? 'text-destructive' : 'text-muted-foreground'}>
                  {budgetUsagePercent.toFixed(1)}% Consumed
                </span>
                <span className="text-muted-foreground">Budget: ₦1,500,000</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-none shadow-sm hover:translate-y-[-4px] transition-all animate-in zoom-in-95 duration-700 delay-100 hover:shadow-md">
          <CardContent className="p-6 flex items-center gap-4 h-full">
            <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl group-hover:scale-110 transition-transform">
              <Wallet className="h-8 w-8" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">Pending Liabilities</p>
              <p className="text-3xl font-black font-headline text-primary">
                ₦{expenses?.filter(e => e.status === 'Pending').reduce((s, e) => s + e.amount, 0).toLocaleString()}
              </p>
              <p className="text-[10px] text-muted-foreground font-medium mt-1">Due within current cycle</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-none shadow-sm hover:translate-y-[-4px] transition-all animate-in zoom-in-95 duration-700 delay-200 hover:shadow-md">
          <CardContent className="p-6 flex items-center gap-4 h-full">
            <div className="p-4 bg-yellow-50 text-yellow-600 rounded-2xl group-hover:scale-110 transition-transform">
              <CalendarIcon className="h-8 w-8" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">Active Accounts</p>
              <p className="text-3xl font-black font-headline">
                {new Set(filteredExpenses.map(e => e.category)).size}
              </p>
              <p className="text-[10px] text-muted-foreground font-medium mt-1">Operational cost centers</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col lg:flex-row items-center gap-4 bg-card p-4 rounded-xl border shadow-sm animate-in slide-in-from-bottom duration-700">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search expense titles, IDs, or categories..." 
            className="pl-10 bg-muted/30 border-none h-10 transition-all focus:bg-white"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="flex flex-wrap gap-2 w-full lg:w-auto">
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-[150px] h-10 bg-white shadow-sm">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {EXPENSE_CATEGORIES.map(cat => (
                <SelectItem key={cat} value={cat}>{cat}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[130px] h-10 bg-white shadow-sm">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="Paid">Paid</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="outline" size="icon" className="h-10 w-10 bg-white hover:rotate-90 transition-transform shadow-sm">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="rounded-xl border bg-white overflow-hidden shadow-sm animate-in fade-in duration-1000">
        <Table>
          <TableHeader className="bg-muted/30">
            <TableRow>
              <TableHead className="font-bold text-[11px] uppercase tracking-wider">Expense Record</TableHead>
              <TableHead className="font-bold text-[11px] uppercase tracking-wider">Department</TableHead>
              <TableHead className="font-bold text-[11px] uppercase tracking-wider">Audit Date</TableHead>
              <TableHead className="font-bold text-[11px] uppercase tracking-wider">Amount</TableHead>
              <TableHead className="font-bold text-[11px] uppercase tracking-wider">Status</TableHead>
              <TableHead className="text-right font-bold text-[11px] uppercase tracking-wider">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredExpenses.length > 0 ? (
              filteredExpenses.map((expense) => (
                <TableRow key={expense.id} className="hover:bg-muted/20 transition-colors group">
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-bold text-foreground group-hover:text-primary transition-colors">{expense.title}</span>
                      <span className="text-[10px] text-muted-foreground font-mono uppercase">ID: {expense.id.slice(0, 8)}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="bg-primary/5 text-primary border-primary/10 text-[10px] uppercase font-bold px-2 py-0">
                      {expense.category}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs font-medium">
                    {new Date(expense.date).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                  </TableCell>
                  <TableCell className="font-black text-red-600">
                    -₦{expense.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant="outline" 
                      className={expense.status === 'Paid' 
                        ? 'bg-green-50 text-green-700 border-green-200 font-bold text-[10px]' 
                        : 'bg-yellow-50 text-yellow-700 border-yellow-200 font-bold text-[10px]'}
                    >
                      {expense.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <ExpenseDialog 
                        expense={expense} 
                        trigger={
                          <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-muted">
                            <Edit2 className="h-4 w-4" />
                          </Button>
                        }
                      />
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-muted">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem className="text-destructive font-bold" onClick={() => handleDelete(expense.id)}>
                            <Trash2 className="h-4 w-4 mr-2" /> Void Record
                          </DropdownMenuItem>
                          <DropdownMenuItem className="font-bold" onClick={() => toggleStatus(expense)}>
                            <ArrowRight className="h-4 w-4 mr-2" /> Mark as {expense.status === 'Paid' ? 'Pending' : 'Paid'}
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="h-32 text-center text-muted-foreground italic">
                  No expense records found matching your active filters.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
