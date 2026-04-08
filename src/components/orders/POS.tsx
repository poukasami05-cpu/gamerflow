import React, { useState } from 'react';
import { 
  Search, 
  ShoppingCart, 
  Plus, 
  Minus, 
  Trash2, 
  CreditCard, 
  Banknote, 
  User,
  ChevronRight,
  Package,
  Loader2,
  CheckCircle2,
  ArrowRight,
  Gamepad2,
  X
} from 'lucide-react';
import { collection, query, orderBy, getDocs, addDoc, doc, updateDoc, increment } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Product, CartItem } from '@/types';
import { formatCurrency, cn } from '@/lib/utils';
import { speakText } from '@/services/geminiService';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';

const fetchProducts = async () => {
  const q = query(collection(db, 'products'), orderBy('name', 'asc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
};

export function POS() {
  const queryClient = useQueryClient();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card'>('card');

  const { data: products = [], isLoading } = useQuery({
    queryKey: ['posProducts'],
    queryFn: fetchProducts,
  });

  const checkoutMutation = useMutation({
    mutationFn: async (order: any) => {
      // 1. Create order
      const orderRef = await addDoc(collection(db, 'orders'), order);
      
      // 2. Update stock for each item
      for (const item of cart) {
        const productRef = doc(db, 'products', item.id);
        await updateDoc(productRef, {
          stock: increment(-item.quantity)
        });
      }
      
      return orderRef;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['posProducts'] });
      queryClient.invalidateQueries({ queryKey: ['dashboardData'] });
      
      speakText(`Order completed successfully for ${customerName}. Total amount ${formatCurrency(total)}.`);
      toast.success('Order completed successfully!');
      
      setCart([]);
      setCustomerName('');
      setIsCheckingOut(false);
    },
    onError: (error) => {
      console.error("Checkout failed:", error);
      toast.error('Checkout failed. Please try again.');
    }
  });

  const addToCart = (product: Product) => {
    if (product.stock <= 0) {
      toast.error('Product out of stock');
      return;
    }
    
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        if (existing.quantity >= product.stock) {
          toast.error('Cannot add more than available stock');
          return prev;
        }
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        if (delta > 0 && newQty > item.stock) {
          toast.error('Cannot exceed available stock');
          return item;
        }
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="h-[calc(100vh-10rem)] flex flex-col lg:flex-row gap-8">
      {/* Product Selection Area */}
      <div className="flex-1 flex flex-col min-w-0 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-black text-foreground uppercase tracking-tight">Point of Sale</h2>
            <p className="text-muted-foreground font-medium">Add products to cart to create an order.</p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search products..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-card border-border rounded-xl h-12 text-foreground"
            />
          </div>
        </div>

        <ScrollArea className="flex-1 pr-4">
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
            {isLoading ? (
              Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="aspect-square bg-card border border-border rounded-2xl animate-pulse" />
              ))
            ) : filteredProducts.map((product) => (
              <Card 
                key={product.id}
                onClick={() => addToCart(product)}
                className={cn(
                  "bg-card border-border rounded-2xl overflow-hidden cursor-pointer group hover:border-primary/50 transition-all",
                  product.stock <= 0 && "opacity-50 grayscale cursor-not-allowed"
                )}
              >
                <div className="aspect-square relative overflow-hidden">
                  <img 
                    src={product.imageUrl || `https://picsum.photos/seed/${product.id}/300/300`} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
                  <div className="absolute top-2 right-2">
                    <Badge className="bg-background/50 backdrop-blur-md border-border text-foreground font-bold">
                      {product.category}
                    </Badge>
                  </div>
                </div>
                <div className="p-3">
                  <h4 className="text-sm font-bold text-foreground truncate mb-1">{product.name}</h4>
                  <div className="flex items-center justify-between">
                    <span className="text-primary font-black">{formatCurrency(product.price)}</span>
                    <span className={cn(
                      "text-[10px] font-bold uppercase",
                      product.stock > 0 ? "text-muted-foreground" : "text-rose-500"
                    )}>
                      {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Cart Area */}
      <div className="w-full lg:w-96 flex flex-col bg-card border border-border rounded-3xl overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
              <ShoppingCart className="w-5 h-5 text-primary" />
            </div>
            <h3 className="text-xl font-black text-foreground uppercase tracking-tight">Cart</h3>
          </div>
          <Badge className="bg-primary text-primary-foreground font-black px-2 py-0.5 rounded-lg">
            {cart.reduce((sum, item) => sum + item.quantity, 0)} Items
          </Badge>
        </div>

        <ScrollArea className="flex-1 p-6">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-40 py-20">
              <ShoppingCart className="w-16 h-16 text-muted" />
              <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Your cart is empty</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center gap-4 p-3 bg-muted/30 rounded-2xl border border-border">
                  <div className="w-12 h-12 rounded-xl overflow-hidden bg-muted shrink-0">
                    <img src={item.imageUrl || `https://picsum.photos/seed/${item.id}/100/100`} className="w-full h-full object-cover" alt={item.name} referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-foreground truncate">{item.name}</p>
                    <p className="text-xs text-primary font-black">{formatCurrency(item.price)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button 
                      size="icon" 
                      variant="ghost" 
                      onClick={() => updateQuantity(item.id, -1)}
                      className="w-8 h-8 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted"
                    >
                      <Minus className="w-3 h-3" />
                    </Button>
                    <span className="text-sm font-black text-foreground w-4 text-center">{item.quantity}</span>
                    <Button 
                      size="icon" 
                      variant="ghost" 
                      onClick={() => updateQuantity(item.id, 1)}
                      className="w-8 h-8 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted"
                    >
                      <Plus className="w-3 h-3" />
                    </Button>
                    <Button 
                      size="icon" 
                      variant="ghost" 
                      onClick={() => removeFromCart(item.id)}
                      className="w-8 h-8 rounded-lg text-muted-foreground hover:text-rose-500 hover:bg-rose-500/10"
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>

        <div className="p-6 bg-muted/30 border-t border-border space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Subtotal</span>
              <span className="font-bold">{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Tax (10%)</span>
              <span className="font-bold">{formatCurrency(tax)}</span>
            </div>
            <div className="flex justify-between text-2xl font-black text-foreground pt-2 border-t border-border">
              <span className="uppercase tracking-tight">Total</span>
              <span>{formatCurrency(total)}</span>
            </div>
          </div>

          <Button 
            disabled={cart.length === 0}
            onClick={() => setIsCheckingOut(true)}
            className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground rounded-2xl font-black text-lg shadow-lg shadow-primary/20 group uppercase tracking-tight"
          >
            Checkout
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>

      {/* Checkout Modal */}
      {isCheckingOut && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-md">
          <div className="bg-card border border-border rounded-3xl w-full max-w-md shadow-2xl overflow-hidden">
            <div className="px-8 py-6 border-b border-border flex items-center justify-between">
              <h3 className="text-2xl font-black text-foreground uppercase tracking-tight">Checkout</h3>
              <Button variant="ghost" size="icon" onClick={() => setIsCheckingOut(false)} className="text-muted-foreground hover:text-foreground">
                <X className="w-6 h-6" />
              </Button>
            </div>
            
            <div className="p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Customer Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input 
                    placeholder="Guest Customer"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="pl-10 bg-muted/30 border-border h-12 text-foreground rounded-xl focus:ring-primary"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Payment Method</label>
                <div className="grid grid-cols-2 gap-4">
                  <button 
                    onClick={() => setPaymentMethod('card')}
                    className={cn(
                      "flex flex-col items-center justify-center gap-2 p-4 rounded-2xl border transition-all",
                      paymentMethod === 'card' 
                        ? "bg-primary/10 border-primary text-primary" 
                        : "bg-muted/30 border-border text-muted-foreground hover:border-muted-foreground/50"
                    )}
                  >
                    <CreditCard className="w-6 h-6" />
                    <span className="text-xs font-bold uppercase tracking-widest">Card</span>
                  </button>
                  <button 
                    onClick={() => setPaymentMethod('cash')}
                    className={cn(
                      "flex flex-col items-center justify-center gap-2 p-4 rounded-2xl border transition-all",
                      paymentMethod === 'cash' 
                        ? "bg-primary/10 border-primary text-primary" 
                        : "bg-muted/30 border-border text-muted-foreground hover:border-muted-foreground/50"
                    )}
                  >
                    <Banknote className="w-6 h-6" />
                    <span className="text-xs font-bold uppercase tracking-widest">Cash</span>
                  </button>
                </div>
              </div>

              <div className="p-4 bg-muted/30 rounded-2xl border border-border space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground font-bold uppercase tracking-widest">Total Amount</span>
                  <span className="text-foreground font-black text-lg">{formatCurrency(total)}</span>
                </div>
              </div>

              <Button 
                onClick={() => checkoutMutation.mutate({
                  customerName: customerName || 'Guest Customer',
                  items: cart,
                  totalAmount: total,
                  paymentMethod,
                  status: 'completed',
                  createdAt: new Date().toISOString()
                })}
                disabled={checkoutMutation.isPending}
                className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground rounded-2xl font-black text-lg shadow-lg shadow-primary/20 group uppercase tracking-tight"
              >
                {checkoutMutation.isPending ? <Loader2 className="w-6 h-6 animate-spin" /> : (
                  <>
                    Complete Order
                    <CheckCircle2 className="ml-2 w-6 h-6" />
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
