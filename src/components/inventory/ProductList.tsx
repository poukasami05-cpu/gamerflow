import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Edit2, 
  Trash2, 
  Package, 
  TrendingUp,
  AlertCircle,
  ChevronRight,
  X,
  Loader2,
  Camera,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { collection, query, orderBy, getDocs, addDoc, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Product } from '@/types';
import { formatCurrency, cn } from '@/lib/utils';
import { analyzeProductImage } from '@/services/geminiService';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';

const fetchProducts = async () => {
  const q = query(collection(db, 'products'), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
};

export function ProductList() {
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    category: 'Games',
    price: 0,
    stock: 0,
    description: '',
    imageUrl: ''
  });

  const { data: products = [], isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: fetchProducts,
  });

  const addMutation = useMutation({
    mutationFn: (newProduct: any) => addDoc(collection(db, 'products'), newProduct),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      setIsModalOpen(false);
      setFormData({ name: '', category: 'Games', price: 0, stock: 0, description: '', imageUrl: '' });
      toast.success('Product added successfully');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteDoc(doc(db, 'products', id)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      toast.success('Product deleted');
    },
  });

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setAnalyzing(true);
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = reader.result as string;
      setFormData(prev => ({ ...prev, imageUrl: base64 }));
      
      try {
        const analysis = await analyzeProductImage(base64);
        // Simplified parsing for the demo
        setFormData(prev => ({ ...prev, description: analysis }));
        toast.success('AI analyzed the product image!');
      } catch (error) {
        console.error("AI Analysis failed:", error);
      } finally {
        setAnalyzing(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black text-foreground tracking-tight uppercase">Inventory</h2>
          <p className="text-muted-foreground font-medium">Manage your products and stock levels.</p>
        </div>
        <Button 
          onClick={() => setIsModalOpen(true)}
          className="h-14 px-8 bg-primary hover:bg-primary/90 text-primary-foreground rounded-2xl font-bold shadow-lg shadow-primary/20 group"
        >
          <Plus className="w-5 h-5 mr-2 group-hover:rotate-90 transition-transform" />
          Add New Product
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input 
            placeholder="Search by name or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full h-14 pl-12 bg-card border-border rounded-2xl text-foreground focus:ring-2 focus:ring-primary outline-none"
          />
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="h-14 flex-1 bg-card border-border text-muted-foreground hover:text-foreground rounded-2xl">
            <Filter className="w-5 h-5 mr-2" />
            Filters
          </Button>
          <Button variant="outline" className="h-14 w-14 bg-card border-border text-muted-foreground hover:text-foreground rounded-2xl">
            <TrendingUp className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {isLoading ? (
          Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-80 bg-card border border-border rounded-3xl animate-pulse" />
          ))
        ) : filteredProducts.length === 0 ? (
          <div className="col-span-full py-32 text-center">
            <Package className="w-20 h-20 mx-auto mb-6 text-muted" />
            <h3 className="text-2xl font-bold text-muted-foreground">No products found</h3>
            <p className="text-muted-foreground/60">Try adjusting your search or add a new product.</p>
          </div>
        ) : (
          filteredProducts.map((product) => (
            <Card key={product.id} className="bg-card border-border rounded-3xl overflow-hidden group hover:border-primary/50 transition-all duration-500">
              <div className="aspect-square relative overflow-hidden">
                <img 
                  src={product.imageUrl || `https://picsum.photos/seed/${product.id}/400/400`} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-background/50 backdrop-blur-md border-border text-foreground font-bold px-3 py-1">
                    {product.category}
                  </Badge>
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-2xl font-black text-foreground">{formatCurrency(product.price)}</span>
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300">
                    <Button size="icon" variant="secondary" className="w-10 h-10 rounded-xl bg-background/10 backdrop-blur-md border-border text-foreground hover:bg-background/20">
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button 
                      size="icon" 
                      variant="destructive" 
                      onClick={() => deleteMutation.mutate(product.id)}
                      className="w-10 h-10 rounded-xl bg-destructive/20 backdrop-blur-md border-destructive/20 text-destructive-foreground hover:bg-destructive/40"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-foreground mb-1 group-hover:text-primary transition-colors">{product.name}</h3>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={cn(
                      "w-2 h-2 rounded-full",
                      product.stock > 10 ? "bg-emerald-500" : product.stock > 0 ? "bg-amber-500" : "bg-rose-500"
                    )} />
                    <span className="text-sm font-medium text-muted-foreground">{product.stock} in stock</span>
                  </div>
                  {product.stock <= 5 && (
                    <div className="flex items-center gap-1 text-rose-500">
                      <AlertCircle className="w-4 h-4" />
                      <span className="text-[10px] font-black uppercase tracking-widest">Low Stock</span>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))
        )}
      </div>

      {/* Add Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-md">
          <div className="bg-card border border-border rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden">
            <div className="px-8 py-6 border-b border-border flex items-center justify-between">
              <h3 className="text-2xl font-black text-foreground uppercase tracking-tight">Add New Product</h3>
              <Button variant="ghost" size="icon" onClick={() => setIsModalOpen(false)} className="text-muted-foreground hover:text-foreground">
                <X className="w-6 h-6" />
              </Button>
            </div>
            
            <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="aspect-square bg-muted/30 border-2 border-dashed border-border rounded-3xl flex flex-col items-center justify-center relative overflow-hidden group">
                  {formData.imageUrl ? (
                    <img src={formData.imageUrl} className="w-full h-full object-cover" alt="Preview" />
                  ) : (
                    <>
                      <Camera className="w-12 h-12 text-muted-foreground/50 mb-4 group-hover:text-primary transition-colors" />
                      <p className="text-sm font-bold text-muted-foreground/50 uppercase tracking-widest">Upload Image</p>
                    </>
                  )}
                  <input 
                    type="file" 
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  {analyzing && (
                    <div className="absolute inset-0 bg-background/60 backdrop-blur-sm flex flex-col items-center justify-center">
                      <Sparkles className="w-10 h-10 text-primary animate-pulse mb-2" />
                      <p className="text-xs font-bold text-foreground uppercase tracking-widest">AI Analyzing...</p>
                    </div>
                  )}
                </div>
                <p className="text-[10px] text-muted-foreground text-center uppercase font-bold tracking-widest">
                  Tip: AI will automatically generate descriptions from your photos.
                </p>
              </div>

              <form onSubmit={(e) => {
                e.preventDefault();
                addMutation.mutate({ ...formData, createdAt: new Date().toISOString() });
              }} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Product Name</label>
                  <Input 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="bg-muted/30 border-border h-12 text-foreground rounded-xl focus:ring-primary"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Category</label>
                    <select 
                      value={formData.category}
                      onChange={(e) => setFormData({...formData, category: e.target.value})}
                      className="w-full bg-muted/30 border-border h-12 text-foreground rounded-xl px-4 outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option>Games</option>
                      <option>Consoles</option>
                      <option>Accessories</option>
                      <option>Merchandise</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Price ($)</label>
                    <Input 
                      type="number"
                      step="0.01"
                      value={formData.price}
                      onChange={(e) => setFormData({...formData, price: parseFloat(e.target.value)})}
                      className="bg-muted/30 border-border h-12 text-foreground rounded-xl focus:ring-primary"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Initial Stock</label>
                  <Input 
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({...formData, stock: parseInt(e.target.value)})}
                    className="bg-muted/30 border-border h-12 text-foreground rounded-xl focus:ring-primary"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Description</label>
                  <textarea 
                    rows={3}
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    className="w-full bg-muted/30 border-border text-foreground rounded-xl p-4 outline-none focus:ring-2 focus:ring-primary resize-none text-sm"
                  />
                </div>
                <div className="pt-4 flex gap-3">
                  <Button 
                    type="button"
                    variant="outline"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 h-14 bg-muted border-border text-foreground rounded-2xl font-bold"
                  >
                    Cancel
                  </Button>
                  <Button 
                    type="submit"
                    disabled={addMutation.isPending}
                    className="flex-1 h-14 bg-primary hover:bg-primary/90 text-primary-foreground rounded-2xl font-bold group"
                  >
                    {addMutation.isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                      <>
                        Save Product
                        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
