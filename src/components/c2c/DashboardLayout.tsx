import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { SidebarProvider, SidebarTrigger, SidebarInset } from '@/components/ui/sidebar';
import { C2CSidebar } from './C2CSidebar';
import { AcronymGlossaryModal } from './AcronymGlossaryModal';
import { MessageBoardModal } from './MessageBoardModal';
import { BookOpen, MessageSquare } from 'lucide-react';

interface DashboardLayoutProps {
  children: React.ReactNode;
  activePage?: 'dashboard' | 'projects' | 'insights' | 'status' | 'docs' | 'resources' | 'meetings' | 'bid' | 'vendors' | 'capabilitystatement';
}

export const DashboardLayout = ({ children, activePage }: DashboardLayoutProps) => {
  const navigate = useNavigate();
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [messageBoardOpen, setMessageBoardOpen] = useState(false);

  return (
    <SidebarProvider defaultOpen={true}>
      <div className="min-h-screen flex w-full bg-gradient-to-br from-[#F3F4F6] to-[#E5E7EB]">
        {/* Sidebar */}
        <C2CSidebar />

        {/* Main Content Area */}
        <SidebarInset className="flex-1 flex flex-col">
          {/* Header with Sidebar Trigger */}
          <header className="sticky top-0 z-10 bg-[#0A2240] border-b border-[#FF6B1A]/20 shadow-lg">
            <div className="flex items-center gap-2 sm:gap-4 px-4 sm:px-6 py-3 sm:py-4">
              <SidebarTrigger className="text-white hover:bg-[#FF6B1A] hover:text-white -ml-2" />
              <h1 className="text-white text-base sm:text-xl font-semibold truncate">C2C BidOps Dashboard</h1>
              <div className="ml-auto flex gap-2">
                <Button
                  size="sm"
                  onClick={() => setGlossaryOpen(true)}
                  className="bg-gradient-to-r from-[#FF6B1A] to-[#FF8B3A] text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  title="Government Contracting Acronyms"
                >
                  <BookOpen className="h-5 w-5" />
                  <span className="ml-2 hidden sm:inline">Acronyms</span>
                </Button>
                <Button
                  size="sm"
                  onClick={() => setMessageBoardOpen(true)}
                  className="bg-gradient-to-r from-[#0E2C58] to-[#1A3A6B] text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  title="Message Board"
                >
                  <MessageSquare className="h-5 w-5" />
                  <span className="ml-2 hidden sm:inline">Message Board</span>
                </Button>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 container mx-auto px-6 py-8">
            {children}
          </main>

          {/* Footer */}
          <footer className="bg-[#0A2240] border-t border-[#FF6B1A]/20 mt-16">
            <div className="container mx-auto px-6 py-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Company Info */}
                <div>
                  <h3 className="text-white font-bold text-lg mb-3">C2C BidOps</h3>
                  <p className="text-white/70 text-sm">
                    SDVOSB-Certified Government Contracting Excellence
                  </p>
                  <p className="text-white/60 text-xs mt-2">
                    Automation & Consulting for Federal Contracts
                  </p>
                </div>
                
                {/* Quick Links */}
                <div>
                  <h3 className="text-white font-bold text-lg mb-3">Quick Links</h3>
                  <ul className="space-y-2">
                    <li>
                      <button
                        onClick={() => navigate('/c2c/pricing')}
                        className="text-[#FF6B1A] hover:text-[#FF8B3A] text-sm transition-colors flex items-center gap-1"
                      >
                        <span>💎</span> Pricing & Service Packages
                      </button>
                    </li>
                    <li>
                      <button
                        onClick={() => navigate('/c2c/docs')}
                        className="text-white/70 hover:text-white text-sm transition-colors"
                      >
                        Documentation
                      </button>
                    </li>
                    <li>
                      <button
                        onClick={() => navigate('/c2c/resources')}
                        className="text-white/70 hover:text-white text-sm transition-colors"
                      >
                        Resources
                      </button>
                    </li>
                    <li>
                      <button
                        onClick={() => navigate('/c2c/status')}
                        className="text-white/70 hover:text-white text-sm transition-colors"
                      >
                        Project Status
                      </button>
                    </li>
                  </ul>
                </div>
                
                {/* Contact */}
                <div>
                  <h3 className="text-white font-bold text-lg mb-3">Ready to Win Contracts?</h3>
                  <p className="text-white/70 text-sm mb-4">
                    Explore our service packages and start dominating government contracting.
                  </p>
                  <Button
                    onClick={() => {
                      navigate('/c2c/pricing');
                      setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100);
                    }}
                    className="bg-[#FF6B1A] hover:bg-[#FF8B3A] text-white shadow-lg hover:shadow-xl transition-all"
                  >
                    View Tiers
                  </Button>
                </div>
              </div>
              
              {/* Copyright */}
              <div className="border-t border-white/10 mt-8 pt-6 text-center">
                <p className="text-white/60 text-sm">
                  © {new Date().getFullYear()} C2C BidOps. All rights reserved. | SDVOSB-Certified
                </p>
              </div>
            </div>
          </footer>
        </SidebarInset>
      </div>
      
      <AcronymGlossaryModal open={glossaryOpen} onOpenChange={setGlossaryOpen} />
      <MessageBoardModal open={messageBoardOpen} onOpenChange={setMessageBoardOpen} />
    </SidebarProvider>
  );
};
