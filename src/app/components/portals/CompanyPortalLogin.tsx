import { useState } from 'react';
import { Eye, EyeOff, LogIn, Sparkles, Shield } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { toast } from 'sonner@2.0.3';
import { motion } from 'motion/react';
import { BrandLogo } from '../BrandLogo';
import { PortalAccessNotice } from './PortalAccessNotice';
import { login as authenticate, type AuthSession } from '../../services/modules/authService';

interface CompanyPortalLoginProps {
  onNavigate: (page: string) => void;
  onLogin: (session: AuthSession) => void;
}

export function CompanyPortalLogin({ onNavigate, onLogin }: CompanyPortalLoginProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      toast.error('Please enter your credentials');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await authenticate({ portal: 'company', identifier: formData.email, password: formData.password });
      if (!response.success) {
        toast.error(response.message);
        return;
      }
      onLogin(response.data);
      toast.success('Welcome to Company Management Portal!');
      onNavigate('company-portal-dashboard');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to sign in. Please retry.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-800 via-slate-900 to-black flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 -left-20 w-80 h-80 bg-amber-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
        <div className="absolute top-40 -right-20 w-80 h-80 bg-slate-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-20 left-1/2 w-80 h-80 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-4000"></div>
      </div>

      {/* Glassy Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md relative z-10"
      >
        <Card className="backdrop-blur-2xl bg-white/10 border border-white/20 shadow-2xl shadow-black/50">
          <CardHeader className="text-center space-y-6 pb-8">
            <div className="flex items-center justify-center text-white">
              <BrandLogo compact showName />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500/30 to-slate-500/30 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-full mb-4 shadow-lg">
                <Shield className="h-4 w-4" />
                <span className="text-sm">Enterprise Management</span>
              </div>
              <CardTitle className="text-3xl text-white mb-2">Company Portal</CardTitle>
              <p className="text-slate-200 text-lg">Unified Business Management</p>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="email" className="text-white text-sm">Admin Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="admin@rudrants.com"
                  className="mt-2 bg-white/10 border-white/20 text-white placeholder:text-white/50 backdrop-blur-xl focus:bg-white/20 focus:border-white/40 transition-all duration-300"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <Label htmlFor="password" className="text-white text-sm">Password</Label>
                  <button
                    type="button"
                    onClick={() => toast.info('Password reset is unavailable in this demo. Contact the portal administrator.')}
                    className="text-sm text-amber-200 hover:text-white transition-colors duration-200"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    placeholder="Enter your password"
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50 backdrop-blur-xl focus:bg-white/20 focus:border-white/40 transition-all duration-300"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/70 hover:text-white transition-colors duration-200"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <Button 
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-lg shadow-amber-500/50 border-0 h-12 text-base transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/60 hover:scale-[1.02]" 
                size="lg"
              >
                <LogIn className="mr-2 h-5 w-5" />
                {isSubmitting ? 'Signing In...' : 'Sign In'}
              </Button>
            </form>

            <PortalAccessNotice portal="company">
            <div className="mt-6 p-5 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-xl border border-white/20 shadow-lg">
              <p className="mb-3 text-white flex items-center">
                <Sparkles className="h-4 w-4 mr-2 text-amber-300" />
                Demo Credentials:
              </p>
              <div className="space-y-2 text-slate-200 text-sm">
                <p className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <span>• Admin Email:</span> 
                  <span className="font-mono bg-white/10 px-3 py-1 rounded">admin@rudrants.com</span>
                </p>
                <p className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <span>• Password:</span> 
                  <span className="font-mono bg-white/10 px-3 py-1 rounded">admin123</span>
                </p>
              </div>
            </div>
            </PortalAccessNotice>

            <div className="mt-6 p-4 bg-amber-500/10 backdrop-blur-sm rounded-lg border border-amber-500/20">
              <p className="text-xs text-amber-200 flex items-start gap-2">
                <Shield className="h-4 w-4 flex-shrink-0 mt-0.5" />
                <span>This portal provides administrative access to all company operations. Access is restricted to authorized personnel only.</span>
              </p>
            </div>

            <div className="mt-6 text-center space-y-3">
              <button
                onClick={() => onNavigate('home')}
                className="text-white hover:text-slate-200 text-sm inline-flex items-center transition-all duration-200 hover:translate-x-[-4px]"
              >
                ← Back to Corporate Website
              </button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
