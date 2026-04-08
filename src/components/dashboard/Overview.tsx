import React from 'react';
import { 
  Users, 
  DollarSign, 
  TrendingDown, 
  Activity, 
  CheckCircle2, 
  Calendar, 
  Download,
  ArrowUpRight,
  ArrowDownRight,
  MoreVertical,
  AlertCircle,
  Clock,
  MessageSquare,
  Zap,
  Database,
  Globe
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const planData = [
  { name: 'Enterprise', count: 45, percentage: 15, color: '#6366f1' },
  { name: 'Pro', count: 120, percentage: 40, color: '#8b5cf6' },
  { name: 'Starter', count: 90, percentage: 30, color: '#a855f7' },
  { name: 'Free', count: 45, percentage: 15, color: '#d946ef' },
];

const recentActivity = [
  { id: 1, type: 'upgrade', message: 'Acme Corp upgraded to Enterprise', time: '2 mins ago', status: 'success' },
  { id: 2, type: 'failure', message: 'Payment failed for Globex Inc', time: '15 mins ago', status: 'error' },
  { id: 3, type: 'onboarding', message: 'New tenant: Stark Industries', time: '1 hour ago', status: 'info' },
  { id: 4, type: 'alert', message: 'Wayne Ent approaching seat limit', time: '3 hours ago', status: 'warning' },
];

const topTenants = [
  { name: 'Acme Corp', plan: 'Enterprise', mrr: '$12,500', health: 'Healthy' },
  { name: 'Globex Inc', plan: 'Enterprise', mrr: '$8,200', health: 'At Risk' },
  { name: 'Stark Industries', plan: 'Pro', mrr: '$4,500', health: 'Healthy' },
  { name: 'Wayne Ent', plan: 'Pro', mrr: '$3,800', health: 'Healthy' },
];

export function Overview() {
  return (
    <div className="space-y-8">
      {/* Overview Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 p-6 bg-card border border-border rounded-[2rem] relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent pointer-events-none" />
        <div className="flex flex-wrap items-center gap-4 relative z-10">
          <div className="flex items-center gap-2 px-4 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full shadow-lg shadow-emerald-500/5">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.2em]">All systems operational</span>
          </div>
          <div className="h-6 w-[1px] bg-border hidden md:block"></div>
          <div className="flex items-center gap-2 text-muted-foreground text-xs font-bold uppercase tracking-widest">
            <Calendar className="w-4 h-4 text-primary" />
            <span>Oct 1 - Oct 31, 2026</span>
          </div>
        </div>
        <div className="flex items-center gap-3 relative z-10">
          <Button variant="outline" size="sm" className="bg-muted/50 border-border text-foreground hover:bg-muted h-11 rounded-xl font-black uppercase tracking-widest text-[10px] px-6">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground h-11 rounded-xl font-black uppercase tracking-widest text-[10px] px-6 shadow-lg shadow-primary/20">
            Refresh
          </Button>
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard 
          title="Active Tenants" 
          value="1,284" 
          delta="+12.5%" 
          isPositive={true} 
          icon={Users} 
          color="indigo" 
        />
        <MetricCard 
          title="Monthly Revenue" 
          value="$142,500" 
          delta="+8.2%" 
          isPositive={true} 
          icon={DollarSign} 
          color="emerald" 
        />
        <MetricCard 
          title="Churn Rate" 
          value="2.4%" 
          delta="-0.5%" 
          isPositive={true} 
          icon={TrendingDown} 
          color="rose" 
        />
        <MetricCard 
          title="API Uptime" 
          value="99.98%" 
          delta="+0.02%" 
          isPositive={true} 
          icon={Activity} 
          color="amber" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Tenants by Plan */}
        <div className="lg:col-span-2 bg-card border border-border rounded-[2.5rem] p-10 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[100px] rounded-full -z-10 group-hover:bg-primary/10 transition-colors duration-700" />
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="text-2xl font-black uppercase tracking-tighter text-foreground mb-1">Tenants by Plan</h3>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Distribution across tiers</p>
            </div>
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground rounded-xl">
              <MoreVertical className="w-5 h-5" />
            </Button>
          </div>
          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={planData} layout="vertical" margin={{ left: 20, right: 40 }}>
                <XAxis type="number" hide />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  stroke="currentColor" 
                  fontSize={10} 
                  fontWeight={900}
                  tickLine={false} 
                  axisLine={false} 
                  className="uppercase tracking-widest text-muted-foreground"
                />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.03)', radius: 8 }}
                  contentStyle={{ backgroundColor: 'var(--color-card)', border: '1px solid var(--color-border)', borderRadius: '1.5rem', padding: '1rem' }}
                  itemStyle={{ color: 'var(--color-foreground)', fontSize: '12px', fontWeight: 'bold' }}
                />
                <Bar dataKey="count" radius={[0, 12, 12, 0]} barSize={40}>
                  {planData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.8} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
            {planData.map((plan) => (
              <div key={plan.name} className="p-5 bg-muted/30 rounded-2xl border border-border hover:border-primary/30 transition-all group/item">
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-2 group-hover/item:text-foreground transition-colors">{plan.name}</p>
                <div className="flex items-end justify-between">
                  <span className="text-2xl font-black text-foreground tracking-tighter">{plan.count}</span>
                  <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">{plan.percentage}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-card border border-border rounded-[2.5rem] p-8 shadow-2xl">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-black uppercase tracking-tighter text-foreground">Activity Log</h3>
            <Button variant="ghost" size="sm" className="text-primary text-[10px] font-black uppercase tracking-widest hover:bg-primary/10 rounded-xl">View All</Button>
          </div>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex gap-4 p-4 bg-muted/30 rounded-2xl border border-border hover:border-primary/30 transition-all group">
                <div className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-lg transition-transform group-hover:scale-110",
                  activity.status === 'success' ? "bg-emerald-500/10 text-emerald-500" :
                  activity.status === 'error' ? "bg-rose-500/10 text-rose-500" :
                  activity.status === 'warning' ? "bg-amber-500/10 text-amber-500" :
                  "bg-primary/10 text-primary"
                )}>
                  {activity.type === 'upgrade' ? <Zap className="w-5 h-5" /> :
                   activity.type === 'failure' ? <AlertCircle className="w-5 h-5" /> :
                   activity.type === 'onboarding' ? <Users className="w-5 h-5" /> :
                   <Clock className="w-5 h-5" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-foreground leading-tight mb-1 group-hover:text-primary transition-colors">{activity.message}</p>
                  <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Top Tenants Table */}
        <div className="lg:col-span-2 bg-card border border-border rounded-3xl overflow-hidden shadow-2xl">
          <div className="p-6 border-b border-border flex items-center justify-between">
            <h3 className="text-lg font-bold text-foreground">Top Tenants</h3>
            <Button variant="outline" size="sm" className="bg-muted/50 border-border text-foreground h-8 text-xs">Full Report</Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-muted/30 text-[10px] font-black text-muted-foreground uppercase tracking-widest">
                  <th className="px-6 py-4">Tenant Name</th>
                  <th className="px-6 py-4">Plan</th>
                  <th className="px-6 py-4">MRR</th>
                  <th className="px-6 py-4">Health</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {topTenants.map((tenant) => (
                  <tr key={tenant.name} className="hover:bg-muted/30 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                          {tenant.name[0]}
                        </div>
                        <span className="text-sm font-bold text-foreground">{tenant.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-muted text-muted-foreground rounded text-[10px] font-bold uppercase tracking-wider">
                        {tenant.plan}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-black text-foreground">{tenant.mrr}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className={cn(
                          "w-1.5 h-1.5 rounded-full",
                          tenant.health === 'Healthy' ? "bg-emerald-500" : "bg-rose-500"
                        )}></div>
                        <span className={cn(
                          "text-xs font-bold",
                          tenant.health === 'Healthy' ? "text-emerald-500" : "text-rose-500"
                        )}>{tenant.health}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Support Tickets & Resource Usage */}
        <div className="space-y-8">
          {/* Support Tickets */}
          <div className="bg-card border border-border rounded-3xl p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-foreground">Support Tickets</h3>
              <Button variant="ghost" size="icon" className="text-muted-foreground">
                <MessageSquare className="w-5 h-5" />
              </Button>
            </div>
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center">
                <p className="text-2xl font-black text-foreground">12</p>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Open</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-black text-primary">8</p>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Active</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-black text-emerald-500">45</p>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Resolved</p>
              </div>
            </div>
            <div className="p-4 bg-muted/30 rounded-2xl border border-border mb-4">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold text-muted-foreground">Avg. Response Time</span>
                <span className="text-xs font-black text-foreground">1.2h</span>
              </div>
              <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                <div className="w-[70%] h-full bg-primary rounded-full"></div>
              </div>
            </div>
            <Button className="w-full bg-muted/50 border border-border hover:bg-muted text-foreground font-bold rounded-xl">
              Go to Ticket Queue
            </Button>
          </div>

          {/* Resource Usage */}
          <div className="bg-card border border-border rounded-3xl p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-foreground mb-6">Resource Usage</h3>
            <div className="space-y-6">
              <UsageMeter label="API Calls" current="850k" limit="1M" percentage={85} icon={Zap} color="indigo" />
              <UsageMeter label="Storage" current="420GB" limit="500GB" percentage={84} icon={Database} color="emerald" />
              <UsageMeter label="Active Users" current="12.4k" limit="15k" percentage={82} icon={Users} color="amber" />
              <UsageMeter label="Bandwidth" current="1.8TB" limit="2TB" percentage={90} icon={Globe} color="rose" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ title, value, delta, isPositive, icon: Icon, color }: any) {
  const colors: any = {
    indigo: "text-primary bg-primary/10 border-primary/20",
    emerald: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    rose: "text-rose-500 bg-rose-500/10 border-rose-500/20",
    amber: "text-amber-500 bg-amber-500/10 border-amber-500/20",
  };

  return (
    <div className="bg-card border border-border p-8 rounded-[2.5rem] shadow-xl hover:border-primary/30 transition-all group relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/[0.02] rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="flex items-start justify-between mb-6 relative z-10">
        <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 shadow-lg", colors[color])}>
          <Icon className="w-7 h-7" />
        </div>
        <div className={cn(
          "flex items-center gap-1 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm",
          isPositive ? "text-emerald-500 bg-emerald-500/10 border border-emerald-500/20" : "text-rose-500 bg-rose-500/10 border border-rose-500/20"
        )}>
          {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          {delta}
        </div>
      </div>
      <div className="relative z-10">
        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-2">{title}</p>
        <h4 className="text-4xl font-black text-foreground tracking-tighter">{value}</h4>
      </div>
    </div>
  );
}

function UsageMeter({ label, current, limit, percentage, icon: Icon, color }: any) {
  const colors: any = {
    indigo: "bg-primary",
    emerald: "bg-emerald-500",
    amber: "bg-amber-500",
    rose: "bg-rose-500",
  };

  const isCritical = percentage > 85;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon className={cn("w-4 h-4", isCritical ? "text-rose-500" : "text-muted-foreground")} />
          <span className="text-xs font-bold text-foreground">{label}</span>
        </div>
        <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
          {current} / {limit}
        </span>
      </div>
      <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
        <div 
          className={cn("h-full rounded-full transition-all duration-500", colors[color])} 
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
      {isCritical && (
        <p className="text-[10px] font-bold text-rose-500 uppercase tracking-widest flex items-center gap-1">
          <AlertCircle className="w-3 h-3" />
          Approaching capacity
        </p>
      )}
    </div>
  );
}
