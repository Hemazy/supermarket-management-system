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
  TrendingDown, 
  Wallet, 
  Calendar as CalendarIcon,
  MoreVertical,
  Edit2,
  Trash2,
  ArrowRight,
  AlertCircle,
  TrendingUp
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { MOCK_EXPENSES, EXPENSE_CATEGORIES } from "@/lib/mock-data";
import { Expense, ExpenseCategory } from "@/lib/types";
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

export default function ExpensesPage() {
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const MONTHLY_BUDGET = 15000;

  useEffect(() => {
    setMounted(true);
  }, []);

  const filteredExpenses = useMemo(() => {
    return MOCK_EXPENSES.filter(exp => {
      const matchesSearch = exp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            exp.description?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = categoryFilter === "all" || exp.category === categoryFilter;
      const matchesStatus = statusFilter === "all" || exp.status === statusFilter;
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [searchQuery, categoryFilter, statusFilter]);

  const totalExpense = useMemo(() => {
    return filteredExpenses.reduce((sum, exp) => sum + exp.amount, 0);
  }, [filteredExpenses]);

  const budgetUsagePercent = useMemo(() => {
    return Math.min(100, (totalExpense / MONTHLY_BUDGET) * 100);
  }, [totalExpense]);

  if (!mounted) return null;

  return (
    <div className="space-y-6 p-6 pb-24 overflow-y-auto h-full bg-muted/20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold text-primary">Expense Management</h1>
          <p className="text-muted-foreground font-body">Track, categorize and audit operational costs to optimize margins.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 bg-white">
            <Download className="h-4 w-4" /> Export Report
          </Button>
          <ExpenseDialog />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="bg-white border-none shadow-sm relative overflow-hidden">
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="space-y-1">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Monthly Budget</p>
                <p className="text-3xl font-black font-headline">${totalExpense.toLocaleString()}<span className="text-sm font-normal text-muted-foreground"> / ${MONTHLY_BUDGET.toLocaleString()}</span></p>
              </div>
              <div className={`p-2 rounded-lg ${budgetUsagePercent > 85 ? 'bg-destructive/10 text-destructive' : 'bg-green-100 text-green-600'}`}>
                {budgetUsagePercent > 85 ? <AlertCircle className="h-5 w-5" /> : <TrendingUp className="h-5 w-5" />}
              </div>
            </div>
            <div className="space-y-2">
              <Progress value={budgetUsagePercent} className={`h-2 ${budgetUsagePercent > 85 ? 'bg-destructive/20' : ''}`} />
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-tighter">
                <span className={budgetUsagePercent > 85 ? 'text-destructive' : 'text-muted-foreground'}>
                  {budgetUsagePercent.toFixed(1)}% Consumed
                </span>
                <span className="text-muted-foreground">Threshold: $15,000</span>
              </div>
            </div>
            {budgetUsagePercent > 85 && (
              <div className="mt-4 p-2 bg-destructive/5 border border-destructive/10 rounded-lg text-[10px] text-destructive font-bold animate-pulse flex items-center gap-2">
                <AlertCircle className="h-3 w-3" /> BUDGET THRESHOLD ALERT: Review non-essential spending.
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="bg-white border-none shadow-sm">
          <CardContent className="p-6 flex items-center gap-4 h-full">
            <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl">
              <Wallet className="h-8 w-8" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">Pending Liabilities</p>
              <p className="text-3xl font-black font-headline text-primary">
                ${MOCK_EXPENSES.filter(e => e.status === 'Pending').reduce((s, e) => s + e.amount, 0).toLocaleString()}
              </p>
              <p className="text-[10px] text-muted-foreground font-medium mt-1">Due within current cycle</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-none shadow-sm">
          <CardContent className="p-6 flex items-center gap-4 h-full">
            <div className="p-4 bg-yellow-50 text-yellow-600 rounded-2xl">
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

      <div className="flex flex-col lg:flex-row items-center gap-4 bg-card p-4 rounded-xl border shadow-sm">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search expense titles, IDs, or categories..." 
            className="pl-10 bg-muted/30 border-none h-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="flex flex-wrap gap-2 w-full lg:w-auto">
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-[150px] h-10 bg-white">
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
            <SelectTrigger className="w-[130px] h-10 bg-white">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="Paid">Paid</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="outline" size="icon" className="h-10 w-10 bg-white">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="rounded-xl border bg-white overflow-hidden shadow-sm">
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
                      <span className="font-bold text-foreground">{expense.title}</span>
                      <span className="text-[10px] text-muted-foreground font-mono uppercase">ID: {expense.id}</span>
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
                    -${expense.amount.toFixed(2)}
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
                    <div className="flex justify-end gap-1">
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
                          <DropdownMenuItem className="text-destructive font-bold">
                            <Trash2 className="h-4 w-4 mr-2" /> Void Record
                          </DropdownMenuItem>
                          <DropdownMenuItem className="font-bold">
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
