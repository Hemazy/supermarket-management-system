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
import { useFirestore } from "@/firebase";
import { collection, addDoc, doc, setDoc } from "firebase/firestore";

interface StaffDialogProps {
  staff?: User;
  trigger?: React.ReactNode;
}

export function StaffDialog({ staff, trigger }: StaffDialogProps) {
  const firestore = useFirestore();
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: staff?.name || "",
    email: staff?.email || "",
    role: staff?.role || "Cashier" as UserRole,
    status: staff?.status || "Active" as 'Active' | 'Inactive'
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

  const handleSave = async () => {
    if (!firestore) return;
    if (!formData.name || !formData.email) {
      toast({
        title: "Validation Error",
        description: "Full name and valid email are required.",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    const staffData = {
      ...formData,
      joinedDate: staff?.joinedDate || new Date().toISOString()
    };

    try {
      if (staff?.id) {
        await setDoc(doc(firestore, 'staff', staff.id), staffData, { merge: true });
      } else {
        await addDoc(collection(firestore, 'staff'), staffData);
      }

      toast({
        title: staff ? "Profile Updated" : "Account Provisioned",
        description: `${formData.name} is now a live system user.`,
      });
      setIsOpen(false);
    } catch (e) {
      toast({
        title: "Database Error",
        description: "Could not persist staff record. Check your permissions.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button className="gap-2 font-bold shadow-lg hover:scale-105 active:scale-95 transition-all">
            <UserPlus className="h-5 w-5" /> Provision Account
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] animate-in zoom-in-95 duration-300 rounded-xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-headline font-bold text-primary flex items-center gap-2">
            <ShieldCheck className="h-6 w-6" />
            {staff ? "Edit Permissions" : "New Staff Identity"}
          </DialogTitle>
        </DialogHeader>
        
        <div className="grid gap-6 py-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Legal Full Name</Label>
            <Input 
              id="name" 
              placeholder="e.g. Adebayo Ogunlesi" 
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="focus:ring-primary h-11"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Work Email Address</Label>
            <Input 
              id="email" 
              type="email"
              placeholder="name@marketflow.com" 
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="focus:ring-primary h-11"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="role" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">System Role</Label>
              <Select 
                onValueChange={(val) => setFormData({...formData, role: val as UserRole})}
                defaultValue={formData.role}
              >
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="Select Role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Admin">Admin (Full Control)</SelectItem>
                  <SelectItem value="Manager">Manager</SelectItem>
                  <SelectItem value="Cashier">Cashier</SelectItem>
                  <SelectItem value="Staff">General Staff</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="status" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Security Status</Label>
              <Select 
                onValueChange={(val) => setFormData({...formData, status: val as 'Active' | 'Inactive'})}
                defaultValue={formData.status}
              >
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Inactive">Suspended</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {!staff && (
            <div className="p-4 bg-primary/5 rounded-xl border border-dashed border-primary/20 text-xs text-primary font-medium animate-pulse">
              <p className="font-black mb-1 uppercase tracking-widest">Compliance Note:</p>
              Provisioning an account authorizes this user to access the Supermarket Control Center under the specified role.
            </div>
          )}
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={() => setIsOpen(false)} className="font-bold">Discard</Button>
          <Button onClick={handleSave} disabled={loading} className="font-black min-w-[140px] shadow-md hover:scale-105 transition-all">
            {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
            {staff ? "Commit Changes" : "Confirm Provisioning"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
