import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Gamepad2, 
  TrendingUp, 
  Users, 
  Zap, 
  ShieldCheck, 
  ArrowRight,
  Monitor,
  Database,
  LayoutDashboard,
  Globe,
  Activity,
  ChevronRight,
  Play,
  BarChart3,
  DollarSign,
  Check,
  Server,
  CreditCard,
  Layers,
  ShoppingCart,
  Star,
  Flame,
  Clock,
  Search,
  Filter,
  Download,
  MessageCircle,
  Sun,
  Moon
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/components/theme/ThemeContext';
import { cn } from '@/lib/utils';

export function LandingPage() {
  const { scrollY } = useScroll();
  const { theme, toggleTheme } = useTheme();
  
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const unsubscribe = scrollY.on('change', (latest) => {
      setIsScrolled(latest > 50);
    });
    return () => unsubscribe();
  }, [scrollY]);
  
  const [activeMode, setActiveMode] = useState<'saas' | 'gaming'>('saas');

  // Stats for ticker
  const stats = [
    { label: 'Active Users', value: '1.2M+', icon: Users },
    { label: 'Games Available', value: '45k+', icon: Gamepad2 },
    { label: 'System Uptime', value: '99.99%', icon: Activity },
    { label: 'Global Nodes', value: '120+', icon: Globe },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 overflow-x-hidden">
      {/* Animated Background Particles */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.05),transparent_50%)]" />
        <div className="absolute top-0 left-0 w-full h-full opacity-20">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        {/* Floating Orbs */}
        <motion.div 
          animate={{ 
            x: [0, 100, 0], 
            y: [0, 50, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 -left-20 w-96 h-96 bg-saas-indigo/10 blur-[120px] rounded-full" 
        />
        <motion.div 
          animate={{ 
            x: [0, -100, 0], 
            y: [0, -50, 0],
            scale: [1, 1.3, 1]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-game-magenta/10 blur-[150px] rounded-full" 
        />
      </div>

      {/* Navigation */}
      <motion.nav 
        className={cn(
          "fixed top-0 w-full z-50 border-b backdrop-blur-xl transition-all duration-500",
          isScrolled ? "bg-background/80 border-border" : "bg-transparent border-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className={cn(
              "w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500 shadow-lg",
              activeMode === 'saas' ? "bg-saas-indigo shadow-saas-indigo/20" : "bg-game-magenta shadow-game-magenta/20"
            )}>
              <Gamepad2 className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tighter uppercase text-foreground">GamerFlow</span>
          </div>
          
          <div className="hidden lg:flex items-center gap-10 text-[13px] font-bold uppercase tracking-widest text-muted-foreground">
            <a href="#saas" onMouseEnter={() => setActiveMode('saas')} className="hover:text-foreground transition-colors">Platform</a>
            <a href="#store" onMouseEnter={() => setActiveMode('gaming')} className="hover:text-foreground transition-colors">Store</a>
            <a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a>
            <a href="https://discord.gg/ru29hW38" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
              <MessageCircle className="w-5 h-5" />
            </a>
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
            <Link to="/auth/login">
              <Button variant="ghost" className="text-muted-foreground hover:text-foreground font-bold uppercase tracking-widest text-[11px]">Login</Button>
            </Link>
            <Link to="/auth/register">
              <Button className={cn(
                "transition-all duration-500 text-white rounded-full px-8 font-bold uppercase tracking-widest text-[11px] h-11",
                activeMode === 'saas' ? "bg-saas-indigo hover:bg-saas-indigo/80" : "bg-game-magenta hover:bg-game-magenta/80"
              )}>
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            <div className="flex justify-center">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 border border-border text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-4">
                <span className="w-2 h-2 rounded-full bg-saas-indigo animate-pulse" />
                Next-Gen Infrastructure for Gaming
              </span>
            </div>

            <h1 className="text-6xl md:text-[120px] font-black leading-[0.9] tracking-tighter uppercase">
              <span className="block text-foreground">Scale Your</span>
              <span className={cn(
                "block transition-colors duration-700",
                activeMode === 'saas' ? "text-saas-indigo text-glow-indigo" : "text-game-magenta text-glow-magenta"
              )}>
                {activeMode === 'saas' ? 'Ecosystem.' : 'Experience.'}
              </span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-medium">
              The unified engine for high-performance gaming commerce. 
              Manage global tenants with <span className="text-foreground">B2B precision</span> or 
              launch immersive <span className="text-foreground">B2C storefronts</span> in minutes.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
              <Link to="/auth/register" onMouseEnter={() => setActiveMode('saas')}>
                <Button size="lg" className="h-16 px-10 bg-primary text-primary-foreground hover:bg-primary/90 rounded-2xl text-sm font-black uppercase tracking-widest group relative overflow-hidden">
                  <span className="relative z-10 flex items-center gap-2">
                    Start Free Trial
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Button>
              </Link>
              <Link to="/home" onMouseEnter={() => setActiveMode('gaming')}>
                <Button size="lg" variant="outline" className="h-16 px-10 bg-muted/30 border border-border text-foreground hover:bg-muted/50 rounded-2xl text-sm font-black uppercase tracking-widest group">
                  <Play className="w-4 h-4 mr-2 fill-current" />
                  Browse Store
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Live Stats Ticker */}
        <div className="absolute bottom-0 w-full border-t border-border bg-card/50 backdrop-blur-xl py-8 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex flex-col items-center md:items-start gap-1"
                >
                  <div className="flex items-center gap-2 text-muted-foreground mb-1">
                    <stat.icon className="w-4 h-4" />
                    <span className="text-[10px] font-black uppercase tracking-widest">{stat.label}</span>
                  </div>
                  <span className="text-2xl font-black text-foreground">{stat.value}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof / Brands */}
      <section className="py-24 border-b border-border">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground mb-12">
            Powering the world's most ambitious publishers
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
            {['Activision', 'Ubisoft', 'Epic Games', 'Nintendo', 'Sega'].map((brand) => (
              <span key={brand} className="text-2xl font-black tracking-tighter uppercase text-foreground hover:text-saas-indigo transition-colors cursor-default">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <FeatureCard 
              icon={Zap} 
              title="Ultra-Low Latency" 
              desc="Global edge network ensures sub-50ms response times for all commerce operations."
              color="indigo"
            />
            <FeatureCard 
              icon={ShieldCheck} 
              title="Enterprise Security" 
              desc="Bank-grade encryption and multi-tenant isolation built into the core architecture."
              color="magenta"
            />
            <FeatureCard 
              icon={TrendingUp} 
              title="Predictive Analytics" 
              desc="AI-driven insights that forecast market trends and optimize your inventory automatically."
              color="amber"
            />
          </div>
        </div>
      </section>

      {/* SaaS Dashboard Preview Section */}
      <section id="saas" className="py-32 bg-muted/10 border-y border-border relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-saas-indigo/5 blur-[120px] rounded-full -z-10" />
        
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6">
              Command Your <span className="text-saas-indigo">Empire.</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              A unified control plane for multi-tenant gaming ecosystems. 
              Manage thousands of stores, millions of transactions, and petabytes of data 
              from a single, high-performance interface.
            </p>
          </div>

          <DashboardShowcase />
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6">
              Built for <span className="text-game-magenta">Growth.</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Choose the plan that fits your current scale. 
              Upgrade as you conquer new markets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <PricingCard 
              tier="Free"
              price="0"
              desc="Perfect for hobbyists and indie developers."
              features={['1 Tenant', '100 Monthly Users', 'Basic Analytics', 'Community Support']}
            />
            <PricingCard 
              tier="Starter"
              price="49"
              desc="Ideal for growing gaming stores."
              features={['5 Tenants', '5k Monthly Users', 'Advanced Analytics', 'Email Support', 'Custom Domains']}
              highlighted
            />
            <PricingCard 
              tier="Pro"
              price="199"
              desc="For established gaming networks."
              features={['Unlimited Tenants', '50k Monthly Users', 'Real-time Insights', 'Priority Support', 'API Access']}
            />
            <PricingCard 
              tier="Enterprise"
              price="Custom"
              desc="Bespoke solutions for global publishers."
              features={['Custom User Limits', 'Dedicated Infrastructure', 'SLA Guarantees', '24/7 Phone Support', 'On-premise Options']}
            />
          </div>
        </div>
      </section>

      {/* Gaming Storefront Preview Section */}
      <section id="store" className="py-32 bg-background relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-game-magenta/5 blur-[150px] rounded-full -z-10" />
        
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Sidebar - Steam Style */}
            <aside className="w-full lg:w-64 space-y-8">
              <div className="space-y-4">
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Browse Categories</h3>
                <div className="space-y-1">
                  {['Action', 'RPG', 'Strategy', 'Indie', 'Simulation'].map((cat) => (
                    <button key={cat} className="w-full text-left px-4 py-2 rounded-xl text-sm font-bold text-muted-foreground hover:text-foreground hover:bg-muted transition-all flex items-center justify-between group">
                      {cat}
                      <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Top Sellers</h3>
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center gap-3 group cursor-pointer">
                      <div className="w-12 h-12 rounded-lg bg-muted overflow-hidden shrink-0">
                        <img src={`https://picsum.photos/seed/game${i}/100/100`} alt="Game" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold truncate group-hover:text-game-magenta transition-colors text-foreground">Cyber Protocol {i}</h4>
                        <span className="text-[10px] font-black text-game-magenta">$59.99</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </aside>

            {/* Main Store Content */}
            <div className="flex-1 space-y-12">
              {/* Featured Game Card */}
              <motion.div 
                whileHover={{ scale: 1.01 }}
                className="relative aspect-[21/9] rounded-[2.5rem] overflow-hidden border border-border group shadow-2xl"
              >
                <img 
                  src="https://picsum.photos/seed/featured-game/1600/900" 
                  alt="Featured Game" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent" />
                <div className="absolute inset-0 p-12 flex flex-col justify-center max-w-xl">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-game-magenta/20 border border-game-magenta/30 text-[10px] font-black uppercase tracking-widest text-game-magenta mb-6">
                    <Flame className="w-3 h-3" />
                    Featured Today
                  </span>
                  <h3 className="text-5xl font-black uppercase tracking-tighter mb-4 leading-none text-foreground">Neon <br />Vengeance</h3>
                  <p className="text-muted-foreground font-medium mb-8 line-clamp-2">
                    Experience the next evolution of tactical combat in a sprawling cyberpunk metropolis. 
                    Pre-order now for exclusive digital rewards.
                  </p>
                  <div className="flex items-center gap-4">
                    <Button asChild className="bg-game-magenta hover:bg-game-magenta/80 text-white rounded-2xl px-8 font-black uppercase tracking-widest text-xs h-12">
                      <Link to="/home">Buy Now - $69.99</Link>
                    </Button>
                    <Button variant="ghost" className="text-foreground hover:bg-muted rounded-2xl px-6 font-black uppercase tracking-widest text-xs h-12">
                      + Wishlist
                    </Button>
                  </div>
                </div>
              </motion.div>

              {/* New Releases Row */}
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-black uppercase tracking-tighter text-foreground">New Releases</h3>
                  <Link to="/home" className="text-xs font-black uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors">View All</Link>
                </div>
                <div className="flex gap-6 overflow-x-auto pb-6 custom-scrollbar">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <motion.div 
                      key={i}
                      whileHover={{ y: -8 }}
                      className="min-w-[280px] group cursor-pointer"
                    >
                      <div className="aspect-[3/4] rounded-3xl overflow-hidden mb-4 border border-border relative">
                        <img 
                          src={`https://picsum.photos/seed/new${i}/600/800`} 
                          alt="Game" 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-4 right-4 bg-background/50 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black text-game-cyan">
                          -20%
                        </div>
                      </div>
                      <h4 className="font-bold mb-1 group-hover:text-game-magenta transition-colors text-foreground">Void Runner {i}</h4>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-black text-game-magenta">$24.99</span>
                        <span className="text-[10px] text-muted-foreground line-through">$29.99</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-border relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-1 md:col-span-2 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-saas-indigo rounded-xl flex items-center justify-center">
                  <Gamepad2 className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-black tracking-tighter uppercase text-foreground">GamerFlow</span>
              </div>
              <p className="text-muted-foreground max-w-sm leading-relaxed">
                The unified engine for high-performance gaming commerce. 
                Built for publishers, designed for players.
              </p>
              <div className="flex items-center gap-6 text-muted-foreground">
                <a href="#" className="hover:text-foreground transition-colors"><Globe className="w-5 h-5" /></a>
                <a href="https://github.com/poukasami05-cpu" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors"><Monitor className="w-5 h-5" /></a>
                <a href="https://discord.gg/ru29hW38" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
                  <MessageCircle className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-6">Platform</h4>
              <ul className="space-y-4 text-sm font-bold text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Infrastructure</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Billing Engine</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Analytics</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">API Docs</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-6">Company</h4>
              <ul className="space-y-4 text-sm font-bold text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
            <span>© 2026 GamerFlow AI. All rights reserved.</span>
            <div className="flex items-center gap-8">
              <span>Status: All Systems Operational</span>
              <span>v2.4.0-stable</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function DashboardShowcase() {
  const [activeTab, setActiveTab] = useState(0);
  
  const features = [
    {
      title: "Tenant Management",
      icon: Users,
      desc: "Isolate and manage thousands of independent gaming stores with granular permission controls.",
      image: "https://picsum.photos/seed/tenants/1200/800"
    },
    {
      title: "Billing Engine",
      icon: CreditCard,
      desc: "Automated subscription handling, multi-currency support, and complex revenue sharing models.",
      image: "https://picsum.photos/seed/billing/1200/800"
    },
    {
      title: "Deep Analytics",
      icon: BarChart3,
      desc: "Real-time data processing with predictive modeling to identify churn and growth opportunities.",
      image: "https://picsum.photos/seed/analytics/1200/800"
    },
    {
      title: "API Health",
      icon: Server,
      desc: "Monitor global endpoint performance, latency spikes, and system integrity in real-time.",
      image: "https://picsum.photos/seed/api/1200/800"
    }
  ];

  return (
    <div className="space-y-12">
      <div className="flex flex-wrap justify-center gap-4">
        {features.map((f, i) => (
          <button
            key={i}
            onClick={() => setActiveTab(i)}
            className={cn(
              "px-6 py-3 rounded-2xl border transition-all duration-300 flex items-center gap-3 text-xs font-black uppercase tracking-widest",
              activeTab === i 
                ? "bg-saas-indigo border-saas-indigo text-white shadow-lg shadow-saas-indigo/20" 
                : "bg-white/5 border-white/10 text-slate-400 hover:bg-white/10"
            )}
          >
            <f.icon className="w-4 h-4" />
            {f.title}
          </button>
        ))}
      </div>

      <div className="relative group">
        <div className="absolute inset-0 bg-saas-indigo/20 blur-[100px] rounded-full -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        <motion.div 
          key={activeTab}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-card border border-border rounded-[2.5rem] p-4 shadow-2xl overflow-hidden"
        >
          <div className="bg-background rounded-[2rem] overflow-hidden border border-border aspect-video relative">
            <img 
              src={features[activeTab].image} 
              alt={features[activeTab].title}
              className="w-full h-full object-cover opacity-60"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            <div className="absolute bottom-12 left-12 max-w-md">
              <h4 className="text-3xl font-black uppercase tracking-tighter mb-4 text-foreground">{features[activeTab].title}</h4>
              <p className="text-muted-foreground font-medium leading-relaxed">
                {features[activeTab].desc}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function PricingCard({ tier, price, desc, features, highlighted = false }: any) {
  return (
    <div className={cn(
      "p-8 rounded-[2.5rem] border transition-all duration-500 flex flex-col",
      highlighted 
        ? "bg-saas-indigo border-saas-indigo shadow-2xl shadow-saas-indigo/20 scale-105 z-10" 
        : "bg-card border-border hover:border-primary/50"
    )}>
      <div className="mb-8">
        <h4 className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground mb-4">{tier}</h4>
        <div className="flex items-baseline gap-1">
          <span className="text-5xl font-black tracking-tighter text-foreground">
            {price === 'Custom' ? '' : '$'}{price}
          </span>
          {price !== 'Custom' && <span className="text-muted-foreground font-bold">/mo</span>}
        </div>
      </div>
      
      <p className="text-sm text-muted-foreground mb-8 font-medium leading-relaxed">
        {desc}
      </p>

      <div className="space-y-4 mb-10 flex-1">
        {features.map((f: string, i: number) => (
          <div key={i} className="flex items-center gap-3">
            <div className={cn(
              "w-5 h-5 rounded-full flex items-center justify-center shrink-0",
              highlighted ? "bg-white/20" : "bg-saas-indigo/10"
            )}>
              <Check className={cn("w-3 h-3", highlighted ? "text-white" : "text-saas-indigo")} />
            </div>
            <span className="text-xs font-bold text-muted-foreground">{f}</span>
          </div>
        ))}
      </div>

      <Button asChild className={cn(
        "w-full h-14 rounded-2xl font-black uppercase tracking-widest text-xs",
        highlighted 
          ? "bg-white text-saas-indigo hover:bg-saas-white" 
          : "bg-muted/30 border border-border text-foreground hover:bg-muted/50"
      )}>
        <Link to="/auth/register">
          {price === 'Custom' ? 'Contact Sales' : 'Get Started'}
        </Link>
      </Button>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, desc, color }: any) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="p-8 rounded-3xl bg-card border border-border hover:border-primary/50 transition-all group"
    >
      <div className={cn(
        "w-14 h-14 rounded-2xl flex items-center justify-center mb-8 transition-all duration-500",
        color === 'indigo' ? "bg-saas-indigo/10 text-saas-indigo group-hover:bg-saas-indigo group-hover:text-white" :
        color === 'magenta' ? "bg-game-magenta/10 text-game-magenta group-hover:bg-game-magenta group-hover:text-white" :
        "bg-game-amber/10 text-game-amber group-hover:bg-game-amber group-hover:text-white"
      )}>
        <Icon className="w-8 h-8" />
      </div>
      <h3 className="text-2xl font-bold mb-4 text-foreground">{title}</h3>
      <p className="text-muted-foreground leading-relaxed text-sm">
        {desc}
      </p>
      <div className="mt-8 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground group-hover:text-foreground transition-colors">
        Learn More
        <ChevronRight className="w-3 h-3" />
      </div>
    </motion.div>
  );
}
