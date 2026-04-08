import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  Settings, 
  MessageSquare,
  LogOut,
  Bell,
  Search,
  Menu,
  ChevronRight,
  Gamepad2,
  Sun,
  Moon
} from 'lucide-react';
import { auth } from '@/lib/firebase';
import { useAuth } from '../auth/AuthGuard';
import { useTheme } from '../theme/ThemeContext';
import { PageTransition } from './PageTransition';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

interface SidebarItemProps {
  icon: any;
  label: string;
  id: string;
  active: boolean;
  onClick: () => void;
  path: string;
  key?: string;
}

function SidebarItem({ icon: Icon, label, active, onClick, path }: SidebarItemProps) {
  return (
    <Link 
      to={path}
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 group relative overflow-hidden",
        active 
          ? "bg-saas-indigo text-white shadow-lg shadow-saas-indigo/20" 
          : "text-slate-400 hover:bg-white/5 hover:text-white"
      )}
    >
      {active && (
        <motion.div 
          layoutId="sidebar-active"
          className="absolute inset-0 bg-saas-indigo -z-10"
          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
        />
      )}
      <Icon className={cn(
        "w-5 h-5 transition-transform duration-300",
        active ? "scale-110" : "group-hover:scale-110"
      )} />
      <span className="font-bold text-sm tracking-tight">{label}</span>
      {active && <ChevronRight className="w-4 h-4 ml-auto opacity-50" />}
    </Link>
  );
}

interface DashboardLayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function DashboardLayout({ children, activeTab, onTabChange }: DashboardLayoutProps) {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard, path: '/dashboard' },
    { id: 'tenants', label: 'Tenants', icon: Users, path: '/dashboard/tenants' },
    { id: 'billing', label: 'Billing', icon: ShoppingCart, path: '/dashboard/billing' },
    { id: 'usage', label: 'Usage', icon: Package, path: '/dashboard/usage' },
    { id: 'support', label: 'Support', icon: MessageSquare, path: '/dashboard/support' },
    { id: 'settings', label: 'Settings', icon: Settings, path: '/dashboard/settings' },
  ];

  const handleLogout = async () => {
    await auth.signOut();
    navigate('/');
  };

  const currentTab = menuItems.find(item => 
    item.path === location.pathname || (item.id === 'overview' && location.pathname === '/dashboard')
  )?.id || 'overview';

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-card border-r border-border">
      <div className="p-8">
        <Link to="/" className="flex items-center gap-3 mb-12 group">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
            <Gamepad2 className="w-6 h-6 text-primary-foreground" />
          </div>
          <span className="text-xl font-black tracking-tighter uppercase text-foreground">GamerFlow</span>
        </Link>

        <nav className="space-y-2">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <SidebarItem
                icon={item.icon}
                label={item.label}
                id={item.id}
                active={currentTab === item.id}
                path={item.path}
                onClick={() => {
                  onTabChange(item.id);
                  setIsMobileMenuOpen(false);
                }}
              />
            </motion.div>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-6 border-t border-border bg-muted/30">
        <div className="flex items-center gap-3 mb-6 p-2 rounded-2xl hover:bg-muted transition-colors cursor-pointer group">
          <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center overflow-hidden group-hover:border-primary/50 transition-colors">
            <img 
              src={user?.photoURL || `https://ui-avatars.com/api/?name=${user?.displayName || 'User'}&background=6366f1&color=fff`} 
              alt="Avatar" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-black text-foreground truncate uppercase tracking-tight">{user?.displayName || 'Store Manager'}</p>
            <p className="text-[10px] text-muted-foreground truncate font-bold uppercase tracking-widest">{user?.email}</p>
          </div>
        </div>
        <Button 
          variant="ghost" 
          onClick={handleLogout}
          className="w-full justify-start gap-3 text-muted-foreground hover:text-destructive hover:bg-destructive/5 rounded-2xl font-black uppercase tracking-widest text-[10px] h-12"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background flex text-foreground">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-72 fixed inset-y-0 z-50">
        <SidebarContent />
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-72 flex flex-col">
        {/* Header */}
        <header className="h-20 border-b border-border bg-card/50 backdrop-blur-xl sticky top-0 z-40 px-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger
                render={
                  <Button variant="ghost" size="icon" className="lg:hidden text-muted-foreground">
                    <Menu className="w-6 h-6" />
                  </Button>
                }
              />
              <SheetContent side="left" className="p-0 w-72 bg-card border-border">
                <SidebarContent />
              </SheetContent>
            </Sheet>
            
            <div className="hidden md:flex items-center gap-3 px-4 py-2 bg-muted/50 border border-border rounded-xl w-96">
              <Search className="w-4 h-4 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search anything..." 
                className="bg-transparent border-none text-sm text-foreground focus:ring-0 w-full placeholder:text-muted-foreground/50"
              />
              <span className="text-[10px] font-bold text-muted-foreground border border-border px-1.5 py-0.5 rounded">⌘K</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="icon" 
              className="text-muted-foreground hover:text-foreground rounded-xl transition-all duration-300"
              onClick={toggleTheme}
            >
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </Button>
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-background"></span>
            </Button>
            <div className="h-8 w-[1px] bg-border mx-2"></div>
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-foreground uppercase tracking-wider truncate max-w-[120px]">
                  {user?.email?.split('@')[0] || 'User'}
                </p>
                <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest">Online</p>
              </div>
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-muted-foreground hover:text-foreground hover:bg-muted rounded-xl transition-all duration-300"
                onClick={handleLogout}
              >
                <LogOut className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 lg:p-10">
          <div className="max-w-7xl mx-auto">
            <PageTransition key={location.pathname}>
              {children}
            </PageTransition>
          </div>
        </main>
      </div>
    </div>
  );
}
