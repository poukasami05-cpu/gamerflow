import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Gamepad2, 
  Mail, 
  Lock, 
  ArrowRight, 
  Loader2,
  AlertCircle,
  Globe,
  Shield
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { signInWithPopup, GoogleAuthProvider, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { toast } from 'sonner';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function LoginPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    setLoading(true);
    setError(null);
    try {
      await signInWithEmailAndPassword(auth, data.email, data.password);
      toast.success('Welcome back to GamerFlow!');
      navigate('/dashboard');
    } catch (err: any) {
      console.error("Login Error:", err);
      if (err.code === 'auth/operation-not-allowed') {
        setError('Email/Password sign-in is not enabled in the Firebase Console. Please enable it in the Authentication > Sign-in method tab.');
      } else {
        setError(err.message || 'Failed to login. Please check your credentials.');
      }
      toast.error('Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      toast.success('Logged in with Google');
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Google login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6 relative overflow-hidden selection:bg-primary/30">
      {/* Background Atmosphere */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.05),transparent_50%)]" />
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/10 blur-[120px] rounded-full animate-pulse-slow" />
        <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-game-magenta/10 blur-[150px] rounded-full animate-pulse-slow" />
      </div>
      
      <div className="w-full max-w-md relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center mb-12"
        >
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
              <Gamepad2 className="w-8 h-8 text-primary-foreground" />
            </div>
            <span className="text-3xl font-black tracking-tighter uppercase text-foreground">GamerFlow</span>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="bg-card/50 backdrop-blur-xl border-border shadow-2xl rounded-[2.5rem] overflow-hidden">
            <CardHeader className="space-y-1 pb-8 text-center">
              <CardTitle className="text-3xl font-black uppercase tracking-tighter text-foreground">Welcome Back</CardTitle>
              <CardDescription className="text-muted-foreground font-medium">
                Enter your credentials to access the control plane
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-muted-foreground font-black uppercase text-[10px] tracking-[0.2em] ml-1">Email Address</Label>
                  <div className="relative group">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                    <Input 
                      id="email"
                      type="email"
                      placeholder="name@store.com"
                      {...register('email')}
                      className="bg-muted/30 border-border pl-12 h-14 text-foreground focus:ring-primary focus:border-primary/50 rounded-2xl transition-all"
                    />
                  </div>
                  {errors.email && <p className="text-rose-500 text-[10px] font-black uppercase tracking-widest mt-1 ml-1">{errors.email.message}</p>}
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between ml-1">
                    <Label htmlFor="password" className="text-muted-foreground font-black uppercase text-[10px] tracking-[0.2em]">Password</Label>
                    <Link to="/auth/forgot-password" title="Forgot password?" className="text-[10px] font-black text-primary hover:text-primary/80 uppercase tracking-widest">Forgot?</Link>
                  </div>
                  <div className="relative group">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                    <Input 
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      {...register('password')}
                      className="bg-muted/30 border-border pl-12 h-14 text-foreground focus:ring-primary focus:border-primary/50 rounded-2xl transition-all"
                    />
                  </div>
                  {errors.password && <p className="text-rose-500 text-[10px] font-black uppercase tracking-widest mt-1 ml-1">{errors.password.message}</p>}
                </div>

                {error && (
                  <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl flex items-center gap-3 text-rose-400 text-xs font-bold"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <p>{error}</p>
                  </motion.div>
                )}

                <Button 
                  type="submit" 
                  disabled={loading}
                  className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground font-black uppercase tracking-widest text-xs rounded-2xl group shadow-lg shadow-primary/20"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                    <>
                      Sign In to Dashboard
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </Button>
              </form>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border"></span>
                </div>
                <div className="relative flex justify-center text-[10px] uppercase">
                  <span className="bg-card px-4 text-muted-foreground font-black tracking-[0.3em]">Or continue with</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Button 
                  variant="outline" 
                  onClick={handleGoogleLogin}
                  className="bg-muted/30 border-border hover:bg-muted/50 text-foreground h-14 rounded-2xl font-bold text-xs"
                >
                  <Globe className="mr-2 w-4 h-4 text-primary" />
                  Google
                </Button>
                <Button 
                  variant="outline" 
                  className="bg-muted/30 border-border hover:bg-muted/50 text-foreground h-14 rounded-2xl font-bold text-xs"
                >
                  <Shield className="mr-2 w-4 h-4 text-game-magenta" />
                  GitHub
                </Button>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col items-center gap-6 pb-10">
              <p className="text-xs font-bold text-muted-foreground">
                New to the platform?{' '}
                <Link to="/auth/register" className="text-primary font-black hover:text-primary/80 uppercase tracking-widest ml-1">
                  Register Store
                </Link>
              </p>
              <Link to="/" className="text-[10px] font-black text-muted-foreground hover:text-foreground uppercase tracking-[0.2em] transition-colors">
                ← Back to Home
              </Link>
            </CardFooter>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
