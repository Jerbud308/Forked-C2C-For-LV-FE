import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

interface SBAInfoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (data: SBAInfo) => void;
}

export interface SBAInfo {
  counselorName: string;
  counselorEmail: string;
  counselorPhone: string;
  vbocLocation: string;
  certExpiration: string;
  notes: string;
}

export const SBAInfoModal = ({ open, onOpenChange, onSave }: SBAInfoModalProps) => {
  const [formData, setFormData] = useState<SBAInfo>({
    counselorName: '',
    counselorEmail: '',
    counselorPhone: '',
    vbocLocation: '',
    certExpiration: '',
    notes: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.counselorEmail.includes('@')) {
      toast.error('Please enter a valid email address');
      return;
    }

    onSave(formData);
    toast.success('SBA information saved successfully');
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Update SBA Information</DialogTitle>
          <DialogDescription>
            Add your SBA counselor details to activate the Veteran Resources Hub
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6 py-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="counselorName">SBA Counselor Name *</Label>
              <Input
                id="counselorName"
                required
                value={formData.counselorName}
                onChange={(e) => setFormData({ ...formData, counselorName: e.target.value })}
                placeholder="John Smith"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="counselorEmail">SBA Counselor Email *</Label>
              <Input
                id="counselorEmail"
                type="email"
                required
                value={formData.counselorEmail}
                onChange={(e) => setFormData({ ...formData, counselorEmail: e.target.value })}
                placeholder="john.smith@sba.gov"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="counselorPhone">SBA Counselor Phone</Label>
              <Input
                id="counselorPhone"
                type="tel"
                value={formData.counselorPhone}
                onChange={(e) => setFormData({ ...formData, counselorPhone: e.target.value })}
                placeholder="(555) 123-4567"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="vbocLocation">VBOC Location</Label>
              <Input
                id="vbocLocation"
                value={formData.vbocLocation}
                onChange={(e) => setFormData({ ...formData, vbocLocation: e.target.value })}
                placeholder="Miami, FL"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="certExpiration">SDVOSB Certification Expiration Date</Label>
              <Input
                id="certExpiration"
                type="date"
                value={formData.certExpiration}
                onChange={(e) => setFormData({ ...formData, certExpiration: e.target.value })}
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="notes">Notes / Additional Resources</Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Add any additional notes or resources from your SBA meetings..."
                rows={4}
              />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" className="bg-[#FF6B1A] hover:bg-[#FF6B1A]/90">
              Save Information
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
