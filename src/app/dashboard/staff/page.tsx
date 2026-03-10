"use client"

import { useState, useMemo, useEffect } from "react";
import { StaffDialog } from "@/components/staff/staff-dialog";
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
  Users, 
  ShieldCheck, 
  Clock,
  MoreVertical,
  Edit2,
  Trash2,
  Key,
  ShieldAlert,
  CalendarDays,
  Loader2
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { User, UserRole } from "@/lib/types";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "@/hooks/use-toast";
import { format } from "date-fns";
import { useCollection, useFirestore } from "@/firebase";
import { collection, doc, deleteDoc } from "firebase/firestore";

const getRoleColor = (role: UserRole) => {
  switch (role) {
    case 'Admin': return 'bg-primary text-white border-primary';
    case 'Manager': return 'bg-blue-100 text-blue-700 border-blue-200';
    case 'Cashier': return 'bg-secondary/10 text-secondary-foreground border-secondary/20';
    default: return 'bg-muted text-muted-foreground border-border';
  }
};

export default function StaffPage() {
  const firestore = useFirestore();
  const staffQuery = useMemo(() => firestore ? collection(firestore, 'staff') : null, [firestore]);
  const { data: staff, loading } = useCollection<User>(staffQuery);

  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");

  const filteredStaff = useMemo(() => {
    if (!staff) return [];
    return staff.filter(s => {
      const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            s.email.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesRole = roleFilter === "all" || s.role === roleFilter;
      return matchesSearch && matchesRole;
    });
  }, [searchQuery, roleFilter, staff]);

  const stats = useMemo(() => {
    if (!staff) return { active: 0, managers: 0, cashiers: 0, inactive: 0 };
    return {
      active: staff.filter(s => s.status === 'Active').length,
      managers: staff.filter(s => s.role === 'Manager').length,
      cashiers: staff.filter(s => s.role === 'Cashier').length,
      inactive: staff.filter(s => s.status === 'Inactive').length,
    };
  }, [staff]);

  const handleDelete = async (id: string) => {
    if (!firestore) return;
    try {
      await deleteDoc(doc(firestore, 'staff', id));
      toast({
        title: "Account Terminated",
        description: "Staff record has been removed from the system.",
      });
    } catch (e) {
      toast({
        title: "Deletion Failed",
        description: "Could not remove staff record.",
        variant: "destructive"
      });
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
    <div className="space-y-6 p-6 pb-24 overflow-y-auto h-full bg-muted/20 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold text-primary">Personnel Control</h1>
          <p className="text-muted-foreground font-body">Provision accounts, manage permissions, and track staff availability.</p>
        </div>
        <StaffDialog />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Active Personnel', value: stats.active, icon: Users, color: 'text-green-600' },
          { label: 'Managers', value: stats.managers, icon: ShieldCheck, color: 'text-primary' },
          { label: 'Cashier Force', value: stats.cashiers, icon: Key, color: 'text-secondary' },
          { label: 'Inactive Accounts', value: stats.inactive, icon: ShieldAlert, color: 'text-destructive' },
        ].map((item, idx) => (
          <Card key={idx} className="bg-white border-none shadow-sm hover:translate-y-[-2px] transition-transform duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <item.icon className={`h-5 w-5 ${item.color}`} />
                <Badge variant="outline" className="text-[10px] font-bold uppercase tracking-tighter">Live</Badge>
              </div>
              <p className="text-2xl font-black font-headline">{item.value}</p>
              <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest mt-1">{item.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row items-center gap-4 bg-card p-4 rounded-xl border shadow-sm">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search by name, email, or department..." 
            className="pl-10 bg-muted/30 border-none h-10 transition-all focus:bg-white"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="flex gap-2 w-full lg:w-auto">
          <Button 
            variant={roleFilter === 'all' ? 'default' : 'outline'} 
            size="sm" 
            className="font-bold transition-all"
            onClick={() => setRoleFilter('all')}
          >
            All
          </Button>
          {['Manager', 'Cashier', 'Staff'].map(role => (
            <Button 
              key={role}
              variant={roleFilter === role ? 'default' : 'outline'} 
              size="sm" 
              className="font-bold transition-all"
              onClick={() => setRoleFilter(role)}
            >
              {role}
            </Button>
          ))}
        </div>
      </div>

      <div className="rounded-xl border bg-white overflow-hidden shadow-sm">
        <Table>
          <TableHeader className="bg-muted/30">
            <TableRow>
              <TableHead className="font-bold text-[11px] uppercase tracking-wider">Employee</TableHead>
              <TableHead className="font-bold text-[11px] uppercase tracking-wider">Access Level</TableHead>
              <TableHead className="font-bold text-[11px] uppercase tracking-wider">Joined Date</TableHead>
              <TableHead className="font-bold text-[11px] uppercase tracking-wider">Status</TableHead>
              <TableHead className="text-right font-bold text-[11px] uppercase tracking-wider">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredStaff.length > 0 ? (
              filteredStaff.map((s) => (
                <TableRow key={s.id} className="hover:bg-muted/10 transition-colors group">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-lg font-black text-primary border border-primary/20">
                        {s.name[0]}
                      </div>
                      <div className="flex flex-col">
                        <span className="font-bold text-foreground group-hover:text-primary transition-colors">{s.name}</span>
                        <span className="text-[10px] text-muted-foreground lowercase">{s.email}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`font-bold text-[10px] uppercase px-2 py-0.5 ${getRoleColor(s.role)}`}>
                      {s.role}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs font-medium">
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <CalendarDays className="h-3 w-3" />
                      {s.joinedDate ? format(new Date(s.joinedDate), "MMM dd, yyyy") : 'N/A'}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className={`h-2 w-2 rounded-full ${s.status === 'Active' ? 'bg-green-500 animate-pulse' : 'bg-destructive'}`} />
                      <span className="text-[10px] font-bold uppercase tracking-tighter">{s.status}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <StaffDialog 
                        staff={s} 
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
                        <DropdownMenuContent align="end" className="w-48 animate-in zoom-in-95 duration-200">
                          <DropdownMenuItem onClick={() => toast({ title: "Audit Log Triggered", description: "Password reset sequence initiated." })}>
                            <Key className="h-4 w-4 mr-2" /> Reset Password
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive font-bold" onClick={() => handleDelete(s.id)}>
                            <Trash2 className="h-4 w-4 mr-2" /> Delete Account
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="h-32 text-center text-muted-foreground italic">
                  No personnel records found matching your filters.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
