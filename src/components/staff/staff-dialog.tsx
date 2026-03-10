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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UserPlus, Edit2, Loader2, ShieldCheck } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { User, UserRole } from "@/lib/types";

interface StaffDialogProps {
  staff?: User;
  trigger?: React.ReactNode;
}

export function StaffDialog({ staff, trigger }: StaffDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: staff?.name || "",
    email: staff?.email || "",
    role: staff?.role || "Cashier" as UserRole,
    status: staff?.status || "Active" as const
  });

  useEffect(() => {
    if (staff) {
      setFormData({
        name: staff.name,
        email: staff.email,
        role: staff.role,
        status: staff.status || "Active"
      });
    }
  }, [staff]);

  const handleSave = () => {
    if (!formData.name || !formData.email) {
      toast({
        title: "Validation Error",
        description: "Please provide a name and email.",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      toast({
        title: staff ? "Profile Updated" : "Account Created",
        description: `${formData.name} is now registered as a ${formData.role}.`,
      });
      setLoading(false);
      setIsOpen(false);
    }, 600);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button className="gap-2 font-bold bg-primary text-white">
            <UserPlus className="h-5 w-5" /> Add New Staff
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-headline font-bold text-primary flex items-center gap-2">
            <ShieldCheck className="h-6 w-6" />
            {staff ? "Edit Staff Account" : "Provision New Account"}
          </DialogTitle>
        </DialogHeader>
        
        <div className="grid gap-6 py-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Full Name</Label>
            <Input 
              id="name" 
              placeholder="e.g. Michael Chen" 
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Email Address</Label>
            <Input 
              id="email" 
              type="email"
              placeholder="michael@marketflow.com" 
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="role" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">System Role</Label>
              <Select 
                onValueChange={(val) => setFormData({...formData, role: val as UserRole})}
                defaultValue={formData.role}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Admin">Admin</SelectItem>
                  <SelectItem value="Manager">Manager</SelectItem>
                  <SelectItem value="Cashier">Cashier</SelectItem>
                  <SelectItem value="Staff">General Staff</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="status" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Account Status</Label>
              <Select 
                onValueChange={(val) => setFormData({...formData, status: val as 'Active' | 'Inactive'})}
                defaultValue={formData.status}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {!staff && (
            <div className="p-4 bg-muted/30 rounded-lg border border-dashed text-xs text-muted-foreground">
              <p className="font-bold mb-1">Security Note:</p>
              An automated password reset email will be sent to the user's registered address once the account is provisioned.
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
          <Button onClick={handleSave} disabled={loading} className="font-bold">
            {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
            {staff ? "Update Profile" : "Create Account"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
