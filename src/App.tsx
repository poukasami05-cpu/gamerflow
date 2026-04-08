import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/sonner';
import { AuthProvider, useAuth } from './components/auth/AuthGuard';
import { ThemeProvider, useTheme } from './components/theme/ThemeContext';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { Overview } from './components/dashboard/Overview';
import { ProductList as Usage } from './components/inventory/ProductList';
import { POS as Billing } from './components/orders/POS';
import { CustomerList as Tenants } from './components/customers/CustomerList';
import { GeminiChat as Support } from './components/dashboard/GeminiChat';
import { LandingPage } from './app/(public)/LandingPage';
import { PublicCatalog } from './app/(public)/PublicCatalog';
import { LoginPage } from './app/(auth)/LoginPage';
import { RegisterPage } from './app/(auth)/RegisterPage';
import { Settings as SettingsIcon, Sparkles, Shield, Globe, Loader2 } from 'lucide-react';

const queryClient = new QueryClient();

function Settings() {
  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h2 className="text-3xl font-black text-foreground mb-2">Settings</h2>
        <p className="text-muted-foreground">Configure your store, team, and AI integrations</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="p-6 bg-card border border-border rounded-2xl">
            <h3 className="text-lg font-bold text-foreground mb-6 flex items-center gap-2">
              <SettingsIcon className="w-5 h-5 text-primary" />
              Store Configuration
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-border">
                <div>
                  <p className="font-semibold text-foreground">Store Name</p>
                  <p className="text-sm text-muted-foreground">GamerFlow HQ</p>
                </div>
                <button className="text-primary text-sm font-bold hover:text-primary/80">Edit</button>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-border">
                <div>
                  <p className="font-semibold text-foreground">Currency</p>
                  <p className="text-sm text-muted-foreground">USD ($)</p>
                </div>
                <button className="text-primary text-sm font-bold hover:text-primary/80">Change</button>
              </div>
              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="font-semibold text-foreground">Timezone</p>
                  <p className="text-sm text-muted-foreground">UTC (Universal Time)</p>
                </div>
                <button className="text-primary text-sm font-bold hover:text-primary/80">Change</button>
              </div>
            </div>
          </div>

          <div className="p-6 bg-card border border-border rounded-2xl">
            <h3 className="text-lg font-bold text-foreground mb-6 flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              Security & Team
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-border">
                <div>
                  <p className="font-semibold text-foreground">Role Management</p>
                  <p className="text-sm text-muted-foreground">Configure staff permissions</p>
                </div>
                <button className="text-primary text-sm font-bold hover:text-primary/80">Manage</button>
              </div>
              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="font-semibold text-foreground">Audit Logs</p>
                  <p className="text-sm text-muted-foreground">View system activity</p>
                </div>
                <button className="text-primary text-sm font-bold hover:text-primary/80">View</button>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="p-6 bg-card border border-border rounded-2xl">
            <h3 className="text-lg font-bold text-foreground mb-6 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              AI & Intelligence
            </h3>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-foreground">Smart Inventory Alerts</p>
                  <p className="text-sm text-muted-foreground">AI-powered stock prediction</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-muted rounded-full peer peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-foreground">Search Grounding</p>
                  <p className="text-sm text-muted-foreground">Real-time market data in chat</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-muted rounded-full peer peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-foreground">Thinking Mode</p>
                  <p className="text-sm text-muted-foreground">High-level strategic analysis</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-muted rounded-full peer peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
          </div>

          <div className="p-6 bg-card border border-border rounded-2xl">
            <h3 className="text-lg font-bold text-foreground mb-6 flex items-center gap-2">
              <Globe className="w-5 h-5 text-primary" />
              Integrations
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-border">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                    <img src="https://www.gstatic.com/mobilesdk/250721_mobilesdk/mono_firebase_dark.svg" className="w-5 h-5" alt="Firebase" />
                  </div>
                  <p className="font-semibold text-foreground">Firebase</p>
                </div>
                <span className="text-emerald-500 text-xs font-bold uppercase">Connected</span>
              </div>
              <div className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <p className="font-semibold text-foreground">Gemini AI</p>
                </div>
                <span className="text-emerald-500 text-xs font-bold uppercase">Active</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}

function AppContent() {
  const [activeTab, setActiveTab] = useState('overview');
  const { theme } = useTheme();

  return (
    <>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/home" element={<PublicCatalog />} />
        
        {/* Auth Routes */}
        <Route path="/auth/login" element={<LoginPage />} />
        <Route path="/auth/register" element={<RegisterPage />} />

        {/* Dashboard Routes (Protected) */}
        <Route path="/dashboard/*" element={
          <ProtectedRoute>
            <DashboardLayout activeTab={activeTab} onTabChange={setActiveTab}>
              <Routes>
                <Route index element={<Overview />} />
                <Route path="tenants" element={<Tenants />} />
                <Route path="billing" element={<Billing />} />
                <Route path="usage" element={<Usage />} />
                <Route path="support" element={<Support />} />
                <Route path="settings" element={<Settings />} />
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
              </Routes>
            </DashboardLayout>
          </ProtectedRoute>
        } />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Toaster position="top-right" theme={theme as any} closeButton richColors />
    </>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <Router>
            <AppContent />
          </Router>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
