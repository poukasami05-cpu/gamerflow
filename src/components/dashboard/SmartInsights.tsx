import React, { useEffect, useState } from 'react';
import { Sparkles, TrendingUp, AlertTriangle, CheckCircle, Loader2 } from 'lucide-react';
import { getInventoryInsights } from '../../services/geminiService';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';

interface Insight {
  title: string;
  description: string;
  type: 'warning' | 'info' | 'success';
}

export function SmartInsights() {
  const [insights, setInsights] = useState<Insight[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchInsights() {
      try {
        const snapshot = await getDocs(collection(db, 'products'));
        const products = snapshot.docs.map(doc => doc.data());
        
        if (products.length > 0) {
          const aiInsights = await getInventoryInsights(products);
          setInsights(aiInsights);
        }
      } catch (error) {
        console.error("Insights error:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchInsights();
  }, []);

  if (loading) {
    return (
      <div className="bg-card border border-border p-8 rounded-2xl flex flex-col items-center justify-center min-h-[200px]">
        <Loader2 className="w-8 h-8 text-primary animate-spin mb-4" />
        <p className="text-muted-foreground text-sm font-medium">AI is analyzing your inventory...</p>
      </div>
    );
  }

  if (insights.length === 0) return null;

  return (
    <div className="bg-card border border-border p-8 rounded-2xl">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2 bg-primary/10 rounded-xl">
          <Sparkles className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-foreground">AI Inventory Insights</h3>
          <p className="text-sm text-muted-foreground">Smart recommendations for your store</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {insights.map((insight, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={cn(
              "p-5 rounded-2xl border flex flex-col gap-3",
              insight.type === 'warning' ? "bg-rose-500/5 border-rose-500/10" :
              insight.type === 'success' ? "bg-emerald-500/5 border-emerald-500/10" :
              "bg-primary/5 border-primary/10"
            )}
          >
            <div className="flex items-center gap-2">
              {insight.type === 'warning' ? <AlertTriangle className="w-4 h-4 text-rose-500" /> :
               insight.type === 'success' ? <CheckCircle className="w-4 h-4 text-emerald-500" /> :
               <TrendingUp className="w-4 h-4 text-primary" />}
              <h4 className={cn(
                "text-sm font-bold uppercase tracking-wider",
                insight.type === 'warning' ? "text-rose-500" :
                insight.type === 'success' ? "text-emerald-500" :
                "text-primary"
              )}>
                {insight.title}
              </h4>
            </div>
            <p className="text-sm text-foreground leading-relaxed">{insight.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
