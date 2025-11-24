import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogOverlay } from "@/components/ui/dialog";
import { Zap, X } from "lucide-react";
import { acronymCategories } from "@/lib/c2c/acronymsData";
import c2cLogo from "@/assets/c2c-logo.png";

interface AcronymGlossaryModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const AcronymGlossaryModal = ({ open, onOpenChange }: AcronymGlossaryModalProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogOverlay className="bg-black/40" />
      <DialogContent className="max-w-[1200px] h-[75vh] overflow-hidden flex flex-col p-0">
        <DialogHeader className="bg-[#0E2C58] text-white p-4 rounded-t-lg flex-shrink-0 relative">
          <DialogTitle className="flex items-center gap-2 text-xl">
            <img src={c2cLogo} alt="C2C" className="h-6 w-6" />
            <Zap className="h-4 w-4 text-[#FF6B1A]" />
            Government Contracting Acronyms
          </DialogTitle>
          <button
            onClick={() => onOpenChange(false)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-[#FF6B1A] transition-colors"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
        </DialogHeader>
        
        <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 max-w-6xl mx-auto">
            {acronymCategories.map((category) => (
              <div 
                key={category.id}
                className="bg-white rounded-lg p-3 border border-gray-200 shadow-sm"
              >
                <h3 className="text-[#0E2C58] font-bold text-base mb-2 pb-1.5 border-b border-[#FF6B1A] uppercase">
                  {category.title}
                </h3>
                <div className="space-y-1">
                  {category.acronyms.map((acronym) => (
                    <div 
                      key={acronym.code}
                      className="flex items-start gap-2.5 py-1 hover:bg-gray-50 rounded px-1.5 transition-colors"
                    >
                      <div className="text-lg font-bold text-[#0E2C58] min-w-[90px] flex-shrink-0">
                        {acronym.code}
                      </div>
                      <div className="text-sm text-gray-700 leading-relaxed">
                        {acronym.fullName}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
