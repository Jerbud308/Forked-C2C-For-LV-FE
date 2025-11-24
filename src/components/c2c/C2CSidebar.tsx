import { useNavigate, useLocation } from 'react-router-dom';
import { FileText, Users, LogOut, Gauge, BarChart3, Briefcase, Calendar, Activity, FileCheck, Repeat } from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  useSidebar,
} from '@/components/ui/sidebar';
import { logout } from '@/lib/c2c/auth';
import c2cLogo from '@/assets/c2c-logo.png';
import certificationBadges from '@/assets/c2c-certifications.png';
import { Button } from '@/components/ui/button';

  const navigationItems = [
    { label: 'Home (Updates)', icon: Activity, path: '/c2c/status' },
    { label: 'New Bids (Beta)', icon: FileText, path: '/c2c/bid' },
    { label: 'Capability Statement', icon: FileCheck, path: '/c2c/capabilitystatement' },
    { label: 'Project Meetings', icon: Calendar, path: '/c2c/meetings' },
    { label: 'Documents', icon: FileText, path: '/c2c/docs' },
    { label: 'NAICS Codes', icon: BarChart3, path: '/c2c/insights' },
    { label: 'Consultants & SBA', icon: Users, path: '/c2c/resources' },
    { label: 'Proposal', icon: Briefcase, path: '/c2c/projects' },
    { label: 'Dashboard MVP', icon: Gauge, path: '/c2c/dash' },
    { label: 'Vendors MVP', icon: Users, path: '/c2c/vendors' },
    // { label: 'Retainer', icon: Repeat, path: '/c2c/retainer' }, // Hidden - Access directly via URL: /c2c/retainer
  ];

export function C2CSidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { state, isMobile, setOpen } = useSidebar();
  const isCollapsed = state === 'collapsed';

  const handleNavigate = (path: string) => {
    navigate(path);
    if (isMobile) {
      setOpen(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/c2c');
    if (isMobile) {
      setOpen(false);
    }
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <Sidebar
      className="border-r border-[#FF6B1A]/20 bg-[#0A2240]"
      collapsible="icon"
    >
      <SidebarContent className="bg-[#0A2240]">
        {/* Logo Section */}
        <div className="p-4 flex items-center justify-center border-b border-[#FF6B1A]/20 bg-[#0A2240]">
          <img 
            src={c2cLogo} 
            alt="C2C Logo" 
            className={isCollapsed ? "h-8" : "h-12"}
          />
        </div>

        <SidebarGroup className="bg-[#0A2240]">
          <SidebarGroupLabel className="text-white/70 text-xs uppercase tracking-wider px-4 py-2">
            {!isCollapsed && 'Navigation'}
          </SidebarGroupLabel>
          <SidebarGroupContent className="bg-[#0A2240]">
            <SidebarMenu className="bg-[#0A2240]">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);
                
                return (
                  <SidebarMenuItem key={item.path}>
                    <SidebarMenuButton
                      onClick={() => handleNavigate(item.path)}
                      isActive={active}
                      className={`
                        group relative flex items-center gap-3 w-full px-3 py-2.5 rounded-lg
                        text-white/90 hover:text-white transition-all duration-200
                        ${active 
                          ? '!bg-[#FF6B1A] !text-white font-semibold shadow-lg shadow-[#FF6B1A]/30' 
                          : 'hover:bg-white/10 hover:shadow-md'
                        }
                      `}
                      tooltip={isCollapsed ? item.label : undefined}
                    >
                      <Icon className="h-5 w-5" />
                      {!isCollapsed && <span>{item.label}</span>}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Certification Badges Section */}
        {!isCollapsed && (
          <div className="px-4 py-6 border-t border-[#FF6B1A]/20">
            <div className="flex items-center justify-center">
              <img 
                src={certificationBadges} 
                alt="VOSB and SDVOSB Certified" 
                className="w-full max-w-[200px] object-contain"
              />
            </div>
            <p className="text-white/60 text-xs text-center mt-3">
              Veteran-Owned & Service-Disabled Veteran-Owned Small Business
            </p>
          </div>
        )}
      </SidebarContent>

      <SidebarFooter className="border-t border-[#FF6B1A]/20 p-4 bg-[#0A2240]">
        <Button
          variant="ghost"
          onClick={handleLogout}
          className="w-full text-white/90 hover:text-white hover:bg-red-600/90 justify-start px-3 py-2.5 rounded-lg transition-all duration-200 hover:shadow-md"
        >
          <LogOut className="h-5 w-5" />
          {!isCollapsed && <span className="ml-2">Logout</span>}
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
