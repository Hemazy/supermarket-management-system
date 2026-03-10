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
  CalendarDays
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { MOCK_STAFF } from "@/lib/mock-data";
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

const getRoleColor = (role: UserRole) => {
  switch (role) {
    case 'Admin': return 'bg-primary text-white border-primary';
    case 'Manager': return 'bg-blue-100 text-blue-700 border-blue-200';
    case 'Cashier': return 'bg-secondary/10 text-secondary-foreground border-secondary/20';
    default: return 'bg-muted text-muted-foreground border-border';
  }
};

export default function StaffPage() {
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");

  useEffect(() => {
    setMounted(true);
  }, []);

  const filteredStaff = useMemo(() => {
    return MOCK_STAFF.filter(staff => {
      const matchesSearch = staff.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            staff.email.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesRole = roleFilter === "all" || staff.role === roleFilter;
      return matchesSearch && matchesRole;
    });
  }, [searchQuery, roleFilter]);

  if (!mounted) return null;

  return (
    <div className="space-y-6 p-6 pb-24 overflow-y-auto h-full bg-muted/20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold text-primary">User Management</h1>
          <p className="text-muted-foreground font-body">Provision accounts, manage permissions, and track staff availability.</p>
        </div>
        <StaffDialog />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Active Personnel', value: MOCK_STAFF.filter(s => s.status === 'Active').length, icon: Users, color: 'text-green-600' },
          { label: 'Managers', value: MOCK_STAFF.filter(s => s.role === 'Manager').length, icon: ShieldCheck, color: 'text-primary' },
          { label: 'Cashier Force', value: MOCK_STAFF.filter(s => s.role === 'Cashier').length, icon: Key, color: 'text-secondary' },
          { label: 'Inactive Accounts', value: MOCK_STAFF.filter(s => s.status === 'Inactive').length, icon: ShieldAlert, color: 'text-destructive' },
        ].map((item, idx) => (
          <Card key={idx} className="bg-white border-none shadow-sm">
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
            className="pl-10 bg-muted/30 border-none h-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="flex gap-2 w-full lg:w-auto">
          <Button 
            variant={roleFilter === 'all' ? 'default' : 'outline'} 
            size="sm" 
            className="font-bold"
            onClick={() => setRoleFilter('all')}
          >
            All
          </Button>
          {['Manager', 'Cashier', 'Staff'].map(role => (
            <Button 
              key={role}
              variant={roleFilter === role ? 'default' : 'outline'} 
              size="sm" 
              className="font-bold"
              onClick={() => setRoleFilter(role)}
            >
              {role}
            </Button>
          ))}
          <Button variant="ghost" size="icon" className="h-10 w-10">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="rounded-xl border bg-white overflow-hidden shadow-sm">
        <Table>
          <TableHeader className="bg-muted/30">
            <TableRow>
              <TableHead className="font-bold text-[11px] uppercase tracking-wider">Employee</TableHead>
              <TableHead className="font-bold text-[11px] uppercase tracking-wider">Access Level</TableHead>
              <TableHead className="font-bold text-[11px] uppercase tracking-wider">Joined Date</TableHead>
              <TableHead className="font-bold text-[11px] uppercase tracking-wider">Last Activity</TableHead>
              <TableHead className="font-bold text-[11px] uppercase tracking-wider">Status</TableHead>
              <TableHead className="text-right font-bold text-[11px] uppercase tracking-wider">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredStaff.length > 0 ? (
              filteredStaff.map((staff) => (
                <TableRow key={staff.id} className="hover:bg-muted/10 transition-colors group">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center text-lg font-black text-primary/40 border">
                        {staff.name[0]}
                      </div>
                      <div className="flex flex-col">
                        <span className="font-bold text-foreground">{staff.name}</span>
                        <span className="text-[10px] text-muted-foreground lowercase">{staff.email}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`font-bold text-[10px] uppercase px-2 py-0.5 ${getRoleColor(staff.role)}`}>
                      {staff.role}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs font-medium">
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <CalendarDays className="h-3 w-3" />
                      {staff.joinedDate ? format(new Date(staff.joinedDate), "MMM dd, yyyy") : 'N/A'}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1.5 text-xs font-medium">
                      <Clock className="h-3 w-3 text-muted-foreground" />
                      {staff.lastActive ? format(new Date(staff.lastActive), "hh:mm a") : 'Never'}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className={`h-2 w-2 rounded-full ${staff.status === 'Active' ? 'bg-green-500' : 'bg-destructive'}`} />
                      <span className="text-[10px] font-bold uppercase tracking-tighter">{staff.status}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <StaffDialog 
                        staff={staff} 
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
                        <DropdownMenuContent align="end" className="w-48">
                          <DropdownMenuItem onClick={() => toast({ title: "Permissions Updated", description: "Audit logs will reflect this change." })}>
                            <Key className="h-4 w-4 mr-2" /> Reset Password
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => toast({ title: "Session Terminated", description: "User has been forced to logout." })}>
                            <Clock className="h-4 w-4 mr-2" /> Force Logout
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive font-bold">
                            <Trash2 className="h-4 w-4 mr-2" /> Deactivate Account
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
                  No personnel records found matching your active filters.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
